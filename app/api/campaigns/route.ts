// TODO: auth middleware
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  const orgId = new URL(req.url).searchParams.get('orgId') || ''
  const campaigns = await prisma.outboundCampaign.findMany({
    where: { orgId },
    orderBy: { createdAt: 'desc' },
    include: { steps: { orderBy: { order: 'asc' } }, _count: { select: { executions: true } } },
  })
  return NextResponse.json({ campaigns })
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { steps, ...campaignData } = body
  const campaign = await prisma.outboundCampaign.create({
    data: {
      ...campaignData,
      steps: steps ? { create: steps.map((s: any, i: number) => ({ ...s, order: i })) } : undefined,
    },
    include: { steps: true },
  })
  return NextResponse.json(campaign, { status: 201 })
}
