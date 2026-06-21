'use client'
import { useState } from 'react'
import { ArrowLeft, Play, Check, Search } from 'lucide-react'

export default function AgentVoicePage({ params }: { params: { id: string } }) {
  const [selectedVoice, setSelectedVoice] = useState<string | null>('EXAVITQu4vr4xnSDxMaL')
  const [language, setLanguage] = useState('all')
  const [gender, setGender] = useState('all')
  const [playing, setPlaying] = useState<string | null>(null)

  const voices = [
    { id: 'pNInz6obpgDQGcFmaJgB', name: 'António', language: 'pt-PT', gender: 'male' },
    { id: 'EXAVITQu4vr4xnSDxMaL', name: 'Maria', language: 'pt-PT', gender: 'female' },
    { id: '21m00Tcm4TlvDq8ikWAM', name: 'João', language: 'pt-PT', gender: 'male' },
    { id: 'AZnzlk1XvdvUeBnXmlld', name: 'Sofia', language: 'pt-PT', gender: 'female' },
    { id: 'IKne3meq5aSn9XLyUdCD', name: 'Miguel', language: 'pt-PT', gender: 'male' },
    { id: 'ThT5KcBeYPX3keUQqHPh', name: 'Lucas', language: 'pt-BR', gender: 'male' },
    { id: 'jsCqWAovK2LkecY7zXl4', name: 'Camila', language: 'pt-BR', gender: 'female' },
    { id: 'ErXwobaYiN019PkySvjV', name: 'James', language: 'en', gender: 'male' },
    { id: 'MF3mGyEYCl7XYWbV9V6O', name: 'Emily', language: 'en', gender: 'female' },
  ]

  const filtered = voices.filter(v => (language === 'all' || v.language === language) && (gender === 'all' || v.gender === gender))

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <a href={`/dashboard/agentes/${params.id}`} className="p-2 hover:bg-gray-100 rounded-lg"><ArrowLeft className="w-5 h-5" /></a>
        <h1 className="text-xl font-bold">Configurar Voz do Agente</h1>
      </div>

      <div className="flex gap-3">
        <select value={language} onChange={e => setLanguage(e.target.value)} className="px-3 py-2 border rounded-lg text-sm">
          <option value="all">Todos idiomas</option><option value="pt-PT">Português (PT)</option><option value="pt-BR">Português (BR)</option><option value="en">Inglês</option>
        </select>
        <select value={gender} onChange={e => setGender(e.target.value)} className="px-3 py-2 border rounded-lg text-sm">
          <option value="all">Todos géneros</option><option value="male">Masculino</option><option value="female">Feminino</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(voice => (
          <div key={voice.id} onClick={() => setSelectedVoice(voice.id)} className={`bg-white rounded-xl border-2 p-4 cursor-pointer transition-all ${selectedVoice === voice.id ? 'border-blue-500 ring-2 ring-blue-100' : 'border-gray-200 hover:border-gray-300'}`}>
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="font-semibold">{voice.name}</p>
                <p className="text-xs text-gray-500">{voice.language} · {voice.gender === 'male' ? '♂ Masculino' : '♀ Feminino'}</p>
              </div>
              {selectedVoice === voice.id && <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center"><Check className="w-4 h-4 text-white" /></div>}
            </div>
            <button onClick={e => { e.stopPropagation(); setPlaying(playing === voice.id ? null : voice.id) }} className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 mt-2">
              <Play className="w-4 h-4" /> {playing === voice.id ? 'A reproduzir...' : 'Ouvir preview'}
            </button>
          </div>
        ))}
      </div>

      <div className="flex gap-3">
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">Guardar Voz</button>
      </div>
    </div>
  )
}
