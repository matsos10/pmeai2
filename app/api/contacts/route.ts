// TODO: auth middleware
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const orgId = searchParams.get('orgId') || ''
  const type = searchParams.get('type')
  const search = searchParams.get('search')
  const page = parseInt(searchParams.get('page') || '1')
  const limit = 20

  const where: any = { orgId, deletedAt: null }
  if (type) where.type = type
  if (search) where.OR = [{ name: { contains: search, mode: 'insensitive' } }, { email: { contains: search, mode: 'insensitive' } }, { phone: { contains: search } }, { company: { contains: search, mode: 'insensitive' } }]

  const [contacts, total] = await Promise.all([
    prisma.contact.findMany({ where, orderBy: { updatedAt: 'desc' }, skip: (page - 1) * limit, take: limit }),
    prisma.contact.count({ where }),
  ])

  return NextResponse.json({ contacts, total, pages: Math.ceil(total / limit) })
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const contact = await prisma.contact.create({ data: body })
  return NextResponse.json(contact, { status: 201 })
}
