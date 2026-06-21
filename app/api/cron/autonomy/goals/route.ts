// TODO: auth middleware (verify cron secret)
import { NextResponse } from 'next/server'
import { processActiveGoals } from '@/lib/autonomy/goal-engine'

export async function POST() {
  await processActiveGoals()
  return NextResponse.json({ ok: true })
}
