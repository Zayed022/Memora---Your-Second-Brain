export const dynamic    = 'force-dynamic'
export const maxDuration = 60

import { auth } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { summariseItem } from '@/lib/ai'
import { PLAN_LIMITS } from '@/types'

function extractYouTubeId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /youtube\.com\/shorts\/([^&\n?#]+)/,
  ]
  for (const p of patterns) {
    const m = url.match(p)
    if (m) return m[1]
  }
  return null
}

export async function POST(req: NextRequest) {
  const { userId } = auth()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const user = await prisma.user.findUnique({ where: { clerkId: userId } })
  if (!user) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const planLimit = PLAN_LIMITS[user.plan].items
  if (user.itemCount >= planLimit) {
    return NextResponse.json({ error: 'Plan limit reached' }, { status: 403 })
  }

  const { url } = await req.json()
  if (!url) return NextResponse.json({ error: 'URL required' }, { status: 400 })

  const videoId = extractYouTubeId(url)
  if (!videoId) return NextResponse.json({ error: 'Not a valid YouTube URL' }, { status: 400 })

  // Fetch video metadata and transcript via Jina (works on YouTube)
  let content = ''
  try {
    const res = await fetch(`https://r.jina.ai/${url}`, {
      headers: { 'Accept': 'text/plain', 'X-Return-Format': 'text' },
      signal: AbortSignal.timeout(15_000),
    })
    if (res.ok) content = (await res.text()).slice(0, 50_000)
  } catch {}

  const item = await prisma.item.create({
    data: {
      userId:    user.id,
      type:      'YOUTUBE',
      title:     `YouTube: ${url}`,
      url,
      youtubeId: videoId,
      status:    'PROCESSING',
    },
  })

  await prisma.user.update({ where: { id: user.id }, data: { itemCount: { increment: 1 } } })

  // Process AI inline (content is short enough)
  try {
    const ai = await summariseItem(content || `YouTube video: ${url}`, 'YOUTUBE', url)
    await prisma.item.update({
      where: { id: item.id },
      data: {
        title:       ai.title,
        summary:     ai.summary,
        keyInsights: ai.keyInsights,
        tags:        ai.tags,
        rawContent:  content.slice(0, 50_000),
        status:      'READY',
      },
    })
  } catch {
    await prisma.item.update({ where: { id: item.id }, data: { status: 'FAILED' } })
  }

  return NextResponse.json({ item }, { status: 201 })
}
