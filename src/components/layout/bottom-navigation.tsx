'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Home, Heart, ClipboardList, Settings } from 'lucide-react'

interface BottomTabItem {
  id: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  href: string
  badge?: number
}

const bottomTabs: BottomTabItem[] = [
  {
    id: 'home',
    label: 'ホーム',
    icon: Home,
    href: '/home',
  },
  {
    id: 'library',
    label: 'ライブラリ',
    icon: Heart,
    href: '/library',
  },
  {
    id: 'survey',
    label: 'アンケート',
    icon: ClipboardList,
    href: '/survey',
  },
  {
    id: 'settings',
    label: '設定',
    icon: Settings,
    href: '/settings',
  },
]

export function BottomNavigation() {
  const pathname = usePathname()

  return (
    <nav className='fixed bottom-0 left-0 right-0 lg:absolute bg-background border-t lg:border-t-0 lg:border-b lg:rounded-b-lg safe-area-bottom z-50'>
      <div className='flex items-center justify-around h-14'>
        {bottomTabs.map(tab => {
          const Icon = tab.icon
          const isActive = pathname === tab.href

          return (
            <Link
              key={tab.id}
              href={tab.href}
              className={cn(
                'flex flex-col items-center justify-center h-full flex-1 transition-colors tap-highlight-transparent relative',
                isActive
                  ? 'text-secondary'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <Icon className='h-5 w-5' />
              <span className='text-xs mt-1'>{tab.label}</span>
              {tab.badge && tab.badge > 0 && (
                <span className='absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center'>
                  {tab.badge}
                </span>
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
