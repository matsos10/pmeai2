'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  MessageSquare,
  Phone,
  Users,
  Bot,
  Megaphone,
  Plug,
  Shield,
  Inbox,
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Inbox', href: '/dashboard/inbox', icon: Inbox, badge: 'Novo' },
  { name: 'Chamadas', href: '/dashboard/chamadas', icon: Phone, badge: 'Novo' },
  { name: 'Contactos', href: '/dashboard/contactos', icon: Users },
  { name: 'Agentes', href: '/dashboard/agentes', icon: Bot },
  { name: 'Campanhas', href: '/dashboard/campanhas', icon: Megaphone, badge: 'Novo' },
  { name: 'Integrações', href: '/dashboard/integracoes', icon: Plug },
  { name: 'Aprovações', href: '/dashboard/aprovacoes', icon: Shield },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  return (
    <div className="flex h-screen">
      <aside className="hidden w-64 border-r border-gray-200 bg-white md:flex md:flex-col">
        <div className="flex h-16 items-center border-b border-gray-200 px-6">
          <h1 className="text-xl font-bold text-blue-700">PME AI</h1>
        </div>
        <nav className="flex-1 mt-4 px-3 space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href))
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="flex-1">{item.name}</span>
                {item.badge && (
                  <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 rounded text-[10px] font-semibold">
                    {item.badge}
                  </span>
                )}
              </Link>
            )
          })}
        </nav>
        <div className="p-4 border-t">
          <p className="text-xs text-gray-400 text-center">PME AI v2.0</p>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto bg-gray-50">
        {children}
      </main>
    </div>
  )
}
