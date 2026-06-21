// TODO: auth middleware
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const orgId = searchParams.get('orgId') || ''
  const status = searchParams.get('status') || 'PENDING'

  const approvals = await prisma.pendingApproval.findMany({
    where: { orgId, status },
    orderBy: { createdAt: 'desc' },
    include: { contact: true },
  })
  return NextResponse.json({ approvals })
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const approval = await prisma.pendingApproval.create({ data: body })
  return NextResponse.json(approval, { status: 201 })
}
