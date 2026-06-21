// TODO: auth middleware
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { startCampaign } from '@/lib/autonomy/campaign-engine'

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const campaign = await prisma.outboundCampaign.findUnique({
    where: { id: params.id },
    include: { steps: { orderBy: { order: 'asc' } }, executions: { include: { contact: true }, take: 50 } },
  })
  if (!campaign) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(campaign)
}

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const { action } = await req.json()

  switch (action) {
    case 'start':
      await startCampaign(params.id)
      break
    case 'pause':
      await prisma.outboundCampaign.update({ where: { id: params.id }, data: { status: 'PAUSED' } })
      break
    case 'resume':
      await prisma.outboundCampaign.update({ where: { id: params.id }, data: { status: 'ACTIVE' } })
      break
    case 'archive':
      await prisma.outboundCampaign.update({ where: { id: params.id }, data: { status: 'ARCHIVED' } })
      break
    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  }

  const campaign = await prisma.outboundCampaign.findUnique({ where: { id: params.id }, include: { steps: true } })
  return NextResponse.json(campaign)
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  await prisma.outboundCampaign.delete({ where: { id: params.id } })
  return NextResponse.json({ ok: true })
}
