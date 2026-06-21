import { prisma } from '@/lib/prisma'
import { HubSpotProvider } from './hubspot'
import { PHCProvider } from './phc'
import { PipedriveProvider } from './pipedrive'

export async function runSync(integrationId: string) {
  const integration = await prisma.integration.findUnique({ where: { id: integrationId } })
  if (!integration || integration.status !== 'ACTIVE') return

  const log = await prisma.integrationSyncLog.create({
    data: { integrationId, direction: 'INBOUND', entity: 'contacts', status: 'SUCCESS', startedAt: new Date() },
  })

  try {
    const credentials = integration.credentials as any
    let result = { processed: 0, failed: 0, errors: [] as string[] }

    switch (integration.provider) {
      case 'hubspot':
        const hubspot = new HubSpotProvider(credentials.accessToken)
        result = await hubspot.syncContactsInbound(integration.orgId)
        break
      case 'phc':
        const phc = new PHCProvider(credentials.baseUrl, credentials.apiKey)
        result = await phc.syncCustomersInbound()
        break
      case 'pipedrive':
        const pipedrive = new PipedriveProvider(credentials.apiToken)
        const { contacts } = await pipedrive.getPersons()
        result.processed = contacts.length
        break
    }

    await prisma.integrationSyncLog.update({
      where: { id: log.id },
      data: {
        status: result.failed > 0 ? 'PARTIAL' : 'SUCCESS',
        recordsProcessed: result.processed,
        recordsFailed: result.failed,
        error: result.errors.length > 0 ? result.errors.join('; ') : null,
        completedAt: new Date(),
      },
    })

    await prisma.integration.update({
      where: { id: integrationId },
      data: { lastSyncAt: new Date() },
    })
  } catch (error: any) {
    await prisma.integrationSyncLog.update({
      where: { id: log.id },
      data: { status: 'FAILED', error: error.message, completedAt: new Date() },
    })
  }
}

export async function syncAllActive() {
  const integrations = await prisma.integration.findMany({
    where: { status: 'ACTIVE' },
  })

  for (const integration of integrations) {
    try {
      await runSync(integration.id)
    } catch (error) {
      console.error(`Sync failed for ${integration.id}:`, error)
    }
  }
}
