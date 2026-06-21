import { prisma } from '@/lib/prisma'

export async function startCampaign(campaignId: string) {
  const campaign = await prisma.outboundCampaign.findUnique({
    where: { id: campaignId },
    include: { steps: { orderBy: { order: 'asc' } } },
  })
  if (!campaign || campaign.steps.length === 0) return

  const filters = campaign.audienceFilters as any || {}

  // Find matching contacts with opt-in
  const contacts = await prisma.contact.findMany({
    where: {
      orgId: campaign.orgId,
      deletedAt: null,
      ...(filters.type && { type: filters.type }),
      ...(filters.tags?.length && { tags: { hasSome: filters.tags } }),
      ...(filters.minLeadScore && { leadScore: { gte: filters.minLeadScore } }),
      ...(filters.maxLeadScore && { leadScore: { lte: filters.maxLeadScore } }),
      OR: [
        { optInEmail: true },
        { optInWhatsApp: true },
        { optInVoice: true },
      ],
    },
  })

  // Create executions
  for (const contact of contacts) {
    await prisma.campaignExecution.create({
      data: {
        campaignId,
        contactId: contact.id,
        status: 'PENDING',
        currentStep: 0,
        startedAt: new Date(),
      },
    })
  }

  await prisma.outboundCampaign.update({
    where: { id: campaignId },
    data: { status: 'ACTIVE', totalContacts: contacts.length },
  })
}

export async function processStep(executionId: string, step: any, contact: any) {
  const template = step.template
    .replace(/\{\{contactName\}\}/g, contact.name || '')
    .replace(/\{\{companyName\}\}/g, contact.company || '')

  switch (step.channel) {
    case 'EMAIL':
      console.log(`Would send email to ${contact.email}: ${step.subject}`)
      break
    case 'WHATSAPP':
      console.log(`Would send WhatsApp to ${contact.phone}: ${template}`)
      break
    case 'VOICE':
      if (step.requiresApproval) {
        await prisma.pendingApproval.create({
          data: {
            orgId: contact.orgId,
            type: 'OUTBOUND_CALL',
            status: 'PENDING',
            contactId: contact.id,
            payload: { executionId, stepId: step.id, phone: contact.phone },
            reason: `Campanha: chamada para ${contact.name}`,
            expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
          },
        })
        return
      }
      console.log(`Would call ${contact.phone}`)
      break
  }

  await prisma.campaignStepExecution.create({
    data: { executionId, stepId: step.id, status: 'SENT', sentAt: new Date() },
  })
}

export async function processPendingCampaignSteps() {
  const executions = await prisma.campaignExecution.findMany({
    where: {
      status: { in: ['PENDING', 'IN_PROGRESS'] },
      campaign: { status: 'ACTIVE' },
    },
    include: {
      campaign: { include: { steps: { orderBy: { order: 'asc' } } } },
      contact: true,
      stepExecutions: true,
    },
    take: 30,
  })

  for (const execution of executions) {
    try {
      const steps = execution.campaign.steps
      const currentStep = steps[execution.currentStep]
      if (!currentStep) {
        await prisma.campaignExecution.update({
          where: { id: execution.id },
          data: { status: 'COMPLETED', completedAt: new Date() },
        })
        continue
      }

      // Check delay
      const lastStepExec = execution.stepExecutions[execution.stepExecutions.length - 1]
      if (lastStepExec) {
        const delayMs = currentStep.delayHours * 60 * 60 * 1000
        const timeSinceLast = Date.now() - lastStepExec.sentAt!.getTime()
        if (timeSinceLast < delayMs) continue
      }

      // Check trigger condition
      if (currentStep.triggerCondition === 'NO_REPLY') {
        // Only send if contact hasn't replied
        const hasReply = await checkForReply(execution.contact.id, execution.campaign.orgId)
        if (hasReply) {
          await prisma.campaignStepExecution.create({
            data: { executionId: execution.id, stepId: currentStep.id, status: 'SKIPPED' },
          })
          await advanceStep(execution.id, execution.currentStep)
          continue
        }
      }

      await processStep(execution.id, currentStep, execution.contact)
      await advanceStep(execution.id, execution.currentStep)
    } catch (error) {
      console.error(`Campaign execution ${execution.id} error:`, error)
    }
  }
}

async function checkForReply(contactId: string, orgId: string): Promise<boolean> {
  const recentMessage = await prisma.message.findFirst({
    where: {
      role: 'USER',
      conversation: { contactId, conversation: { orgId } },
      createdAt: { gte: new Date(Date.now() - 48 * 60 * 60 * 1000) },
    },
  })
  return !!recentMessage
}

async function advanceStep(executionId: string, currentStep: number) {
  await prisma.campaignExecution.update({
    where: { id: executionId },
    data: { currentStep: currentStep + 1, status: 'IN_PROGRESS' },
  })
}
