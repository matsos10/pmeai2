import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'

export async function POST(req: NextRequest, { params }: { params: { orgId: string } }) {
  const { orgId } = params
  const body = await req.text()

  // HMAC validation
  const secret = process.env.VAPI_WEBHOOK_SECRET
  if (secret) {
    const signature = req.headers.get('x-vapi-signature')
    const expected = crypto.createHmac('sha256', secret).update(body).digest('hex')
    if (signature !== expected) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
    }
  }

  const event = JSON.parse(body)
  const { message } = event

  try {
    switch (message.type) {
      case 'assistant-request':
        return handleAssistantRequest(orgId, message)
      case 'function-call':
        return handleFunctionCall(orgId, message)
      case 'status-update':
        return handleStatusUpdate(orgId, message)
      case 'end-of-call-report':
        return handleEndOfCall(orgId, message)
      default:
        return NextResponse.json({ ok: true })
    }
  } catch (error) {
    console.error('Voice webhook error:', error)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}

async function handleAssistantRequest(orgId: string, message: any) {
  // Return assistant config dynamically based on org
  return NextResponse.json({
    assistant: {
      model: { provider: 'openai', model: 'gpt-4o-mini' },
      voice: { provider: '11labs', voiceId: 'EXAVITQu4vr4xnSDxMaL' },
      firstMessage: 'Olá! Em que posso ajudar?',
    },
  })
}

async function handleFunctionCall(orgId: string, message: any) {
  const { functionCall } = message
  // Execute tool calls during the voice conversation
  return NextResponse.json({ result: `Tool ${functionCall.name} executed` })
}

async function handleStatusUpdate(orgId: string, message: any) {
  const { call, status } = message
  console.log(`Call ${call.id} status: ${status}`)
  return NextResponse.json({ ok: true })
}

async function handleEndOfCall(orgId: string, message: any) {
  const { call, transcript, recordingUrl, summary } = message
  console.log(`Call ${call.id} ended. Duration: ${call.duration}s`)
  // Store call data in database (VoiceCall model)
  return NextResponse.json({ ok: true })
}
