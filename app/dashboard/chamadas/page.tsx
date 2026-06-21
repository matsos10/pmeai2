'use client'
import { useState } from 'react'
import { Phone, PhoneIncoming, PhoneOutgoing, Clock, Search, Filter } from 'lucide-react'

export default function ChamadasPage() {
  const [filter, setFilter] = useState<'all' | 'inbound' | 'outbound' | 'active'>('all')
  const [search, setSearch] = useState('')

  const stats = [
    { label: 'Total Hoje', value: '24', icon: Phone, color: 'text-blue-600' },
    { label: 'Recebidas', value: '18', icon: PhoneIncoming, color: 'text-green-600' },
    { label: 'Realizadas', value: '6', icon: PhoneOutgoing, color: 'text-orange-600' },
    { label: 'Duração Média', value: '3:42', icon: Clock, color: 'text-purple-600' },
  ]

  const calls = [
    { id: '1', direction: 'inbound', phone: '+351 912 345 678', name: 'João Silva', duration: '4:23', status: 'completed', sentiment: 'positive', time: '14:32' },
    { id: '2', direction: 'outbound', phone: '+351 965 432 100', name: 'Maria Santos', duration: '2:15', status: 'completed', sentiment: 'neutral', time: '13:45' },
    { id: '3', direction: 'inbound', phone: '+351 932 111 222', name: 'Pedro Costa', duration: '6:01', status: 'completed', sentiment: 'negative', time: '12:20' },
    { id: '4', direction: 'outbound', phone: '+351 918 765 432', name: 'Ana Ferreira', duration: '0:00', status: 'no_answer', sentiment: null, time: '11:55' },
    { id: '5', direction: 'inbound', phone: '+351 966 543 210', name: 'Rui Oliveira', duration: '—', status: 'active', sentiment: null, time: '15:01' },
  ]

  const sentimentBadge = (s: string | null) => {
    if (!s) return null
    const colors: Record<string, string> = { positive: 'bg-green-100 text-green-700', neutral: 'bg-gray-100 text-gray-700', negative: 'bg-red-100 text-red-700' }
    const labels: Record<string, string> = { positive: 'Positivo', neutral: 'Neutro', negative: 'Negativo' }
    return <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${colors[s]}`}>{labels[s]}</span>
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Chamadas</h1>
        <a href="/dashboard/chamadas/numeros" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
          Gerir Números
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border p-4 flex items-center gap-3">
            <div className={`p-2 rounded-lg bg-gray-50 ${stat.color}`}><stat.icon className="w-5 h-5" /></div>
            <div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border">
        <div className="p-4 border-b flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input type="text" placeholder="Pesquisar chamadas..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-9 pr-3 py-2 border rounded-lg text-sm" />
          </div>
          <div className="flex gap-2">
            {(['all', 'inbound', 'outbound', 'active'] as const).map(f => (
              <button key={f} onClick={() => setFilter(f)} className={`px-3 py-2 rounded-lg text-sm font-medium ${filter === f ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'}`}>
                {f === 'all' ? 'Todas' : f === 'inbound' ? 'Recebidas' : f === 'outbound' ? 'Realizadas' : 'Activas'}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y">
          {calls.map(call => (
            <a key={call.id} href={`/dashboard/chamadas/${call.id}`} className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors">
              <div className={`p-2 rounded-full ${call.direction === 'inbound' ? 'bg-green-100' : 'bg-orange-100'}`}>
                {call.direction === 'inbound' ? <PhoneIncoming className="w-4 h-4 text-green-600" /> : <PhoneOutgoing className="w-4 h-4 text-orange-600" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 truncate">{call.name}</p>
                <p className="text-sm text-gray-500">{call.phone}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium">{call.duration}</p>
                <p className="text-xs text-gray-500">{call.time}</p>
              </div>
              <div className="w-20 text-right">{sentimentBadge(call.sentiment)}</div>
              {call.status === 'active' && <span className="flex h-3 w-3"><span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-green-400 opacity-75"></span><span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span></span>}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
