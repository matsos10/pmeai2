// TODO: auth middleware
import { NextRequest, NextResponse } from 'next/server'
import { getTTSProvider, isVoiceAvailable } from '@/lib/voice'

export async function POST(req: NextRequest) {
  if (!isVoiceAvailable()) {
    return NextResponse.json({ error: 'Voice not configured' }, { status: 503 })
  }
  const { text, voiceId } = await req.json()
  if (!text || !voiceId) return NextResponse.json({ error: 'Missing text or voiceId' }, { status: 400 })

  const tts = getTTSProvider()
  const audio = await tts.synthesize(text.slice(0, 500), voiceId)
  return new NextResponse(audio, { headers: { 'Content-Type': 'audio/mpeg' } })
}
