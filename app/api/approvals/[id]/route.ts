// TODO: auth middleware
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const { action, decidedBy } = await req.json()
  if (!['approve', 'reject'].includes(action)) {
    return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  }

  const approval = await prisma.pendingApproval.update({
    where: { id: params.id },
    data: {
      status: action === 'approve' ? 'APPROVED' : 'REJECTED',
      decidedBy,
      decidedAt: new Date(),
    },
  })
  return NextResponse.json(approval)
}
