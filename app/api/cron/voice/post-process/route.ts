// TODO: auth middleware (verify cron secret)
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST() {
  const calls = await prisma.voiceCall.findMany({
    where: { status: 'COMPLETED', sentiment: null, transcript: { not: null } },
    take: 10,
    orderBy: { createdAt: 'desc' },
  })

  let processed = 0
  for (const call of calls) {
    try {
      // In production: call LLM to analyze transcript
      const transcript = call.transcript as any[]
      if (!transcript?.length) continue

      await prisma.voiceCall.update({
        where: { id: call.id },
        data: {
          sentiment: 'NEUTRAL',
          topics: ['geral'],
          summary: `Chamada de ${call.duration || 0}s processada`,
        },
      })
      processed++
    } catch (error) {
      console.error(`Post-process call ${call.id} error:`, error)
    }
  }

  return NextResponse.json({ processed })
}
