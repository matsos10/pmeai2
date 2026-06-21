export interface VoiceProvider {
  createAssistant(config: AssistantConfig): Promise<string>
  makeCall(params: OutboundCallParams): Promise<CallResult>
  endCall(callId: string): Promise<void>
  getCallStatus(callId: string): Promise<CallStatus>
}

export interface TTSProvider {
  synthesize(text: string, voiceId: string): Promise<Buffer>
  listVoices(): Promise<Voice[]>
  cloneVoice(name: string, audioUrl: string): Promise<string>
}

export interface AssistantConfig {
  name: string
  systemPrompt: string
  model?: string
  voiceId: string
  firstMessage?: string
  tools?: ToolConfig[]
}

export interface OutboundCallParams {
  assistantId?: string
  assistantConfig?: AssistantConfig
  phoneNumber: string
  fromNumber: string
  metadata?: Record<string, any>
}

export interface CallResult {
  callId: string
  status: string
}

export interface CallStatus {
  id: string
  status: 'ringing' | 'in-progress' | 'completed' | 'failed' | 'no-answer'
  duration?: number
  endedReason?: string
}

export interface Voice {
  id: string
  name: string
  language: string
  gender: 'male' | 'female'
  preview_url?: string
  provider: string
}

export interface ToolConfig {
  name: string
  description: string
  parameters: Record<string, any>
}
