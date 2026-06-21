'use client'
import { Bot, Plus, Settings, Mic, Target } from 'lucide-react'

export default function AgentesPage() {
  const agents = [
    { id: '1', name: 'Assistente Vendas', description: 'Qualifica leads e agenda reuniões', model: 'gpt-4o-mini', hasVoice: true, goalsCount: 2 },
    { id: '2', name: 'Suporte Cliente', description: 'Responde a FAQs e encaminha tickets', model: 'gpt-4o-mini', hasVoice: false, goalsCount: 0 },
    { id: '3', name: 'Agente Imobiliário', description: 'Especialista em imóveis e orçamentos', model: 'gpt-4o', hasVoice: true, goalsCount: 1 },
  ]

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2"><Bot className="w-6 h-6" /> Agentes</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
          <Plus className="w-4 h-4" /> Novo Agente
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {agents.map(agent => (
          <div key={agent.id} className="bg-white rounded-xl border p-5 space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Bot className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold">{agent.name}</h3>
                  <p className="text-xs text-gray-500">{agent.model}</p>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-600">{agent.description}</p>
            <div className="flex items-center gap-2 flex-wrap">
              <a href={`/dashboard/agentes/${agent.id}`} className="flex items-center gap-1 px-3 py-1.5 border rounded-lg text-sm hover:bg-gray-50">
                <Settings className="w-3 h-3" /> Configurar
              </a>
              <a href={`/dashboard/agentes/${agent.id}/voz`} className="flex items-center gap-1 px-3 py-1.5 border rounded-lg text-sm hover:bg-gray-50">
                <Mic className="w-3 h-3" /> Voz {agent.hasVoice && <span className="w-2 h-2 bg-green-500 rounded-full"></span>}
              </a>
              <a href={`/dashboard/agentes/${agent.id}/objectivos`} className="flex items-center gap-1 px-3 py-1.5 border rounded-lg text-sm hover:bg-gray-50">
                <Target className="w-3 h-3" /> Objectivos {agent.goalsCount > 0 && <span className="text-xs text-blue-600">({agent.goalsCount})</span>}
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
