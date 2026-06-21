'use client'
import { ArrowLeft, Play, Pause, Phone, Clock, TrendingUp, Tag } from 'lucide-react'
import { useState } from 'react'

export default function CallDetailPage({ params }: { params: { id: string } }) {
  const [playing, setPlaying] = useState(false)

  const call = {
    id: params.id,
    direction: 'inbound',
    phone: '+351 912 345 678',
    name: 'João Silva',
    duration: 263,
    status: 'completed',
    sentiment: 'positive',
    topics: ['orçamento', 'prazo de entrega', 'condições de pagamento'],
    summary: 'Cliente interessado em orçamento para remodelação de escritório. Discutiu prazos e condições. Vai enviar planta por email.',
    createdAt: '2024-01-15T14:32:00',
    transcript: [
      { role: 'assistant', text: 'Olá! Bem-vindo à PME Solutions. Em que posso ajudar?' },
      { role: 'user', text: 'Bom dia, queria pedir um orçamento para remodelação do meu escritório.' },
      { role: 'assistant', text: 'Com certeza! Pode dar-me mais detalhes sobre o espaço? Qual é a área aproximada?' },
      { role: 'user', text: 'É um espaço de cerca de 120 metros quadrados, open space.' },
      { role: 'assistant', text: 'Entendido. E que tipo de remodelação pretende? Pintura, divisórias, mobiliário?' },
      { role: 'user', text: 'Tudo. Quero dividir em 4 gabinetes mais uma sala de reuniões.' },
      { role: 'assistant', text: 'Perfeito. Vou precisar da planta do espaço para elaborar o orçamento. Pode enviar por email?' },
      { role: 'user', text: 'Sim, envio ainda hoje. Qual é o email?' },
      { role: 'assistant', text: 'Pode enviar para orcamentos@pmesolutions.pt. Qual é o prazo ideal para a obra?' },
      { role: 'user', text: 'Idealmente gostava de ter tudo pronto em 2 meses.' },
      { role: 'assistant', text: 'Tomei nota. Assim que recebermos a planta, enviamos o orçamento detalhado em 48 horas. Mais alguma questão?' },
      { role: 'user', text: 'Não, era tudo. Obrigado!' },
      { role: 'assistant', text: 'Obrigado nós, João! Bom dia.' },
    ],
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <a href="/dashboard/chamadas" className="p-2 hover:bg-gray-100 rounded-lg"><ArrowLeft className="w-5 h-5" /></a>
        <h1 className="text-xl font-bold">Chamada com {call.name}</h1>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${call.sentiment === 'positive' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
          {call.sentiment === 'positive' ? '😊 Positivo' : '😐 Neutro'}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {/* Audio player */}
          <div className="bg-white rounded-xl border p-4">
            <div className="flex items-center gap-4">
              <button onClick={() => setPlaying(!playing)} className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700">
                {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </button>
              <div className="flex-1">
                <div className="h-2 bg-gray-200 rounded-full"><div className="h-2 bg-blue-600 rounded-full w-1/3"></div></div>
                <div className="flex justify-between mt-1 text-xs text-gray-500"><span>1:28</span><span>4:23</span></div>
              </div>
            </div>
          </div>

          {/* Transcript */}
          <div className="bg-white rounded-xl border p-4">
            <h2 className="font-semibold mb-4">Transcrição</h2>
            <div className="space-y-3">
              {call.transcript.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'assistant' ? 'justify-start' : 'justify-end'}`}>
                  <div className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${msg.role === 'assistant' ? 'bg-gray-100 text-gray-900' : 'bg-blue-600 text-white'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl border p-4 space-y-3">
            <h3 className="font-semibold">Detalhes</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-gray-400" /><span>{call.phone}</span></div>
              <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-gray-400" /><span>{Math.floor(call.duration / 60)}:{String(call.duration % 60).padStart(2, '0')} minutos</span></div>
              <div className="flex items-center gap-2"><TrendingUp className="w-4 h-4 text-gray-400" /><span className="capitalize">{call.direction === 'inbound' ? 'Recebida' : 'Realizada'}</span></div>
            </div>
          </div>

          <div className="bg-white rounded-xl border p-4 space-y-3">
            <h3 className="font-semibold">Resumo AI</h3>
            <p className="text-sm text-gray-600">{call.summary}</p>
          </div>

          <div className="bg-white rounded-xl border p-4 space-y-3">
            <h3 className="font-semibold flex items-center gap-2"><Tag className="w-4 h-4" /> Tópicos</h3>
            <div className="flex flex-wrap gap-2">
              {call.topics.map(t => <span key={t} className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs">{t}</span>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
