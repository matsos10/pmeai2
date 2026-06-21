// TODO: auth middleware (verify cron secret)
import { NextResponse } from 'next/server'
import { syncAllActive } from '@/lib/integrations/sync'

export async function POST() {
  await syncAllActive()
  return NextResponse.json({ ok: true })
}
