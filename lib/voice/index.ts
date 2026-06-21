import { VapiProvider } from './vapi'
import { ElevenLabsProvider } from './elevenlabs'
import { VoiceProvider, TTSProvider } from './types'

export function getVoiceProvider(): VoiceProvider {
  const apiKey = process.env.VAPI_API_KEY
  if (!apiKey) throw new Error('VAPI_API_KEY not configured')
  return new VapiProvider(apiKey)
}

export function getTTSProvider(): TTSProvider {
  const apiKey = process.env.ELEVENLABS_API_KEY
  if (!apiKey) throw new Error('ELEVENLABS_API_KEY not configured')
  return new ElevenLabsProvider(apiKey)
}

export function isVoiceAvailable(): boolean {
  return !!(process.env.VAPI_API_KEY && process.env.ELEVENLABS_API_KEY)
}

export * from './types'
