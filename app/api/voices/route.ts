// TODO: auth middleware
import { NextResponse } from 'next/server'
import { getTTSProvider, isVoiceAvailable } from '@/lib/voice'

export async function GET() {
  if (!isVoiceAvailable()) {
    return NextResponse.json({ voices: [], available: false })
  }
  const tts = getTTSProvider()
  const voices = await tts.listVoices()
  return NextResponse.json({ voices, available: true })
}
