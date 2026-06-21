// TODO: auth middleware
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const agent = await prisma.agent.findUnique({ where: { id: params.id }, select: { id: true, voiceId: true, voiceConfig: true } })
  if (!agent) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(agent)
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const body = await req.json()
  const agent = await prisma.agent.update({
    where: { id: params.id },
    data: { voiceId: body.voiceId, voiceConfig: body.voiceConfig },
  })
  return NextResponse.json(agent)
}
