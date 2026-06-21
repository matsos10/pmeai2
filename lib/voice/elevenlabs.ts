import { TTSProvider, Voice } from './types'

const CURATED_VOICES: Voice[] = [
  // Portuguese (PT)
  { id: 'pNInz6obpgDQGcFmaJgB', name: 'António', language: 'pt-PT', gender: 'male', provider: 'elevenlabs' },
  { id: 'EXAVITQu4vr4xnSDxMaL', name: 'Maria', language: 'pt-PT', gender: 'female', provider: 'elevenlabs' },
  { id: '21m00Tcm4TlvDq8ikWAM', name: 'João', language: 'pt-PT', gender: 'male', provider: 'elevenlabs' },
  { id: 'AZnzlk1XvdvUeBnXmlld', name: 'Sofia', language: 'pt-PT', gender: 'female', provider: 'elevenlabs' },
  { id: 'IKne3meq5aSn9XLyUdCD', name: 'Miguel', language: 'pt-PT', gender: 'male', provider: 'elevenlabs' },
  { id: 'XB0fDUnXU5powFXDhCwa', name: 'Carolina', language: 'pt-PT', gender: 'female', provider: 'elevenlabs' },
  { id: 'pqHfZKP75CvOlQylNhV4', name: 'Francisco', language: 'pt-PT', gender: 'male', provider: 'elevenlabs' },
  { id: 'onwK4e9ZLuTAKqWW03F9', name: 'Beatriz', language: 'pt-PT', gender: 'female', provider: 'elevenlabs' },
  { id: 'N2lVS1w4EtoT3dr4eOWO', name: 'Tiago', language: 'pt-PT', gender: 'male', provider: 'elevenlabs' },
  { id: 'XrExE9yKIg1WjnnlVkGX', name: 'Inês', language: 'pt-PT', gender: 'female', provider: 'elevenlabs' },
  // Brazilian Portuguese
  { id: 'ThT5KcBeYPX3keUQqHPh', name: 'Lucas', language: 'pt-BR', gender: 'male', provider: 'elevenlabs' },
  { id: 'jsCqWAovK2LkecY7zXl4', name: 'Camila', language: 'pt-BR', gender: 'female', provider: 'elevenlabs' },
  { id: 'GBv7mTt0atIp3Br8iCZE', name: 'Rafael', language: 'pt-BR', gender: 'male', provider: 'elevenlabs' },
  { id: 'oWAxZDx7w5VEj9dCyTzz', name: 'Juliana', language: 'pt-BR', gender: 'female', provider: 'elevenlabs' },
  { id: 'g5CIjZEefAph4nQFvHAz', name: 'Matheus', language: 'pt-BR', gender: 'male', provider: 'elevenlabs' },
  // English
  { id: 'ErXwobaYiN019PkySvjV', name: 'James', language: 'en', gender: 'male', provider: 'elevenlabs' },
  { id: 'MF3mGyEYCl7XYWbV9V6O', name: 'Emily', language: 'en', gender: 'female', provider: 'elevenlabs' },
  { id: 'TxGEqnHWrfWFTfGW9XjX', name: 'David', language: 'en', gender: 'male', provider: 'elevenlabs' },
  { id: 'jBpfuIE2acCO8z3wKNLl', name: 'Sarah', language: 'en', gender: 'female', provider: 'elevenlabs' },
  { id: 'VR6AewLTigWG4xSOukaG', name: 'Daniel', language: 'en', gender: 'male', provider: 'elevenlabs' },
]

export class ElevenLabsProvider implements TTSProvider {
  private apiKey: string
  private baseUrl = 'https://api.elevenlabs.io/v1'

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  async synthesize(text: string, voiceId: string): Promise<Buffer> {
    const response = await fetch(`${this.baseUrl}/text-to-speech/${voiceId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'xi-api-key': this.apiKey,
      },
      body: JSON.stringify({
        text,
        model_id: 'eleven_multilingual_v2',
        voice_settings: { stability: 0.5, similarity_boost: 0.75 },
      }),
    })
    if (!response.ok) throw new Error(`ElevenLabs TTS failed: ${response.status}`)
    return Buffer.from(await response.arrayBuffer())
  }

  async listVoices(): Promise<Voice[]> {
    return CURATED_VOICES
  }

  async cloneVoice(name: string, audioUrl: string): Promise<string> {
    const audioResponse = await fetch(audioUrl)
    const audioBuffer = await audioResponse.arrayBuffer()
    const formData = new FormData()
    formData.append('name', name)
    formData.append('files', new Blob([audioBuffer]), 'sample.mp3')

    const response = await fetch(`${this.baseUrl}/voices/add`, {
      method: 'POST',
      headers: { 'xi-api-key': this.apiKey },
      body: formData,
    })
    if (!response.ok) throw new Error(`Voice clone failed: ${response.status}`)
    const data = await response.json()
    return data.voice_id
  }
}
