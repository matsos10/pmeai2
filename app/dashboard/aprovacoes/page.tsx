'use client'
import { useState } from 'react'
import { Shield, Check, X, Clock, ChevronDown, Phone } from 'lucide-react'

export default function AprovacoesPage() {
  const [expanded, setExpanded] = useState<string | null>(null)

  const approvals = [
    { id: '1', type: 'OUTBOUND_CALL', status: 'PENDING', contactName: 'João Silva', phone: '+351 912 345 678', reason: 'Campanha: follow-up orçamento', createdAt: '15:32', expiresAt: 'Amanhã 15:32' },
    { id: '2', type: 'OUTBOUND_CALL', status: 'PENDING', contactName: 'Maria Santos', phone: '+351 965 432 100', reason: 'Goal: qualificar lead (score 45)', createdAt: '14:20', expiresAt: 'Amanhã 14:20' },
    { id: '3', type: 'OUTBOUND_CALL', status: 'APPROVED', contactName: 'Pedro Costa', phone: '+351 932 111 222', reason: 'Campanha: reativação', createdAt: '12:00', decidedBy: 'admin@empresa.pt' },
    { id: '4', type: 'DATA_ACCESS', status: 'REJECTED', contactName: 'Ana Ferreira', phone: '+351 918 765 432', reason: 'Acesso a dados financeiros', createdAt: '11:30', decidedBy: 'admin@empresa.pt' },
  ]

  const statusBadge = (s: string) => {
    const colors: Record<string, string> = { PENDING: 'bg-yellow-100 text-yellow-700', APPROVED: 'bg-green-100 text-green-700', REJECTED: 'bg-red-100 text-red-700', EXPIRED: 'bg-gray-100 text-gray-700' }
    const labels: Record<string, string> = { PENDING: 'Pendente', APPROVED: 'Aprovado', REJECTED: 'Rejeitado', EXPIRED: 'Expirado' }
    return <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[s]}`}>{labels[s]}</span>
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2"><Shield className="w-6 h-6" /> Aprovações RGPD</h1>
        <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium">
          {approvals.filter(a => a.status === 'PENDING').length} pendentes
        </span>
      </div>

      <div className="space-y-3">
        {approvals.map(a => (
          <div key={a.id} className="bg-white rounded-xl border overflow-hidden">
            <div className="p-4 flex items-center gap-4 cursor-pointer hover:bg-gray-50" onClick={() => setExpanded(expanded === a.id ? null : a.id)}>
              <div className="p-2 bg-blue-50 rounded-lg"><Phone className="w-5 h-5 text-blue-600" /></div>
              <div className="flex-1">
                <p className="font-medium">{a.contactName}</p>
                <p className="text-sm text-gray-500">{a.reason}</p>
              </div>
              {statusBadge(a.status)}
              <span className="text-xs text-gray-500">{a.createdAt}</span>
              <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${expanded === a.id ? 'rotate-180' : ''}`} />
            </div>

            {expanded === a.id && (
              <div className="px-4 pb-4 border-t pt-3 bg-gray-50">
                <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                  <div><span className="text-gray-500">Tipo:</span> <span className="font-medium">{a.type}</span></div>
                  <div><span className="text-gray-500">Telefone:</span> <span className="font-medium">{a.phone}</span></div>
                  <div><span className="text-gray-500">Expira:</span> <span>{(a as any).expiresAt || '—'}</span></div>
                  <div><span className="text-gray-500">Decidido por:</span> <span>{(a as any).decidedBy || '—'}</span></div>
                </div>
                {a.status === 'PENDING' && (
                  <div className="flex gap-2">
                    <button className="flex items-center gap-1 px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700"><Check className="w-4 h-4" /> Aprovar</button>
                    <button className="flex items-center gap-1 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700"><X className="w-4 h-4" /> Rejeitar</button>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
