'use client'
import { useState } from 'react'
import { ArrowLeft, Plus, Mail, MessageSquare, Phone, Trash2 } from 'lucide-react'

interface Step { channel: string; subject: string; template: string; delayHours: number; triggerCondition: string }

export default function NovaCampanhaPage() {
  const [steps, setSteps] = useState<Step[]>([
    { channel: 'EMAIL', subject: 'Bem-vindo!', template: 'Olá {{contactName}}, obrigado pelo seu interesse...', delayHours: 0, triggerCondition: 'ALWAYS' },
  ])

  const addStep = () => {
    setSteps([...steps, { channel: 'WHATSAPP', subject: '', template: '', delayHours: 48, triggerCondition: 'NO_REPLY' }])
  }

  const removeStep = (i: number) => setSteps(steps.filter((_, idx) => idx !== i))

  const channelIcon = (ch: string) => {
    switch (ch) { case 'EMAIL': return <Mail className="w-4 h-4" />; case 'WHATSAPP': return <MessageSquare className="w-4 h-4" />; case 'VOICE': return <Phone className="w-4 h-4" />; default: return null }
  }

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-3">
        <a href="/dashboard/campanhas" className="p-2 hover:bg-gray-100 rounded-lg"><ArrowLeft className="w-5 h-5" /></a>
        <h1 className="text-xl font-bold">Nova Campanha</h1>
      </div>

      {/* Details section */}
      <div className="bg-white rounded-xl border p-6 space-y-4">
        <h2 className="font-semibold">Detalhes</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2"><label className="text-sm font-medium text-gray-700">Nome da campanha</label><input type="text" placeholder="Ex: Onboarding Novos Leads" className="mt-1 w-full px-3 py-2 border rounded-lg text-sm" /></div>
          <div className="col-span-2"><label className="text-sm font-medium text-gray-700">Descrição</label><textarea placeholder="Objectivo da campanha..." rows={2} className="mt-1 w-full px-3 py-2 border rounded-lg text-sm" /></div>
        </div>
      </div>

      {/* Audience section */}
      <div className="bg-white rounded-xl border p-6 space-y-4">
        <h2 className="font-semibold">Audiência</h2>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="text-sm font-medium text-gray-700">Tipo de contacto</label>
            <select className="mt-1 w-full px-3 py-2 border rounded-lg text-sm"><option value="">Todos</option><option>LEAD</option><option>CUSTOMER</option></select>
          </div>
          <div><label className="text-sm font-medium text-gray-700">Tags (separadas por vírgula)</label><input type="text" placeholder="imobiliário, lisboa" className="mt-1 w-full px-3 py-2 border rounded-lg text-sm" /></div>
          <div><label className="text-sm font-medium text-gray-700">Lead Score mínimo</label><input type="number" placeholder="0" className="mt-1 w-full px-3 py-2 border rounded-lg text-sm" /></div>
          <div><label className="text-sm font-medium text-gray-700">Lead Score máximo</label><input type="number" placeholder="100" className="mt-1 w-full px-3 py-2 border rounded-lg text-sm" /></div>
        </div>
      </div>

      {/* Steps section */}
      <div className="bg-white rounded-xl border p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Sequência</h2>
          <button onClick={addStep} className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700"><Plus className="w-4 h-4" /> Adicionar passo</button>
        </div>

        <div className="space-y-4">
          {steps.map((step, i) => (
            <div key={i} className="border rounded-lg p-4 space-y-3 relative">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-6 h-6 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold">{i + 1}</span>
                <span className="font-medium text-sm">Passo {i + 1}</span>
                {i > 0 && <button onClick={() => removeStep(i)} className="ml-auto text-red-500 hover:text-red-700"><Trash2 className="w-4 h-4" /></button>}
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div><label className="text-xs text-gray-500">Canal</label>
                  <select value={step.channel} onChange={e => { const newSteps = [...steps]; newSteps[i].channel = e.target.value; setSteps(newSteps) }} className="mt-1 w-full px-3 py-2 border rounded-lg text-sm">
                    <option value="EMAIL">Email</option><option value="WHATSAPP">WhatsApp</option><option value="VOICE">Chamada</option>
                  </select>
                </div>
                <div><label className="text-xs text-gray-500">Delay (horas)</label><input type="number" value={step.delayHours} onChange={e => { const newSteps = [...steps]; newSteps[i].delayHours = parseInt(e.target.value); setSteps(newSteps) }} className="mt-1 w-full px-3 py-2 border rounded-lg text-sm" /></div>
                <div><label className="text-xs text-gray-500">Condição</label>
                  <select value={step.triggerCondition} onChange={e => { const newSteps = [...steps]; newSteps[i].triggerCondition = e.target.value; setSteps(newSteps) }} className="mt-1 w-full px-3 py-2 border rounded-lg text-sm">
                    <option value="ALWAYS">Sempre</option><option value="NO_REPLY">Sem resposta</option>
                  </select>
                </div>
              </div>
              {step.channel === 'EMAIL' && <div><label className="text-xs text-gray-500">Assunto</label><input type="text" value={step.subject} onChange={e => { const newSteps = [...steps]; newSteps[i].subject = e.target.value; setSteps(newSteps) }} className="mt-1 w-full px-3 py-2 border rounded-lg text-sm" /></div>}
              <div><label className="text-xs text-gray-500">Mensagem</label><textarea value={step.template} onChange={e => { const newSteps = [...steps]; newSteps[i].template = e.target.value; setSteps(newSteps) }} rows={3} className="mt-1 w-full px-3 py-2 border rounded-lg text-sm" placeholder="Use {{contactName}} e {{companyName}} para personalizar" /></div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <button className="px-6 py-2 border rounded-lg text-sm font-medium hover:bg-gray-50">Guardar rascunho</button>
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">Criar e Iniciar</button>
      </div>
    </div>
  )
}
