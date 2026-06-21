import { CRMContact, SyncResult } from './types'

export class HubSpotProvider {
  private accessToken: string
  private baseUrl = 'https://api.hubapi.com'

  constructor(accessToken: string) {
    this.accessToken = accessToken
  }

  private async request(path: string, options: RequestInit = {}) {
    const response = await fetch(`${this.baseUrl}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.accessToken}`,
        ...options.headers,
      },
    })
    if (!response.ok) throw new Error(`HubSpot API error: ${response.status}`)
    return response.json()
  }

  async getContacts(after?: string): Promise<{ contacts: CRMContact[]; nextPage?: string }> {
    const params = new URLSearchParams({
      limit: '100',
      properties: 'firstname,lastname,email,phone,company',
    })
    if (after) params.set('after', after)

    const data = await this.request(`/crm/v3/objects/contacts?${params}`)
    const contacts: CRMContact[] = data.results.map((r: any) => ({
      externalId: r.id,
      name: `${r.properties.firstname || ''} ${r.properties.lastname || ''}`.trim(),
      email: r.properties.email,
      phone: r.properties.phone,
      company: r.properties.company,
    }))
    return { contacts, nextPage: data.paging?.next?.after }
  }

  async createContact(contact: CRMContact): Promise<string> {
    const [firstname, ...rest] = (contact.name || '').split(' ')
    const data = await this.request('/crm/v3/objects/contacts', {
      method: 'POST',
      body: JSON.stringify({
        properties: {
          firstname,
          lastname: rest.join(' '),
          email: contact.email,
          phone: contact.phone,
          company: contact.company,
        },
      }),
    })
    return data.id
  }

  async updateContact(externalId: string, contact: Partial<CRMContact>): Promise<void> {
    const [firstname, ...rest] = (contact.name || '').split(' ')
    await this.request(`/crm/v3/objects/contacts/${externalId}`, {
      method: 'PATCH',
      body: JSON.stringify({
        properties: {
          ...(contact.name && { firstname, lastname: rest.join(' ') }),
          ...(contact.email && { email: contact.email }),
          ...(contact.phone && { phone: contact.phone }),
        },
      }),
    })
  }

  async getDeals(after?: string): Promise<{ deals: any[]; nextPage?: string }> {
    const params = new URLSearchParams({ limit: '100' })
    if (after) params.set('after', after)
    const data = await this.request(`/crm/v3/objects/deals?${params}`)
    return { deals: data.results, nextPage: data.paging?.next?.after }
  }

  async syncContactsInbound(orgId: string): Promise<SyncResult> {
    let processed = 0, failed = 0
    const errors: string[] = []
    let after: string | undefined

    do {
      const { contacts, nextPage } = await this.getContacts(after)
      for (const contact of contacts) {
        try {
          processed++
        } catch (e: any) {
          failed++
          errors.push(e.message)
        }
      }
      after = nextPage
    } while (after)

    return { processed, failed, errors }
  }
}

export function getHubSpotOAuthUrl(clientId: string, redirectUri: string, state: string): string {
  const scopes = ['crm.objects.contacts.read', 'crm.objects.contacts.write', 'crm.objects.deals.read']
  return `https://app.hubspot.com/oauth/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=${scopes.join('%20')}&state=${state}`
}

export async function exchangeHubSpotCode(code: string, clientId: string, clientSecret: string, redirectUri: string) {
  const response = await fetch('https://api.hubapi.com/oauth/v1/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: redirectUri,
      code,
    }),
  })
  if (!response.ok) throw new Error('HubSpot OAuth exchange failed')
  return response.json()
}
