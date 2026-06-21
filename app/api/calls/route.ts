// TODO: auth middleware
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const orgId = searchParams.get('orgId') || ''
  const direction = searchParams.get('direction')
  const status = searchParams.get('status')
  const search = searchParams.get('search')
  const page = parseInt(searchParams.get('page') || '1')
  const limit = 20

  const where: any = { orgId }
  if (direction) where.direction = direction
  if (status) where.status = status
  if (search) where.OR = [
    { phoneFrom: { contains: search } },
    { phoneTo: { contains: search } },
    { summary: { contains: search, mode: 'insensitive' } },
  ]

  const [calls, total] = await Promise.all([
    prisma.voiceCall.findMany({ where, orderBy: { createdAt: 'desc' }, skip: (page - 1) * limit, take: limit, include: { contact: true } }),
    prisma.voiceCall.count({ where }),
  ])

  return NextResponse.json({ calls, total, pages: Math.ceil(total / limit) })
}
