'use client'
import { ArrowLeft, Save, Mic, Target } from 'lucide-react'

export default function AgentDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <div className="flex items-center gap-3">
        <a href="/dashboard/agentes" className="p-2 hover:bg-gray-100 rounded-lg"><ArrowLeft className="w-5 h-5" /></a>
        <h1 className="text-xl font-bold">Configurar Agente</h1>
      </div>

      <div className="bg-white rounded-xl border p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div><label className="text-sm font-medium text-gray-700">Nome</label><input type="text" defaultValue="Assistente Vendas" className="mt-1 w-full px-3 py-2 border rounded-lg text-sm" /></div>
          <div><label className="text-sm font-medium text-gray-700">Modelo</label>
            <select defaultValue="gpt-4o-mini" className="mt-1 w-full px-3 py-2 border rounded-lg text-sm">
              <option>gpt-4o-mini</option><option>gpt-4o</option><option>claude-sonnet-4-6</option>
            </select>
          </div>
        </div>
        <div><label className="text-sm font-medium text-gray-700">Descrição</label><input type="text" defaultValue="Qualifica leads e agenda reuniões" className="mt-1 w-full px-3 py-2 border rounded-lg text-sm" /></div>
        <div><label className="text-sm font-medium text-gray-700">System Prompt</label>
          <textarea rows={8} defaultValue="Eres um assistente de vendas para PMEs portuguesas. O teu objectivo é qualificar leads, responder a perguntas sobre serviços e agendar reuniões com a equipa comercial." className="mt-1 w-full px-3 py-2 border rounded-lg text-sm font-mono" />
        </div>
        <div><label className="text-sm font-medium text-gray-700">Temperatura</label>
          <input type="range" min="0" max="1" step="0.1" defaultValue="0.7" className="mt-1 w-full" />
        </div>
      </div>

      <div className="flex gap-3">
        <a href={`/dashboard/agentes/${params.id}/voz`} className="flex items-center gap-2 px-4 py-2 border rounded-lg text-sm font-medium hover:bg-gray-50"><Mic className="w-4 h-4" /> Configurar Voz</a>
        <a href={`/dashboard/agentes/${params.id}/objectivos`} className="flex items-center gap-2 px-4 py-2 border rounded-lg text-sm font-medium hover:bg-gray-50"><Target className="w-4 h-4" /> Objectivos</a>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 ml-auto"><Save className="w-4 h-4" /> Guardar</button>
      </div>
    </div>
  )
}
