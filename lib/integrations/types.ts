export interface IntegrationProvider {
  id: string
  name: string
  type: 'CRM' | 'ERP' | 'INVOICING' | 'COMMUNICATION'
  icon: string
  description: string
  authType: 'oauth2' | 'api_key' | 'credentials'
  configFields?: ConfigField[]
}

export interface ConfigField {
  key: string
  label: string
  type: 'text' | 'password' | 'url'
  required: boolean
  placeholder?: string
}

export interface SyncResult {
  processed: number
  failed: number
  errors: string[]
}

export interface CRMContact {
  externalId: string
  name: string
  email?: string
  phone?: string
  company?: string
  metadata?: Record<string, any>
}

export interface Invoice {
  externalId: string
  contactId: string
  amount: number
  currency: string
  status: 'draft' | 'sent' | 'paid' | 'overdue'
  dueDate: string
  items: InvoiceItem[]
}

export interface InvoiceItem {
  description: string
  quantity: number
  unitPrice: number
  tax?: number
}
