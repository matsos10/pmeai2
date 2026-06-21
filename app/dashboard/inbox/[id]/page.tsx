'use client'
import { useState } from 'react'
import { ArrowLeft, Send, Phone, MessageSquare, Mail, User } from 'lucide-react'

export default function ConversationPage({ params }: { params: { id: string } }) {
  const [message, setMessage] = useState('')

  const contact = { name: 'João Silva', phone: '+351 912 345 678', email: 'joao@empresa.pt', leadScore: 75, type: 'lead' }

  const timeline = [
    { type: 'message', channel: 'whatsapp', role: 'user', content: 'Bom dia! Gostava de saber mais sobre os vossos serviços.', time: '10:30' },
    { type: 'message', channel: 'whatsapp', role: 'assistant', content: 'Bom dia, João! Claro, temos soluções para PMEs. Qual é a sua área de negócio?', time: '10:31' },
    { type: 'message', channel: 'whatsapp', role: 'user', content: 'Somos uma empresa de construção civil, cerca de 25 colaboradores.', time: '10:33' },
    { type: 'call', channel: 'voice', direction: 'inbound', duration: 263, summary: 'Pediu orçamento para remodelação. Vai enviar planta.', time: '14:32' },
    { type: 'message', channel: 'email', role: 'user', content: 'Segue em anexo a planta do escritório conforme combinado na chamada.', time: '16:45' },
    { type: 'message', channel: 'email', role: 'assistant', content: 'Obrigado João! Recebemos a planta. Enviamos orçamento em 48h.', time: '16:50' },
    { type: 'message', channel: 'whatsapp', role: 'user', content: 'Obrigado pelo orçamento! Vou analisar.', time: '15:32', date: 'hoje' },
  ]

  const channelBadge = (ch: string) => {
    const colors: Record<string, string> = { whatsapp: 'bg-green-100 text-green-700', voice: 'bg-blue-100 text-blue-700', email: 'bg-purple-100 text-purple-700', chat: 'bg-gray-100 text-gray-700' }
    return <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium uppercase ${colors[ch] || colors.chat}`}>{ch}</span>
  }

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* Main chat area */}
      <div className="flex-1 flex flex-col">
        <div className="p-4 border-b flex items-center gap-3">
          <a href="/dashboard/inbox" className="p-2 hover:bg-gray-100 rounded-lg"><ArrowLeft className="w-5 h-5" /></a>
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-xs">JS</div>
          <div><p className="font-semibold">{contact.name}</p><p className="text-xs text-gray-500">{contact.phone}</p></div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {timeline.map((item, i) => {
            if (item.type === 'call') {
              return (
                <div key={i} className="flex justify-center"><div className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-2 text-sm text-center">
                  <Phone className="w-4 h-4 inline mr-1" /> Chamada {(item as any).direction === 'inbound' ? 'recebida' : 'realizada'} — {Math.floor((item as any).duration / 60)}:{String((item as any).duration % 60).padStart(2, '0')}
                  <p className="text-xs text-gray-500 mt-1">{(item as any).summary}</p>
                </div></div>
              )
            }
            const isUser = item.role === 'user'
            return (
              <div key={i} className={`flex ${isUser ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-[70%] ${isUser ? 'bg-gray-100' : 'bg-blue-600 text-white'} rounded-2xl px-4 py-2`}>
                  <div className="flex items-center gap-1.5 mb-1">{channelBadge(item.channel)}<span className="text-[10px] opacity-60">{item.time}</span></div>
                  <p className="text-sm">{item.content}</p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="p-4 border-t">
          <div className="flex gap-2">
            <input type="text" value={message} onChange={e => setMessage(e.target.value)} placeholder="Escrever mensagem..." className="flex-1 px-4 py-2 border rounded-lg text-sm" />
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"><Send className="w-4 h-4" /></button>
          </div>
        </div>
      </div>

      {/* Contact sidebar */}
      <div className="w-72 border-l bg-gray-50 p-4 space-y-4 hidden lg:block">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto">JS</div>
          <p className="font-semibold mt-2">{contact.name}</p>
          <p className="text-sm text-gray-500">{contact.type}</p>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-gray-400" />{contact.phone}</div>
          <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-gray-400" />{contact.email}</div>
        </div>
        <div className="bg-white rounded-lg p-3 border">
          <p className="text-xs text-gray-500 mb-1">Lead Score</p>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-2 bg-gray-200 rounded-full"><div className="h-2 bg-orange-500 rounded-full" style={{ width: `${contact.leadScore}%` }}></div></div>
            <span className="text-sm font-bold">{contact.leadScore}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
