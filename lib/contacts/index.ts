import { prisma } from '@/lib/prisma'

function normalizePhone(phone: string): string {
  let normalized = phone.replace(/[\s\-\(\)]/g, '')
  if (normalized.startsWith('00')) normalized = '+' + normalized.slice(2)
  if (!normalized.startsWith('+')) {
    if (normalized.startsWith('9') && normalized.length === 9) {
      normalized = '+351' + normalized
    }
  }
  return normalized
}

export async function findOrCreateContact(orgId: string, params: {
  phone?: string
  email?: string
  name?: string
  channel: string
  channelIdentifier: string
}) {
  const { phone, email, name, channel, channelIdentifier } = params

  // Step 1: Find by channel identity
  const existingIdentity = await prisma.channelIdentity.findFirst({
    where: { contact: { orgId }, channel, identifier: channelIdentifier },
    include: { contact: true },
  })
  if (existingIdentity) return existingIdentity.contact

  // Step 2: Find by phone
  if (phone) {
    const normalizedPhone = normalizePhone(phone)
    const byPhone = await prisma.contact.findFirst({
      where: { orgId, phone: normalizedPhone },
    })
    if (byPhone) {
      await prisma.channelIdentity.create({
        data: { contactId: byPhone.id, channel, identifier: channelIdentifier },
      })
      return byPhone
    }
  }

  // Step 3: Find by email
  if (email) {
    const byEmail = await prisma.contact.findFirst({
      where: { orgId, email: email.toLowerCase() },
    })
    if (byEmail) {
      await prisma.channelIdentity.create({
        data: { contactId: byEmail.id, channel, identifier: channelIdentifier },
      })
      return byEmail
    }
  }

  // Step 4: Create new contact
  const contact = await prisma.contact.create({
    data: {
      orgId,
      name: name || 'Desconhecido',
      phone: phone ? normalizePhone(phone) : undefined,
      email: email?.toLowerCase(),
      type: 'LEAD',
      channelIdentities: {
        create: { channel, identifier: channelIdentifier },
      },
    },
  })
  return contact
}

export async function getOrCreateUnifiedConversation(orgId: string, contactId: string, channel: string) {
  const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000)

  const existing = await prisma.unifiedConversation.findFirst({
    where: {
      orgId,
      contactId,
      status: { in: ['OPEN', 'WAITING_HUMAN'] },
      updatedAt: { gte: twentyFourHoursAgo },
    },
    orderBy: { updatedAt: 'desc' },
  })

  if (existing) return existing

  return prisma.unifiedConversation.create({
    data: { orgId, contactId, status: 'OPEN', lastChannel: channel },
  })
}

export async function updateUnifiedLastMessage(conversationId: string, channel: string, preview: string) {
  await prisma.unifiedConversation.update({
    where: { id: conversationId },
    data: {
      lastChannel: channel,
      lastMessageAt: new Date(),
      lastMessagePreview: preview.slice(0, 200),
      updatedAt: new Date(),
    },
  })
}
