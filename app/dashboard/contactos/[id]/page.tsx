'use client'
import { ArrowLeft, Phone, Mail, Building, Tag, MessageSquare, Shield } from 'lucide-react'

export default function ContactProfilePage({ params }: { params: { id: string } }) {
  const contact = {
    id: params.id, name: 'João Silva', email: 'joao@empresa.pt', phone: '+351 912 345 678',
    company: 'Silva Construções', type: 'LEAD', leadScore: 75, tags: ['imobiliário', 'lisboa'],
    notes: 'Interessado em remodelação de escritório. Budget ~50k EUR.',
    optInWhatsApp: true, optInVoice: true, optInEmail: false,
    identities: [
      { channel: 'WHATSAPP', identifier: '+351912345678' },
      { channel: 'EMAIL', identifier: 'joao@empresa.pt' },
      { channel: 'PHONE', identifier: '+351912345678' },
    ],
    conversations: [
      { id: '1', channel: 'WHATSAPP', lastMessage: 'Obrigado pelo orçamento!', date: 'Hoje 15:32' },
      { id: '2', channel: 'VOICE', lastMessage: 'Chamada 4:23 — orçamento', date: 'Hoje 14:32' },
    ],
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <a href="/dashboard/contactos" className="p-2 hover:bg-gray-100 rounded-lg"><ArrowLeft className="w-5 h-5" /></a>
        <h1 className="text-xl font-bold">{contact.name}</h1>
        <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-medium">{contact.type}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-xl border p-6 space-y-4">
            <h2 className="font-semibold">Informações</h2>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="text-xs text-gray-500">Nome</label><input type="text" defaultValue={contact.name} className="w-full mt-1 px-3 py-2 border rounded-lg text-sm" /></div>
              <div><label className="text-xs text-gray-500">Empresa</label><input type="text" defaultValue={contact.company} className="w-full mt-1 px-3 py-2 border rounded-lg text-sm" /></div>
              <div><label className="text-xs text-gray-500">Email</label><input type="email" defaultValue={contact.email} className="w-full mt-1 px-3 py-2 border rounded-lg text-sm" /></div>
              <div><label className="text-xs text-gray-500">Telefone</label><input type="text" defaultValue={contact.phone} className="w-full mt-1 px-3 py-2 border rounded-lg text-sm" /></div>
            </div>
            <div><label className="text-xs text-gray-500">Notas</label><textarea defaultValue={contact.notes} rows={3} className="w-full mt-1 px-3 py-2 border rounded-lg text-sm" /></div>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium">Guardar</button>
          </div>

          <div className="bg-white rounded-xl border p-6 space-y-3">
            <h2 className="font-semibold flex items-center gap-2"><MessageSquare className="w-4 h-4" /> Conversas</h2>
            {contact.conversations.map(conv => (
              <a key={conv.id} href={`/dashboard/inbox/${conv.id}`} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 border">
                <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-xs font-medium">{conv.channel}</span>
                <span className="text-sm flex-1">{conv.lastMessage}</span>
                <span className="text-xs text-gray-500">{conv.date}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-xl border p-4 space-y-3">
            <h3 className="font-semibold">Lead Score</h3>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-600">{contact.leadScore}</div>
              <div className="h-2 bg-gray-200 rounded-full mt-2"><div className="h-2 bg-orange-500 rounded-full" style={{ width: `${contact.leadScore}%` }}></div></div>
            </div>
          </div>

          <div className="bg-white rounded-xl border p-4 space-y-3">
            <h3 className="font-semibold flex items-center gap-2"><Tag className="w-4 h-4" /> Tags</h3>
            <div className="flex flex-wrap gap-2">
              {contact.tags.map(t => <span key={t} className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs">{t}</span>)}
              <button className="px-2 py-1 border border-dashed rounded-full text-xs text-gray-500 hover:border-gray-400">+ Adicionar</button>
            </div>
          </div>

          <div className="bg-white rounded-xl border p-4 space-y-3">
            <h3 className="font-semibold flex items-center gap-2"><Shield className="w-4 h-4" /> Consentimento RGPD</h3>
            <div className="space-y-2">
              {[{ key: 'WhatsApp', value: contact.optInWhatsApp }, { key: 'Voz', value: contact.optInVoice }, { key: 'Email', value: contact.optInEmail }].map(opt => (
                <label key={opt.key} className="flex items-center gap-2 text-sm">
                  <input type="checkbox" defaultChecked={opt.value} className="rounded" />
                  <span>{opt.key}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border p-4 space-y-3">
            <h3 className="font-semibold">Identidades</h3>
            <div className="space-y-1">
              {contact.identities.map((id, i) => (
                <div key={i} className="flex items-center gap-2 text-sm"><span className="px-1.5 py-0.5 bg-gray-100 rounded text-[10px] font-medium">{id.channel}</span><span className="text-gray-600">{id.identifier}</span></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
