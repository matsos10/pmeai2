// TODO: auth middleware
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const conversation = await prisma.unifiedConversation.findUnique({
    where: { id: params.id },
    include: {
      contact: { include: { channelIdentities: true } },
      conversations: { include: { messages: { orderBy: { createdAt: 'asc' }, take: 100 } } },
      voiceCalls: { orderBy: { createdAt: 'asc' } },
    },
  })
  if (!conversation) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  // Merge timeline
  const timeline: any[] = []
  for (const conv of conversation.conversations) {
    for (const msg of conv.messages) {
      timeline.push({ type: 'message', channel: conv.channel, ...msg })
    }
  }
  for (const call of conversation.voiceCalls) {
    timeline.push({ type: 'call', ...call })
  }
  timeline.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())

  return NextResponse.json({ ...conversation, timeline })
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const body = await req.json()
  const updated = await prisma.unifiedConversation.update({
    where: { id: params.id },
    data: { status: body.status, assignedTo: body.assignedTo },
  })
  return NextResponse.json(updated)
}
