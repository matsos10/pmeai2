import cron from 'node-cron'

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000'
const CRON_SECRET = process.env.CRON_SECRET || ''

async function triggerEndpoint(path: string) {
  try {
    const response = await fetch(`${BASE_URL}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${CRON_SECRET}`,
      },
    })
    const data = await response.json()
    console.log(`[${new Date().toISOString()}] ${path} → ${response.status}`, data)
  } catch (error) {
    console.error(`[${new Date().toISOString()}] ${path} → ERROR`, error)
  }
}

// Voice post-processing — every 5 minutes
cron.schedule('*/5 * * * *', () => triggerEndpoint('/api/cron/voice/post-process'))

// Goal engine — every 15 minutes
cron.schedule('*/15 * * * *', () => triggerEndpoint('/api/cron/autonomy/goals'))

// Campaign engine — every 5 minutes
cron.schedule('*/5 * * * *', () => triggerEndpoint('/api/cron/autonomy/campaigns'))

// Integration sync — every 30 minutes
cron.schedule('*/30 * * * *', () => triggerEndpoint('/api/cron/integrations/sync'))

console.log('🕐 Cron worker started with jobs:')
console.log('  - Voice post-process: */5 * * * *')
console.log('  - Autonomy goals: */15 * * * *')
console.log('  - Autonomy campaigns: */5 * * * *')
console.log('  - Integration sync: */30 * * * *')
