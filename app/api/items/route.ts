export const dynamic    = 'force-dynamic'
export const maxDuration = 60

import { auth } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { PLAN_LIMITS } from '@/types'

export async function GET(req: NextRequest) {
  const { userId } = auth()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const user = await prisma.user.findUnique({ where: { clerkId: userId } })
  if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 })

  const { searchParams } = new URL(req.url)
  const type   = searchParams.get('type')
  const tag    = searchParams.get('tag')
  const cursor = searchParams.get('cursor')
  const limit  = 20

  const items = await prisma.item.findMany({
    where: {
      userId: user.id,
      ...(type ? { type: type as any } : {}),
      ...(tag  ? { tags: { has: tag } } : {}),
    },
    orderBy: { createdAt: 'desc' },
    take: limit + 1,
    ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
  })

  const hasMore = items.length > limit
  return NextResponse.json({
    items:      hasMore ? items.slice(0, limit) : items,
    nextCursor: hasMore ? items[limit - 1].id   : null,
  })
}

export async function POST(req: NextRequest) {
  const { userId } = auth()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const user = await prisma.user.findUnique({ where: { clerkId: userId } })
  if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 })

  const planLimit = PLAN_LIMITS[user.plan].items
  if (user.itemCount >= planLimit) {
    return NextResponse.json(
      { error: 'Plan limit reached. Upgrade to Pro for unlimited items.' },
      { status: 403 }
    )
  }

  const form    = await req.formData()
  const type    = form.get('type')    as string
  const url     = form.get('url')     as string | null
  const title   = form.get('title')   as string | null
  const content = form.get('content') as string | null

  // Create item in PROCESSING state immediately so UI updates fast
  const item = await prisma.item.create({
    data: {
      userId:     user.id,
      type:       type as any,
      title:      title ?? url ?? 'Processing…',
      url,
      rawContent: content,
      status:     'PROCESSING',
    },
  })

  await prisma.user.update({
    where: { id: user.id },
    data:  { itemCount: { increment: 1 } },
  })

  // Trigger AI processing via a proper HTTP call to our dedicated endpoint.
  // This survives Vercel's serverless termination — unlike fire-and-forget promises.
  const appUrl = (process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000').replace(/\/$/, '')

  fetch(`${appUrl}/api/items/process`, {
    method:  'POST',
    headers: {
      'Content-Type':  'application/json',
      'Authorization': `Bearer ${process.env.CRON_SECRET ?? 'dev-secret'}`,
    },
    body: JSON.stringify({
      itemId:  item.id,
      type,
      url:     url     ?? '',
      title:   title   ?? '',
      content: content ?? '',
    }),
  }).catch(err => console.error('[items] process trigger failed:', err?.message))

  return NextResponse.json({ item }, { status: 201 })
}
