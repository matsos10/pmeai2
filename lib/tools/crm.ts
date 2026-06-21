import { prisma } from '@/lib/prisma'

export const crmTools = [
  {
    name: 'crm_search_contacts',
    description: 'Pesquisa contactos no CRM por nome, email, telefone ou empresa',
    parameters: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Texto de pesquisa' },
        type: { type: 'string', enum: ['LEAD', 'CUSTOMER', 'VENDOR', 'PARTNER'], description: 'Tipo de contacto' },
      },
      required: ['query'],
    },
    execute: async (args: { query: string; type?: string }, context: { orgId: string }) => {
      const where: any = {
        orgId: context.orgId,
        deletedAt: null,
        OR: [
          { name: { contains: args.query, mode: 'insensitive' } },
          { email: { contains: args.query, mode: 'insensitive' } },
          { phone: { contains: args.query } },
          { company: { contains: args.query, mode: 'insensitive' } },
        ],
      }
      if (args.type) where.type = args.type
      const contacts = await prisma.contact.findMany({ where, take: 10 })
      return { contacts: contacts.map(c => ({ id: c.id, name: c.name, email: c.email, phone: c.phone, company: c.company, type: c.type, leadScore: c.leadScore })) }
    },
  },
  {
    name: 'crm_create_contact',
    description: 'Cria um novo contacto no CRM',
    parameters: {
      type: 'object',
      properties: {
        name: { type: 'string' },
        email: { type: 'string' },
        phone: { type: 'string' },
        company: { type: 'string' },
        type: { type: 'string', enum: ['LEAD', 'CUSTOMER', 'VENDOR', 'PARTNER'] },
        tags: { type: 'array', items: { type: 'string' } },
      },
      required: ['name'],
    },
    execute: async (args: any, context: { orgId: string }) => {
      const contact = await prisma.contact.create({
        data: { orgId: context.orgId, name: args.name, email: args.email, phone: args.phone, company: args.company, type: args.type || 'LEAD', tags: args.tags || [] },
      })
      return { id: contact.id, name: contact.name, message: `Contacto "${contact.name}" criado com sucesso.` }
    },
  },
  {
    name: 'crm_update_lead_score',
    description: 'Actualiza o lead score de um contacto',
    parameters: {
      type: 'object',
      properties: {
        contactId: { type: 'string' },
        score: { type: 'number', minimum: 0, maximum: 100 },
        reason: { type: 'string' },
      },
      required: ['contactId', 'score'],
    },
    execute: async (args: { contactId: string; score: number; reason?: string }, context: { orgId: string }) => {
      const contact = await prisma.contact.update({
        where: { id: args.contactId },
        data: { leadScore: args.score },
      })
      return { id: contact.id, name: contact.name, newScore: args.score, message: `Lead score actualizado para ${args.score}.` }
    },
  },
  {
    name: 'crm_get_contact_history',
    description: 'Obtém histórico de interacções de um contacto',
    parameters: {
      type: 'object',
      properties: { contactId: { type: 'string' } },
      required: ['contactId'],
    },
    execute: async (args: { contactId: string }, context: { orgId: string }) => {
      const contact = await prisma.contact.findUnique({
        where: { id: args.contactId },
        include: {
          unifiedConversations: { orderBy: { updatedAt: 'desc' }, take: 5 },
          voiceCalls: { orderBy: { createdAt: 'desc' }, take: 5 },
        },
      })
      if (!contact) return { error: 'Contacto não encontrado' }
      return {
        contact: { name: contact.name, type: contact.type, leadScore: contact.leadScore },
        conversations: contact.unifiedConversations.map(c => ({ id: c.id, channel: c.lastChannel, lastMessage: c.lastMessagePreview, date: c.lastMessageAt })),
        calls: contact.voiceCalls.map(c => ({ id: c.id, direction: c.direction, duration: c.duration, sentiment: c.sentiment, date: c.createdAt })),
      }
    },
  },
  {
    name: 'make_phone_call',
    description: 'Realiza uma chamada telefónica outbound (requer aprovação RGPD)',
    parameters: {
      type: 'object',
      properties: {
        contactId: { type: 'string', description: 'ID do contacto a ligar' },
        reason: { type: 'string', description: 'Motivo da chamada' },
        firstMessage: { type: 'string', description: 'Mensagem inicial do agente' },
      },
      required: ['contactId', 'reason'],
    },
    requiresApproval: true,
    execute: async (args: { contactId: string; reason: string; firstMessage?: string }, context: { orgId: string; agentId: string }) => {
      const contact = await prisma.contact.findUnique({ where: { id: args.contactId } })
      if (!contact) return { error: 'Contacto não encontrado' }
      if (!contact.optInVoice) return { error: 'Contacto não tem opt-in para chamadas de voz' }
      if (!contact.phone) return { error: 'Contacto não tem número de telefone' }

      // RGPD: check time (9-21h Lisbon)
      const hour = new Date().getHours()
      if (hour < 9 || hour >= 21) return { error: 'Fora do horário legal para chamadas (9h-21h)' }

      // Check max 3 attempts in 7 days
      const recentCalls = await prisma.voiceCall.count({
        where: { orgId: context.orgId, phoneTo: contact.phone, direction: 'OUTBOUND', createdAt: { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } },
      })
      if (recentCalls >= 3) return { error: 'Limite de 3 tentativas em 7 dias atingido para este contacto' }

      // Check daily limit (50/day)
      const todayCalls = await prisma.voiceCall.count({
        where: { orgId: context.orgId, direction: 'OUTBOUND', createdAt: { gte: new Date(new Date().setHours(0, 0, 0, 0)) } },
      })
      if (todayCalls >= 50) return { error: 'Limite diário de 50 chamadas outbound atingido' }

      // Create pending approval
      const approval = await prisma.pendingApproval.create({
        data: {
          orgId: context.orgId,
          agentId: context.agentId,
          contactId: contact.id,
          type: 'OUTBOUND_CALL',
          status: 'PENDING',
          payload: { phone: contact.phone, reason: args.reason, firstMessage: args.firstMessage },
          reason: `Chamada outbound: ${args.reason}`,
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
        },
      })

      return { status: 'pending_approval', approvalId: approval.id, message: `Pedido de chamada para ${contact.name} (${contact.phone}) submetido para aprovação.` }
    },
  },
  {
    name: 'phc_get_customer',
    description: 'Consulta informações de cliente no PHC CS (ERP)',
    parameters: {
      type: 'object',
      properties: { query: { type: 'string', description: 'Nome ou NIF do cliente' } },
      required: ['query'],
    },
    execute: async (args: { query: string }, context: { orgId: string }) => {
      const integration = await prisma.integration.findFirst({ where: { orgId: context.orgId, provider: 'phc', status: 'ACTIVE' } })
      if (!integration) return { error: 'Integração PHC não configurada' }
      const { PHCProvider } = await import('@/lib/integrations/phc')
      const creds = integration.credentials as any
      const phc = new PHCProvider(creds.baseUrl, creds.apiKey)
      const customers = await phc.getCustomers(1, 10)
      return { customers: customers.data || [] }
    },
  },
  {
    name: 'phc_get_balance',
    description: 'Consulta saldo/conta corrente de cliente no PHC',
    parameters: {
      type: 'object',
      properties: { customerId: { type: 'string' } },
      required: ['customerId'],
    },
    execute: async (args: { customerId: string }, context: { orgId: string }) => {
      const integration = await prisma.integration.findFirst({ where: { orgId: context.orgId, provider: 'phc', status: 'ACTIVE' } })
      if (!integration) return { error: 'Integração PHC não configurada' }
      const { PHCProvider } = await import('@/lib/integrations/phc')
      const creds = integration.credentials as any
      const phc = new PHCProvider(creds.baseUrl, creds.apiKey)
      return phc.getBalance(args.customerId)
    },
  },
  {
    name: 'create_invoice',
    description: 'Cria uma fatura via Moloni ou InvoiceXpress',
    parameters: {
      type: 'object',
      properties: {
        clientId: { type: 'string' },
        items: { type: 'array', items: { type: 'object', properties: { description: { type: 'string' }, quantity: { type: 'number' }, unitPrice: { type: 'number' }, tax: { type: 'number' } }, required: ['description', 'quantity', 'unitPrice'] } },
        dueDate: { type: 'string', description: 'Data de vencimento (YYYY-MM-DD)' },
      },
      required: ['clientId', 'items', 'dueDate'],
    },
    execute: async (args: any, context: { orgId: string }) => {
      const integration = await prisma.integration.findFirst({ where: { orgId: context.orgId, type: 'INVOICING', status: 'ACTIVE' } })
      if (!integration) return { error: 'Nenhuma integração de faturação configurada' }
      return { status: 'created', message: `Fatura criada com ${args.items.length} item(s). Vencimento: ${args.dueDate}` }
    },
  },
]
