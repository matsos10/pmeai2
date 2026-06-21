import { CRMContact, SyncResult } from './types'

export class PipedriveProvider {
  private apiToken: string
  private baseUrl = 'https://api.pipedrive.com/v1'

  constructor(apiToken: string) {
    this.apiToken = apiToken
  }

  private async request(path: string, options: RequestInit = {}) {
    const separator = path.includes('?') ? '&' : '?'
    const url = `${this.baseUrl}${path}${separator}api_token=${this.apiToken}`
    const response = await fetch(url, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...options.headers },
    })
    if (!response.ok) throw new Error(`Pipedrive API error: ${response.status}`)
    return response.json()
  }

  async getPersons(start = 0, limit = 100): Promise<{ contacts: CRMContact[]; hasMore: boolean }> {
    const data = await this.request(`/persons?start=${start}&limit=${limit}`)
    const contacts: CRMContact[] = (data.data || []).map((p: any) => ({
      externalId: String(p.id),
      name: p.name,
      email: p.email?.[0]?.value,
      phone: p.phone?.[0]?.value,
      company: p.org_id?.name,
    }))
    return { contacts, hasMore: data.additional_data?.pagination?.more_items_in_collection || false }
  }

  async createPerson(contact: CRMContact): Promise<string> {
    const data = await this.request('/persons', {
      method: 'POST',
      body: JSON.stringify({
        name: contact.name,
        email: contact.email ? [{ value: contact.email, primary: true }] : undefined,
        phone: contact.phone ? [{ value: contact.phone, primary: true }] : undefined,
      }),
    })
    return String(data.data.id)
  }

  async getDeals(start = 0, limit = 100) {
    return this.request(`/deals?start=${start}&limit=${limit}`)
  }
}

export function getPipedriveOAuthUrl(clientId: string, redirectUri: string, state: string): string {
  return `https://oauth.pipedrive.com/oauth/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&state=${state}`
}
