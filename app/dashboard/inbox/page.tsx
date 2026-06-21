'use client'
import { useState } from 'react'
import { MessageSquare, Phone, Mail, Search, Filter } from 'lucide-react'

export default function InboxPage() {
  const [status, setStatus] = useState<'all' | 'open' | 'waiting' | 'resolved'>('open')
  const [search, setSearch] = useState('')

  const conversations = [
    { id: '1', name: 'João Silva', lastMessage: 'Obrigado pelo orçamento! Vou analisar.', channel: 'whatsapp', time: '15:32', unread: 2, leadScore: 75 },
    { id: '2', name: 'Maria Santos', lastMessage: 'Chamada concluída — 4:23', channel: 'voice', time: '14:45', unread: 0, leadScore: 60 },
    { id: '3', name: 'Pedro Costa', lastMessage: 'Podem enviar a fatura?', channel: 'email', time: '13:20', unread: 1, leadScore: 90 },
    { id: '4', name: 'Ana Ferreira', lastMessage: 'Qual é o horário de funcionamento?', channel: 'chat', time: '12:05', unread: 1, leadScore: 30 },
    { id: '5', name: 'Rui Oliveira', lastMessage: 'Preciso de ajuda com a instalação', channel: 'whatsapp', time: '11:30', unread: 3, leadScore: 55 },
  ]

  const channelIcon = (ch: string) => {
    switch (ch) {
      case 'whatsapp': return <MessageSquare className="w-4 h-4 text-green-600" />
      case 'voice': return <Phone className="w-4 h-4 text-blue-600" />
      case 'email': return <Mail className="w-4 h-4 text-purple-600" />
      default: return <MessageSquare className="w-4 h-4 text-gray-600" />
    }
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Inbox</h1>
        <div className="flex gap-2">
          {(['all', 'open', 'waiting', 'resolved'] as const).map(s => (
            <button key={s} onClick={() => setStatus(s)} className={`px-3 py-1.5 rounded-lg text-sm font-medium ${status === s ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'}`}>
              {s === 'all' ? 'Todos' : s === 'open' ? 'Abertos' : s === 'waiting' ? 'A aguardar' : 'Resolvidos'}
            </button>
          ))}
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
        <input type="text" placeholder="Pesquisar conversas..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-9 pr-3 py-2 border rounded-lg text-sm bg-white" />
      </div>

      <div className="bg-white rounded-xl border divide-y">
        {conversations.map(conv => (
          <a key={conv.id} href={`/dashboard/inbox/${conv.id}`} className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
              {conv.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="font-medium text-gray-900">{conv.name}</p>
                {conv.leadScore >= 70 && <span className="text-xs">🔥</span>}
              </div>
              <div className="flex items-center gap-1.5">
                {channelIcon(conv.channel)}
                <p className="text-sm text-gray-500 truncate">{conv.lastMessage}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">{conv.time}</p>
              {conv.unread > 0 && <span className="inline-flex items-center justify-center w-5 h-5 bg-blue-600 text-white rounded-full text-xs mt-1">{conv.unread}</span>}
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
