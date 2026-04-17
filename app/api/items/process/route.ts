export const dynamic    = 'force-dynamic'
export const maxDuration = 60

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { summariseItem, extractFromUrl } from '@/lib/ai'

export async function POST(req: NextRequest) {
  // Only allow internal calls (from our own items API) or Vercel cron
  const authHeader = req.headers.get('authorization') ?? ''
  const cronSecret = process.env.CRON_SECRET ?? 'dev-secret'

  if (authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let body: any
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  const { itemId, type, url, title, content } = body

  if (!itemId) {
    return NextResponse.json({ error: 'Missing itemId' }, { status: 400 })
  }

  console.log(`[process] Starting AI for item ${itemId} type=${type}`)

  try {
    let rawContent = (content ?? '').trim()

    // For articles/bookmarks, fetch the full page content via Jina
    if ((type === 'ARTICLE' || type === 'BOOKMARK') && url) {
      console.log(`[process] Fetching content from: ${url}`)
      const fetched = await extractFromUrl(url)
      if (fetched && fetched.length > 50) {
        rawContent = fetched
        console.log(`[process] Got ${rawContent.length} chars from URL`)
      } else {
        console.warn(`[process] URL fetch returned little content, using title fallback`)
        rawContent = title ?? url
      }
    }

    // For notes use content directly, for voice use title (transcript)
    if (!rawContent) {
      rawContent = title ?? url ?? ''
    }

    if (!rawContent || rawContent.trim().length < 5) {
      await prisma.item.update({
        where: { id: itemId },
        data:  { status: 'FAILED', title: title || 'Could not extract content' },
      })
      return NextResponse.json({ error: 'No content to process' }, { status: 400 })
    }

    console.log(`[process] Running AI summarisation (${rawContent.length} chars)`)
    const ai = await summariseItem(rawContent, type, url || undefined)

    await prisma.item.update({
      where: { id: itemId },
      data: {
        title:       ai.title       || title || url || 'Untitled',
        summary:     ai.summary     || null,
        keyInsights: ai.keyInsights || [],
        tags:        ai.tags        || [],
        rawContent:  rawContent.slice(0, 50_000),
        status:      'READY',
      },
    })

    console.log(`[process] ✓ Item ${itemId} ready: "${ai.title}"`)
    return NextResponse.json({ success: true, itemId, title: ai.title })

  } catch (err: any) {
    console.error(`[process] ✗ Failed for item ${itemId}:`, err?.message)

    // Don't leave item stuck in PROCESSING forever
    await prisma.item.update({
      where: { id: itemId },
      data:  {
        status: 'FAILED',
        title:  title || url || 'Processing failed',
      },
    }).catch(() => {})

    return NextResponse.json(
      { error: err?.message ?? 'Processing failed' },
      { status: 500 }
    )
  }
}
