// TODO: auth middleware
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  const orgId = new URL(req.url).searchParams.get('orgId') || ''
  const numbers = await prisma.phoneNumber.findMany({ where: { orgId }, orderBy: { createdAt: 'desc' } })
  return NextResponse.json({ numbers })
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const number = await prisma.phoneNumber.create({
    data: {
      orgId: body.orgId,
      number: body.number,
      provider: body.provider,
      providerId: body.providerId,
      label: body.label,
      capabilities: body.capabilities || ['voice', 'sms'],
      country: body.country || 'PT',
    },
  })
  return NextResponse.json(number, { status: 201 })
}
