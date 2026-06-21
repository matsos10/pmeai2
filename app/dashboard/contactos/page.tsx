'use client'
import { useState } from 'react'
import { Users, Search, Plus, Phone, Mail, Building } from 'lucide-react'

export default function ContactosPage() {
  const [type, setType] = useState<string>('all')
  const [search, setSearch] = useState('')

  const contacts = [
    { id: '1', name: 'João Silva', email: 'joao@empresa.pt', phone: '+351 912 345 678', company: 'Silva Construções', type: 'LEAD', leadScore: 75, tags: ['imobiliário'] },
    { id: '2', name: 'Maria Santos', email: 'maria@santos.pt', phone: '+351 965 432 100', company: 'Santos & Filhos', type: 'CUSTOMER', leadScore: 90, tags: ['premium'] },
    { id: '3', name: 'Pedro Costa', email: 'pedro@costa.pt', phone: '+351 932 111 222', company: 'Costa Tech', type: 'LEAD', leadScore: 45, tags: ['tecnologia'] },
    { id: '4', name: 'Ana Ferreira', email: 'ana@ferreira.pt', phone: '+351 918 765 432', company: null, type: 'LEAD', leadScore: 30, tags: [] },
    { id: '5', name: 'Rui Oliveira', email: 'rui@oliveira.pt', phone: '+351 966 543 210', company: 'Oliveira Lda', type: 'CUSTOMER', leadScore: 85, tags: ['retail'] },
  ]

  const typeBadge = (t: string) => {
    const colors: Record<string, string> = { LEAD: 'bg-yellow-100 text-yellow-700', CUSTOMER: 'bg-green-100 text-green-700', VENDOR: 'bg-purple-100 text-purple-700', PARTNER: 'bg-blue-100 text-blue-700' }
    const labels: Record<string, string> = { LEAD: 'Lead', CUSTOMER: 'Cliente', VENDOR: 'Fornecedor', PARTNER: 'Parceiro' }
    return <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${colors[t]}`}>{labels[t]}</span>
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2"><Users className="w-6 h-6" /> Contactos</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
          <Plus className="w-4 h-4" /> Novo Contacto
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
          <input type="text" placeholder="Pesquisar contactos..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-9 pr-3 py-2 border rounded-lg text-sm" />
        </div>
        <div className="flex gap-2">
          {['all', 'LEAD', 'CUSTOMER', 'VENDOR', 'PARTNER'].map(t => (
            <button key={t} onClick={() => setType(t)} className={`px-3 py-2 rounded-lg text-sm font-medium ${type === t ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'}`}>
              {t === 'all' ? 'Todos' : t === 'LEAD' ? 'Leads' : t === 'CUSTOMER' ? 'Clientes' : t === 'VENDOR' ? 'Fornecedores' : 'Parceiros'}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr><th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">Nome</th><th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">Contacto</th><th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">Tipo</th><th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">Score</th><th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">Tags</th></tr>
          </thead>
          <tbody className="divide-y">
            {contacts.map(c => (
              <tr key={c.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => window.location.href = `/dashboard/contactos/${c.id}`}>
                <td className="px-4 py-3"><div><p className="font-medium text-sm">{c.name}</p>{c.company && <p className="text-xs text-gray-500 flex items-center gap-1"><Building className="w-3 h-3" />{c.company}</p>}</div></td>
                <td className="px-4 py-3 text-sm text-gray-600"><div className="space-y-0.5"><p className="flex items-center gap-1"><Mail className="w-3 h-3" />{c.email}</p><p className="flex items-center gap-1"><Phone className="w-3 h-3" />{c.phone}</p></div></td>
                <td className="px-4 py-3">{typeBadge(c.type)}</td>
                <td className="px-4 py-3"><div className="flex items-center gap-2"><div className="w-16 h-1.5 bg-gray-200 rounded-full"><div className={`h-1.5 rounded-full ${c.leadScore >= 70 ? 'bg-green-500' : c.leadScore >= 40 ? 'bg-yellow-500' : 'bg-gray-400'}`} style={{ width: `${c.leadScore}%` }}></div></div><span className="text-xs font-medium">{c.leadScore}</span></div></td>
                <td className="px-4 py-3"><div className="flex gap-1">{c.tags.map(t => <span key={t} className="px-2 py-0.5 bg-gray-100 rounded text-xs">{t}</span>)}</div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
