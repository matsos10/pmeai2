import { prisma } from '@/lib/prisma'

interface GoalContext {
  goal: any
  agent: any
  recentActions: any[]
  metrics: Record<string, number>
}

export async function runGoalCycle(goalId: string) {
  const goal = await prisma.agentGoal.findUnique({
    where: { id: goalId },
    include: { agent: true },
  })
  if (!goal || goal.status !== 'ACTIVE') return

  // Check working hours (9-21h Lisbon time)
  const now = new Date()
  const hour = new Date(now.toLocaleString('en-US', { timeZone: 'Europe/Lisbon' })).getHours()
  if (hour < 9 || hour >= 21) return

  // Calculate current progress
  const progress = await calculateMetric(goal.metric, goal.orgId, goal.lastRunAt)

  const newCurrent = goal.current + progress
  const isCompleted = newCurrent >= goal.target

  if (isCompleted) {
    await prisma.agentGoal.update({
      where: { id: goalId },
      data: { current: newCurrent, status: 'COMPLETED', lastRunAt: now },
    })
    return
  }

  // Check deadline
  if (goal.deadline && now > goal.deadline) {
    await prisma.agentGoal.update({
      where: { id: goalId },
      data: { current: newCurrent, status: 'FAILED', lastRunAt: now },
    })
    return
  }

  // Prepare LLM context
  const recentActions = (goal.recentActions as any[]) || []
  const context: GoalContext = { goal, agent: goal.agent, recentActions, metrics: { current: newCurrent, target: goal.target } }

  // Call LLM to decide next action
  const action = await decideNextAction(context)

  if (action) {
    recentActions.push({ action, timestamp: now.toISOString() })
    if (recentActions.length > 20) recentActions.shift()
  }

  await prisma.agentGoal.update({
    where: { id: goalId },
    data: { current: newCurrent, lastRunAt: now, recentActions },
  })
}

async function calculateMetric(metric: string, orgId: string, since: Date | null): Promise<number> {
  const sinceDate = since || new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)

  switch (metric) {
    case 'LEADS_QUALIFIED':
      return prisma.contact.count({
        where: { orgId, leadScore: { gte: 50 }, updatedAt: { gte: sinceDate } },
      })
    case 'CALLS_MADE':
      return prisma.voiceCall.count({
        where: { orgId, direction: 'OUTBOUND', createdAt: { gte: sinceDate } },
      })
    case 'EMAILS_SENT':
      return prisma.task.count({
        where: { orgId, type: 'send_email', status: 'COMPLETED', completedAt: { gte: sinceDate } },
      })
    case 'TASKS_COMPLETED':
      return prisma.task.count({
        where: { orgId, status: 'COMPLETED', completedAt: { gte: sinceDate } },
      })
    default:
      return 0
  }
}

async function decideNextAction(context: GoalContext): Promise<string | null> {
  // LLM decides what action to take based on goal progress and context
  const systemPrompt = `Eres un agente autónomo trabajando hacia un objetivo.
Objetivo: ${context.goal.name} (${context.metrics.current}/${context.metrics.target})
Acciones recientes: ${JSON.stringify(context.recentActions.slice(-5))}
Decide la próxima acción para avanzar hacia el objetivo.`

  // In production, this would call OpenAI/Claude API
  console.log(`Goal ${context.goal.id}: Would decide action with LLM`)
  return null
}

export async function processActiveGoals() {
  const goals = await prisma.agentGoal.findMany({
    where: {
      status: 'ACTIVE',
      OR: [
        { lastRunAt: null },
        { lastRunAt: { lt: new Date(Date.now() - 15 * 60 * 1000) } },
      ],
    },
    take: 10,
    orderBy: { lastRunAt: 'asc' },
  })

  for (const goal of goals) {
    try {
      await runGoalCycle(goal.id)
    } catch (error) {
      console.error(`Goal ${goal.id} error:`, error)
    }
  }
}
