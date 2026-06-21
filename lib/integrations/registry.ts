import { IntegrationProvider } from './types'

export const INTEGRATION_PROVIDERS: IntegrationProvider[] = [
  {
    id: 'hubspot',
    name: 'HubSpot',
    type: 'CRM',
    icon: '🟠',
    description: 'CRM completo com contactos, deals e automações',
    authType: 'oauth2',
  },
  {
    id: 'pipedrive',
    name: 'Pipedrive',
    type: 'CRM',
    icon: '🟢',
    description: 'CRM focado em vendas e pipeline',
    authType: 'oauth2',
  },
  {
    id: 'phc',
    name: 'PHC CS',
    type: 'ERP',
    icon: '🔵',
    description: 'ERP português — clientes, faturas, stock',
    authType: 'api_key',
    configFields: [
      { key: 'baseUrl', label: 'URL da API PHC', type: 'url', required: true, placeholder: 'https://phc.empresa.pt' },
      { key: 'apiKey', label: 'API Key', type: 'password', required: true },
    ],
  },
  {
    id: 'moloni',
    name: 'Moloni',
    type: 'INVOICING',
    icon: '🟡',
    description: 'Faturação certificada pela AT',
    authType: 'oauth2',
  },
  {
    id: 'invoicexpress',
    name: 'InvoiceXpress',
    type: 'INVOICING',
    icon: '🟣',
    description: 'Faturação online certificada',
    authType: 'api_key',
    configFields: [
      { key: 'accountName', label: 'Nome da conta', type: 'text', required: true, placeholder: 'empresa' },
      { key: 'apiKey', label: 'API Key', type: 'password', required: true },
    ],
  },
]

export function getProviderConfig(providerId: string): IntegrationProvider | undefined {
  return INTEGRATION_PROVIDERS.find(p => p.id === providerId)
}
