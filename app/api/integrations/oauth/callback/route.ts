// TODO: auth middleware
import { NextRequest, NextResponse } from 'next/server'
import { exchangeHubSpotCode } from '@/lib/integrations/hubspot'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const code = searchParams.get('code')
  const state = searchParams.get('state')

  if (!code || !state) {
    return NextResponse.redirect(new URL('/dashboard/integracoes?error=missing_params', req.url))
  }

  try {
    const stateData = JSON.parse(Buffer.from(state, 'base64').toString())
    const { provider, orgId } = stateData
    const redirectUri = `${new URL(req.url).origin}/api/integrations/oauth/callback`

    let credentials: any
    switch (provider) {
      case 'hubspot':
        credentials = await exchangeHubSpotCode(code, process.env.HUBSPOT_CLIENT_ID!, process.env.HUBSPOT_CLIENT_SECRET!, redirectUri)
        break
      default:
        return NextResponse.redirect(new URL('/dashboard/integracoes?error=unknown_provider', req.url))
    }

    // Store integration — in production use prisma here
    return NextResponse.redirect(new URL('/dashboard/integracoes?success=true', req.url))
  } catch (error) {
    return NextResponse.redirect(new URL('/dashboard/integracoes?error=oauth_failed', req.url))
  }
}
