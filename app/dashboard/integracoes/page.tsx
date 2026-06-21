'use client'
import { useState } from 'react'
import { Plug, Check, AlertCircle, RefreshCw, ExternalLink } from 'lucide-react'

export default function IntegracoesPage() {
  const [configuring, setConfiguring] = useState<string | null>(null)

  const integrations = [
    { id: 'hubspot', name: 'HubSpot', type: 'CRM', icon: '🟠', description: 'CRM completo com contactos, deals e automações', status: null, authType: 'oauth2' },
    { id: 'pipedrive', name: 'Pipedrive', type: 'CRM', icon: '🟢', description: 'CRM focado em vendas e pipeline', status: null, authType: 'oauth2' },
    { id: 'phc', name: 'PHC CS', type: 'ERP', icon: '🔵', description: 'ERP português — clientes, faturas, stock', status: 'active', authType: 'api_key', lastSync: '15 min atrás' },
    { id: 'moloni', name: 'Moloni', type: 'INVOICING', icon: '🟡', description: 'Faturação certificada pela AT', status: null, authType: 'oauth2' },
    { id: 'invoicexpress', name: 'InvoiceXpress', type: 'INVOICING', icon: '🟣', description: 'Faturação online certificada', status: null, authType: 'api_key' },
  ]

  const statusBadge = (status: string | null) => {
    if (!status) return <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">Não ligado</span>
    if (status === 'active') return <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs flex items-center gap-1"><Check className="w-3 h-3" /> Activo</span>
    return <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Erro</span>
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2"><Plug className="w-6 h-6" /> Integrações</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {integrations.map(int => (
          <div key={int.id} className="bg-white rounded-xl border p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{int.icon}</span>
                <div>
                  <h3 className="font-semibold">{int.name}</h3>
                  <p className="text-xs text-gray-500">{int.type}</p>
                </div>
              </div>
              {statusBadge(int.status)}
            </div>
            <p className="text-sm text-gray-600">{int.description}</p>
            <div className="flex items-center gap-2">
              {int.status === 'active' ? (
                <>
                  <button className="flex items-center gap-1 px-3 py-1.5 border rounded-lg text-sm hover:bg-gray-50"><RefreshCw className="w-3 h-3" /> Sincronizar</button>
                  <span className="text-xs text-gray-500">Última sync: {(int as any).lastSync}</span>
                </>
              ) : (
                <button onClick={() => setConfiguring(int.id)} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                  {int.authType === 'oauth2' ? 'Ligar com OAuth' : 'Configurar'}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {configuring && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setConfiguring(null)}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-md space-y-4" onClick={e => e.stopPropagation()}>
            <h2 className="text-lg font-bold">Configurar Integração</h2>
            <div className="space-y-3">
              <div><label className="text-sm font-medium text-gray-700">URL da API</label><input type="url" placeholder="https://api.empresa.pt" className="mt-1 w-full px-3 py-2 border rounded-lg text-sm" /></div>
              <div><label className="text-sm font-medium text-gray-700">API Key</label><input type="password" placeholder="Chave de API" className="mt-1 w-full px-3 py-2 border rounded-lg text-sm" /></div>
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={() => setConfiguring(null)} className="flex-1 px-4 py-2 border rounded-lg text-sm">Cancelar</button>
              <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium">Ligar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
