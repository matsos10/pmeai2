// TODO: auth middleware
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const contact = await prisma.contact.findUnique({
    where: { id: params.id },
    include: { channelIdentities: true, unifiedConversations: { orderBy: { updatedAt: 'desc' }, take: 10 } },
  })
  if (!contact || contact.deletedAt) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(contact)
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const body = await req.json()
  const contact = await prisma.contact.update({ where: { id: params.id }, data: body })
  return NextResponse.json(contact)
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  await prisma.contact.update({ where: { id: params.id }, data: { deletedAt: new Date() } })
  return NextResponse.json({ ok: true })
}
