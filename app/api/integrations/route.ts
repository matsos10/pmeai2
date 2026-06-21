// TODO: auth middleware
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { INTEGRATION_PROVIDERS } from '@/lib/integrations/registry'

export async function GET(req: NextRequest) {
  const orgId = new URL(req.url).searchParams.get('orgId') || ''
  const integrations = await prisma.integration.findMany({
    where: { orgId },
    orderBy: { createdAt: 'desc' },
  })

  const available = INTEGRATION_PROVIDERS.map(provider => {
    const existing = integrations.find(i => i.provider === provider.id)
    return { ...provider, integration: existing || null }
  })

  return NextResponse.json({ integrations: available })
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const integration = await prisma.integration.create({
    data: {
      orgId: body.orgId,
      provider: body.provider,
      type: body.type,
      credentials: body.credentials,
      config: body.config || {},
      status: 'ACTIVE',
    },
  })
  return NextResponse.json(integration, { status: 201 })
}
