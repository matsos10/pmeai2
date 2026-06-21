// TODO: auth middleware
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { runSync } from '@/lib/integrations/sync'

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const integration = await prisma.integration.findUnique({
    where: { id: params.id },
    include: { syncLogs: { orderBy: { startedAt: 'desc' }, take: 10 } },
  })
  if (!integration) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(integration)
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const body = await req.json()

  if (body.action === 'sync') {
    await runSync(params.id)
    const integration = await prisma.integration.findUnique({ where: { id: params.id } })
    return NextResponse.json(integration)
  }

  const integration = await prisma.integration.update({
    where: { id: params.id },
    data: { status: body.status, config: body.config, credentials: body.credentials },
  })
  return NextResponse.json(integration)
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  await prisma.integration.delete({ where: { id: params.id } })
  return NextResponse.json({ ok: true })
}
