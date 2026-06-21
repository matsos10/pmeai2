import { VoiceProvider, AssistantConfig, OutboundCallParams, CallResult, CallStatus } from './types'

export class VapiProvider implements VoiceProvider {
  private apiKey: string
  private baseUrl = 'https://api.vapi.ai'

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  private async request(path: string, options: RequestInit = {}) {
    const response = await fetch(`${this.baseUrl}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
        ...options.headers,
      },
    })
    if (!response.ok) {
      const error = await response.text()
      throw new Error(`Vapi API error ${response.status}: ${error}`)
    }
    return response.json()
  }

  async createAssistant(config: AssistantConfig): Promise<string> {
    const body = {
      name: config.name,
      model: {
        provider: 'openai',
        model: config.model || 'gpt-4o-mini',
        messages: [{ role: 'system', content: config.systemPrompt }],
        tools: config.tools?.map(t => ({
          type: 'function',
          function: { name: t.name, description: t.description, parameters: t.parameters },
        })),
      },
      voice: {
        provider: '11labs',
        voiceId: config.voiceId,
        model: 'eleven_multilingual_v2',
      },
      firstMessage: config.firstMessage || 'Olá, como posso ajudar?',
      endCallMessage: 'Obrigado pela chamada. Até breve!',
    }
    const result = await this.request('/assistant', { method: 'POST', body: JSON.stringify(body) })
    return result.id
  }

  async makeCall(params: OutboundCallParams): Promise<CallResult> {
    const body: any = {
      phoneNumberId: params.fromNumber,
      customer: { number: params.phoneNumber },
      metadata: params.metadata,
    }
    if (params.assistantId) {
      body.assistantId = params.assistantId
    } else if (params.assistantConfig) {
      body.assistant = {
        model: {
          provider: 'openai',
          model: params.assistantConfig.model || 'gpt-4o-mini',
          messages: [{ role: 'system', content: params.assistantConfig.systemPrompt }],
        },
        voice: {
          provider: '11labs',
          voiceId: params.assistantConfig.voiceId,
        },
        firstMessage: params.assistantConfig.firstMessage || 'Olá, como posso ajudar?',
      }
    }
    const result = await this.request('/call/phone', { method: 'POST', body: JSON.stringify(body) })
    return { callId: result.id, status: result.status }
  }

  async endCall(callId: string): Promise<void> {
    await this.request(`/call/${callId}/end`, { method: 'POST' })
  }

  async getCallStatus(callId: string): Promise<CallStatus> {
    const result = await this.request(`/call/${callId}`)
    return {
      id: result.id,
      status: result.status,
      duration: result.duration,
      endedReason: result.endedReason,
    }
  }
}
