'use client'
import { useState } from 'react'
import { ArrowLeft, Target, Plus, Play, Pause, CheckCircle, XCircle, Trash2 } from 'lucide-react'

export default function GoalsPage({ params }: { params: { id: string } }) {
  const [showCreate, setShowCreate] = useState(false)

  const goals = [
    { id: '1', name: 'Qualificar 10 leads esta semana', metric: 'LEADS_QUALIFIED', target: 10, current: 6, status: 'ACTIVE', deadline: '2024-01-21', recentActions: ['Enviou email follow-up a João Silva', 'Qualificou lead Pedro Costa (score 52)'] },
    { id: '2', name: 'Realizar 5 chamadas/dia', metric: 'CALLS_MADE', target: 5, current: 3, status: 'ACTIVE', deadline: null, recentActions: ['Chamou Maria Santos — sem resposta', 'Chamou Rui Oliveira — qualificado'] },
    { id: '3', name: 'Enviar 20 emails de follow-up', metric: 'EMAILS_SENT', target: 20, current: 20, status: 'COMPLETED', deadline: '2024-01-15', recentActions: [] },
  ]

  const statusIcon = (s: string) => {
    switch (s) { case 'ACTIVE': return <Play className="w-4 h-4 text-green-600" />; case 'COMPLETED': return <CheckCircle className="w-4 h-4 text-blue-600" />; case 'FAILED': return <XCircle className="w-4 h-4 text-red-600" />; default: return <Pause className="w-4 h-4 text-yellow-600" /> }
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <a href={`/dashboard/agentes/${params.id}`} className="p-2 hover:bg-gray-100 rounded-lg"><ArrowLeft className="w-5 h-5" /></a>
          <h1 className="text-xl font-bold flex items-center gap-2"><Target className="w-5 h-5" /> Objectivos do Agente</h1>
        </div>
        <button onClick={() => setShowCreate(true)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium"><Plus className="w-4 h-4" /> Novo Objectivo</button>
      </div>

      <div className="space-y-4">
        {goals.map(goal => (
          <div key={goal.id} className="bg-white rounded-xl border p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">{statusIcon(goal.status)}<h3 className="font-semibold">{goal.name}</h3></div>
              <div className="flex items-center gap-2">
                {goal.status === 'ACTIVE' && <button className="text-xs px-3 py-1 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100">Executar agora</button>}
                <button className="text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1"><span className="text-gray-500">{goal.metric}</span><span className="font-medium">{goal.current}/{goal.target}</span></div>
              <div className="h-3 bg-gray-100 rounded-full"><div className={`h-3 rounded-full transition-all ${goal.status === 'COMPLETED' ? 'bg-blue-500' : 'bg-green-500'}`} style={{ width: `${Math.min((goal.current / goal.target) * 100, 100)}%` }}></div></div>
            </div>

            {goal.deadline && <p className="text-xs text-gray-500">Prazo: {goal.deadline}</p>}

            {goal.recentActions.length > 0 && (
              <div className="border-t pt-3 mt-3">
                <p className="text-xs font-medium text-gray-500 mb-1">Acções recentes:</p>
                <ul className="space-y-1">{goal.recentActions.map((a, i) => <li key={i} className="text-xs text-gray-600 flex items-start gap-1"><span className="text-green-500 mt-0.5">•</span>{a}</li>)}</ul>
              </div>
            )}
          </div>
        ))}
      </div>

      {showCreate && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowCreate(false)}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-lg space-y-4" onClick={e => e.stopPropagation()}>
            <h2 className="text-lg font-bold">Novo Objectivo</h2>
            <div className="space-y-3">
              <div><label className="text-sm font-medium">Nome</label><input type="text" placeholder="Ex: Qualificar 10 leads esta semana" className="mt-1 w-full px-3 py-2 border rounded-lg text-sm" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-sm font-medium">Métrica</label>
                  <select className="mt-1 w-full px-3 py-2 border rounded-lg text-sm"><option>LEADS_QUALIFIED</option><option>CALLS_MADE</option><option>EMAILS_SENT</option><option>TASKS_COMPLETED</option></select>
                </div>
                <div><label className="text-sm font-medium">Target</label><input type="number" placeholder="10" className="mt-1 w-full px-3 py-2 border rounded-lg text-sm" /></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-sm font-medium">Intervalo (min)</label><input type="number" defaultValue={60} className="mt-1 w-full px-3 py-2 border rounded-lg text-sm" /></div>
                <div><label className="text-sm font-medium">Prazo</label><input type="date" className="mt-1 w-full px-3 py-2 border rounded-lg text-sm" /></div>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={() => setShowCreate(false)} className="flex-1 px-4 py-2 border rounded-lg text-sm">Cancelar</button>
              <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium">Criar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
