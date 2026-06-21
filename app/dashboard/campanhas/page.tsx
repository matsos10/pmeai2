'use client'
import { Megaphone, Plus, Play, Pause, Users, Mail, Phone, MessageSquare } from 'lucide-react'

export default function CampanhasPage() {
  const campaigns = [
    { id: '1', name: 'Onboarding Leads Q1', status: 'ACTIVE', totalContacts: 45, contactsReached: 28, steps: 3, channels: ['email', 'whatsapp'] },
    { id: '2', name: 'Reactivação Clientes', status: 'DRAFT', totalContacts: 0, contactsReached: 0, steps: 4, channels: ['email', 'whatsapp', 'voice'] },
    { id: '3', name: 'Follow-up Orçamentos', status: 'PAUSED', totalContacts: 12, contactsReached: 8, steps: 2, channels: ['whatsapp'] },
    { id: '4', name: 'Campanha Natal 2024', status: 'COMPLETED', totalContacts: 150, contactsReached: 142, steps: 5, channels: ['email', 'whatsapp', 'voice'] },
  ]

  const statusBadge = (s: string) => {
    const colors: Record<string, string> = { ACTIVE: 'bg-green-100 text-green-700', DRAFT: 'bg-gray-100 text-gray-700', PAUSED: 'bg-yellow-100 text-yellow-700', COMPLETED: 'bg-blue-100 text-blue-700' }
    const labels: Record<string, string> = { ACTIVE: 'Activa', DRAFT: 'Rascunho', PAUSED: 'Pausada', COMPLETED: 'Concluída' }
    return <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[s]}`}>{labels[s]}</span>
  }

  const channelIcon = (ch: string) => {
    switch (ch) {
      case 'email': return <Mail className="w-3.5 h-3.5 text-purple-500" />
      case 'whatsapp': return <MessageSquare className="w-3.5 h-3.5 text-green-500" />
      case 'voice': return <Phone className="w-3.5 h-3.5 text-blue-500" />
      default: return null
    }
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2"><Megaphone className="w-6 h-6" /> Campanhas</h1>
        <a href="/dashboard/campanhas/nova" className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
          <Plus className="w-4 h-4" /> Nova Campanha
        </a>
      </div>

      <div className="grid gap-4">
        {campaigns.map(c => (
          <a key={c.id} href={`/dashboard/campanhas/${c.id}`} className="bg-white rounded-xl border p-5 hover:border-blue-300 transition-colors block">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <h3 className="font-semibold">{c.name}</h3>
                {statusBadge(c.status)}
              </div>
              <div className="flex items-center gap-1">{c.channels.map((ch, i) => <span key={i}>{channelIcon(ch)}</span>)}</div>
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-600">
              <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {c.totalContacts} contactos</span>
              <span>{c.contactsReached} alcançados</span>
              <span>{c.steps} passos</span>
            </div>
            {c.totalContacts > 0 && (
              <div className="mt-3 h-2 bg-gray-100 rounded-full">
                <div className="h-2 bg-green-500 rounded-full transition-all" style={{ width: `${(c.contactsReached / c.totalContacts) * 100}%` }}></div>
              </div>
            )}
          </a>
        ))}
      </div>
    </div>
  )
}
