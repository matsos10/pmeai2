'use client'
import { useState } from 'react'
import { Phone, Plus, Globe, Check } from 'lucide-react'

export default function NumerosPage() {
  const [showImport, setShowImport] = useState(false)

  const numbers = [
    { id: '1', number: '+351 211 234 567', provider: 'VAPI', label: 'Escritório Lisboa', capabilities: ['voice', 'sms'], isActive: true },
    { id: '2', number: '+351 220 987 654', provider: 'TWILIO', label: 'Escritório Porto', capabilities: ['voice'], isActive: true },
  ]

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Números de Telefone</h1>
        <button onClick={() => setShowImport(true)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
          <Plus className="w-4 h-4" /> Importar Número
        </button>
      </div>

      <div className="grid gap-4">
        {numbers.map(num => (
          <div key={num.id} className="bg-white rounded-xl border p-4 flex items-center gap-4">
            <div className="p-3 bg-blue-50 rounded-lg"><Phone className="w-5 h-5 text-blue-600" /></div>
            <div className="flex-1">
              <p className="font-semibold">{num.number}</p>
              <p className="text-sm text-gray-500">{num.label}</p>
            </div>
            <span className="px-2 py-1 bg-gray-100 rounded text-xs font-medium">{num.provider}</span>
            <div className="flex gap-1">
              {num.capabilities.map(c => <span key={c} className="px-2 py-1 bg-green-50 text-green-700 rounded text-xs">{c}</span>)}
            </div>
            {num.isActive && <div className="flex items-center gap-1 text-green-600 text-sm"><Check className="w-4 h-4" /> Activo</div>}
          </div>
        ))}
      </div>

      {showImport && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowImport(false)}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-md space-y-4" onClick={e => e.stopPropagation()}>
            <h2 className="text-lg font-bold">Importar Número</h2>
            <div className="space-y-3">
              <div><label className="text-sm font-medium text-gray-700">Número (E.164)</label><input type="text" placeholder="+351211234567" className="mt-1 w-full px-3 py-2 border rounded-lg" /></div>
              <div><label className="text-sm font-medium text-gray-700">Provider</label>
                <select className="mt-1 w-full px-3 py-2 border rounded-lg"><option>VAPI</option><option>TWILIO</option></select>
              </div>
              <div><label className="text-sm font-medium text-gray-700">Provider ID</label><input type="text" placeholder="ID do número no provider" className="mt-1 w-full px-3 py-2 border rounded-lg" /></div>
              <div><label className="text-sm font-medium text-gray-700">Label</label><input type="text" placeholder="Ex: Escritório Lisboa" className="mt-1 w-full px-3 py-2 border rounded-lg" /></div>
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={() => setShowImport(false)} className="flex-1 px-4 py-2 border rounded-lg text-sm">Cancelar</button>
              <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium">Importar</button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
        <h3 className="font-semibold text-blue-900 flex items-center gap-2"><Globe className="w-4 h-4" /> Como configurar</h3>
        <ol className="mt-2 text-sm text-blue-800 space-y-1 list-decimal list-inside">
          <li>Cria uma conta em <strong>vapi.ai</strong> ou <strong>twilio.com</strong></li>
          <li>Compra um número português (+351)</li>
          <li>Copia o ID do número no dashboard do provider</li>
          <li>Importa aqui com o formato E.164</li>
          <li>Configura o webhook no provider: <code className="bg-blue-100 px-1 rounded">https://teu-dominio.pt/api/webhooks/voice/ORG_ID</code></li>
        </ol>
      </div>
    </div>
  )
}
