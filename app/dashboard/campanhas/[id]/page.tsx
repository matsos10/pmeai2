'use client'
import { ArrowLeft, Play, Pause, Archive, Users, Mail, MessageSquare, Phone, Check } from 'lucide-react'

export default function CampaignDetailPage({ params }: { params: { id: string } }) {
  const campaign = {
    name: 'Onboarding Leads Q1', status: 'ACTIVE', totalContacts: 45, contactsReached: 28,
    steps: [
      { order: 0, channel: 'EMAIL', subject: 'Bem-vindo!', delayHours: 0, triggerCondition: 'ALWAYS' },
      { order: 1, channel: 'WHATSAPP', subject: null, delayHours: 48, triggerCondition: 'NO_REPLY' },
      { order: 2, channel: 'VOICE', subject: null, delayHours: 120, triggerCondition: 'NO_REPLY' },
    ],
  }

  const channelIcon = (ch: string) => {
    switch (ch) { case 'EMAIL': return <Mail className="w-5 h-5 text-purple-500" />; case 'WHATSAPP': return <MessageSquare className="w-5 h-5 text-green-500" />; case 'VOICE': return <Phone className="w-5 h-5 text-blue-500" />; default: return null }
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <a href="/dashboard/campanhas" className="p-2 hover:bg-gray-100 rounded-lg"><ArrowLeft className="w-5 h-5" /></a>
        <h1 className="text-xl font-bold">{campaign.name}</h1>
        <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">Activa</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border p-4 text-center"><p className="text-3xl font-bold">{campaign.totalContacts}</p><p className="text-sm text-gray-500">Total Contactos</p></div>
        <div className="bg-white rounded-xl border p-4 text-center"><p className="text-3xl font-bold text-green-600">{campaign.contactsReached}</p><p className="text-sm text-gray-500">Alcançados</p></div>
        <div className="bg-white rounded-xl border p-4 text-center"><p className="text-3xl font-bold text-blue-600">{Math.round((campaign.contactsReached / campaign.totalContacts) * 100)}%</p><p className="text-sm text-gray-500">Taxa de Progresso</p></div>
      </div>

      <div className="bg-white rounded-xl border p-6">
        <h2 className="font-semibold mb-4">Sequência</h2>
        <div className="space-y-4">
          {campaign.steps.map((step, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">{channelIcon(step.channel)}</div>
                {i < campaign.steps.length - 1 && <div className="w-0.5 h-8 bg-gray-200 mt-1"></div>}
              </div>
              <div className="flex-1 border rounded-lg p-3">
                <div className="flex items-center gap-2"><span className="font-medium text-sm">{step.channel}</span>{step.subject && <span className="text-sm text-gray-500">— {step.subject}</span>}</div>
                <div className="flex gap-3 mt-1 text-xs text-gray-500">
                  <span>Delay: {step.delayHours}h</span>
                  <span>Condição: {step.triggerCondition === 'ALWAYS' ? 'Sempre' : 'Sem resposta'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <button className="flex items-center gap-2 px-4 py-2 bg-yellow-100 text-yellow-700 rounded-lg text-sm font-medium"><Pause className="w-4 h-4" /> Pausar</button>
        <button className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg text-sm font-medium"><Archive className="w-4 h-4" /> Arquivar</button>
      </div>
    </div>
  )
}
