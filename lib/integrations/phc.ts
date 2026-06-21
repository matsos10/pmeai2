import { SyncResult } from './types'

export class PHCProvider {
  private baseUrl: string
  private apiKey: string

  constructor(baseUrl: string, apiKey: string) {
    this.baseUrl = baseUrl.replace(/\/$/, '')
    this.apiKey = apiKey
  }

  private async request(path: string, options: RequestInit = {}) {
    const response = await fetch(`${this.baseUrl}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
        ...options.headers,
      },
    })
    if (!response.ok) throw new Error(`PHC API error: ${response.status}`)
    return response.json()
  }

  async getCustomers(page = 1, pageSize = 50) {
    return this.request(`/api/customers?page=${page}&pageSize=${pageSize}`)
  }

  async createCustomer(data: { name: string; nif?: string; email?: string; phone?: string; address?: string }) {
    return this.request('/api/customers', { method: 'POST', body: JSON.stringify(data) })
  }

  async getInvoices(page = 1, pageSize = 50) {
    return this.request(`/api/invoices?page=${page}&pageSize=${pageSize}`)
  }

  async getInvoice(id: string) {
    return this.request(`/api/invoices/${id}`)
  }

  async getBalance(customerId: string) {
    return this.request(`/api/customers/${customerId}/balance`)
  }

  async getProducts(page = 1, pageSize = 50) {
    return this.request(`/api/products?page=${page}&pageSize=${pageSize}`)
  }

  async createInvoice(data: { customerId: string; items: any[]; dueDate: string }) {
    return this.request('/api/invoices', { method: 'POST', body: JSON.stringify(data) })
  }

  async syncCustomersInbound(): Promise<SyncResult> {
    let processed = 0, failed = 0
    const errors: string[] = []
    let page = 1
    let hasMore = true

    while (hasMore) {
      try {
        const result = await this.getCustomers(page, 50)
        if (!result.data?.length) { hasMore = false; break }
        processed += result.data.length
        page++
        if (result.data.length < 50) hasMore = false
      } catch (e: any) {
        failed++
        errors.push(e.message)
        hasMore = false
      }
    }
    return { processed, failed, errors }
  }
}
