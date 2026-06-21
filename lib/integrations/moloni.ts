import { Invoice, InvoiceItem } from './types'

export class MoloniProvider {
  private accessToken: string
  private baseUrl = 'https://api.moloni.pt/v1'

  constructor(accessToken: string) {
    this.accessToken = accessToken
  }

  private async request(path: string, data?: any) {
    const body = new URLSearchParams({ access_token: this.accessToken, ...data })
    const response = await fetch(`${this.baseUrl}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    })
    if (!response.ok) throw new Error(`Moloni API error: ${response.status}`)
    return response.json()
  }

  async getCompanies() {
    return this.request('/companies/getAll/')
  }

  async getCustomers(companyId: string) {
    return this.request('/customers/getAll/', { company_id: companyId })
  }

  async createInvoice(companyId: string, invoice: { customerId: string; items: InvoiceItem[]; dueDate: string }) {
    return this.request('/invoices/insert/', {
      company_id: companyId,
      customer_id: invoice.customerId,
      date: new Date().toISOString().split('T')[0],
      expiration_date: invoice.dueDate,
      products: JSON.stringify(invoice.items.map(item => ({
        name: item.description,
        qty: item.quantity,
        price: item.unitPrice,
        taxes: item.tax ? [{ tax_id: 1, value: item.tax }] : [],
      }))),
    })
  }

  async getDocuments(companyId: string, year?: number) {
    return this.request('/documents/getAll/', {
      company_id: companyId,
      year: year || new Date().getFullYear(),
    })
  }
}

export async function exchangeMoloniCode(code: string, clientId: string, clientSecret: string, redirectUri: string) {
  const response = await fetch('https://api.moloni.pt/v1/grant/', {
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
  if (!response.ok) throw new Error('Moloni OAuth exchange failed')
  return response.json()
}
