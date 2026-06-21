// TODO: auth middleware
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { runGoalCycle } from '@/lib/autonomy/goal-engine'

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const goals = await prisma.agentGoal.findMany({
    where: { agentId: params.id },
    orderBy: { createdAt: 'desc' },
  })
  return NextResponse.json({ goals })
}

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const body = await req.json()
  const agent = await prisma.agent.findUnique({ where: { id: params.id } })
  if (!agent) return NextResponse.json({ error: 'Agent not found' }, { status: 404 })

  const goal = await prisma.agentGoal.create({
    data: { ...body, agentId: params.id, orgId: agent.orgId },
  })
  return NextResponse.json(goal, { status: 201 })
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const { searchParams } = new URL(req.url)
  const goalId = searchParams.get('goalId')
  if (!goalId) return NextResponse.json({ error: 'goalId required' }, { status: 400 })

  const body = await req.json()

  if (body.triggerNow) {
    await runGoalCycle(goalId)
    const updated = await prisma.agentGoal.findUnique({ where: { id: goalId } })
    return NextResponse.json(updated)
  }

  const goal = await prisma.agentGoal.update({ where: { id: goalId }, data: body })
  return NextResponse.json(goal)
}
