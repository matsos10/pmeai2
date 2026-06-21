// TODO: auth middleware
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const orgId = searchParams.get('orgId') || ''
  const status = searchParams.get('status')
  const channel = searchParams.get('channel')
  const search = searchParams.get('search')
  const page = parseInt(searchParams.get('page') || '1')
  const limit = 20

  const where: any = { orgId }
  if (status) where.status = status
  if (channel) where.lastChannel = channel
  if (search) where.contact = { OR: [{ name: { contains: search, mode: 'insensitive' } }, { email: { contains: search, mode: 'insensitive' } }, { phone: { contains: search } }] }

  const [conversations, total] = await Promise.all([
    prisma.unifiedConversation.findMany({ where, orderBy: { lastMessageAt: 'desc' }, skip: (page - 1) * limit, take: limit, include: { contact: true } }),
    prisma.unifiedConversation.count({ where }),
  ])

  return NextResponse.json({ conversations, total, pages: Math.ceil(total / limit) })
}
