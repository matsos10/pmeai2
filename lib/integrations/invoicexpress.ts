import { Invoice, InvoiceItem } from './types'

export class InvoiceXpressProvider {
  private apiKey: string
  private accountName: string
  private baseUrl: string

  constructor(apiKey: string, accountName: string) {
    this.apiKey = apiKey
    this.accountName = accountName
    this.baseUrl = `https://${accountName}.app.invoicexpress.com`
  }

  private async request(path: string, options: RequestInit = {}) {
    const separator = path.includes('?') ? '&' : '?'
    const url = `${this.baseUrl}${path}${separator}api_key=${this.apiKey}`
    const response = await fetch(url, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...options.headers },
    })
    if (!response.ok) throw new Error(`InvoiceXpress API error: ${response.status}`)
    return response.json()
  }

  async getClients(page = 1) {
    return this.request(`/clients.json?page=${page}`)
  }

  async createClient(data: { name: string; nif?: string; email?: string; phone?: string }) {
    return this.request('/clients.json', {
      method: 'POST',
      body: JSON.stringify({ client: data }),
    })
  }

  async createInvoice(data: { clientId: number; items: InvoiceItem[]; dueDate: string }) {
    return this.request('/invoices.json', {
      method: 'POST',
      body: JSON.stringify({
        invoice: {
          date: new Date().toISOString().split('T')[0],
          due_date: data.dueDate,
          client_id: data.clientId,
          items: data.items.map(item => ({
            name: item.description,
            quantity: item.quantity,
            unit_price: item.unitPrice,
            tax: { name: 'IVA23', value: item.tax || 23 },
          })),
        },
      }),
    })
  }

  async getInvoices(page = 1) {
    return this.request(`/invoices.json?page=${page}`)
  }

  async finalizeInvoice(invoiceId: number) {
    return this.request(`/invoices/${invoiceId}/change-state.json`, {
      method: 'PUT',
      body: JSON.stringify({ invoice: { state: 'finalized' } }),
    })
  }

  async sendByEmail(invoiceId: number, email: string) {
    return this.request(`/invoices/${invoiceId}/email-document.json`, {
      method: 'PUT',
      body: JSON.stringify({ message: { client: { email } } }),
    })
  }
}
