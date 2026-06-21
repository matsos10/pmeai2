// TODO: auth middleware (verify cron secret)
import { NextResponse } from 'next/server'
import { processPendingCampaignSteps } from '@/lib/autonomy/campaign-engine'

export async function POST() {
  await processPendingCampaignSteps()
  return NextResponse.json({ ok: true })
}
