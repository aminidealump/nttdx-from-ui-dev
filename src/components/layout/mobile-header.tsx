'use client'

import { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

interface MobileHeaderProps {
  title: string
  subtitle?: string
  leftAction?: {
    icon: ReactNode
    onPress: () => void
    label: string
  }
  rightActions?: Array<{
    icon: ReactNode
    onPress: () => void
    label: string
  }>
  className?: string
}

export function MobileHeader({
  title,
  subtitle,
  leftAction,
  rightActions,
  className,
}: MobileHeaderProps) {
  return (
    <header
      className={cn(
        'flex items-center justify-between min-h-14 px-4 py-2 bg-background border-b safe-area-top sticky top-0 z-50',
        className
      )}
    >
      <div className='flex items-center flex-1'>
        {leftAction && (
          <Button
            variant='ghost'
            size='sm'
            className='h-11 w-11 mr-2 p-0'
            onClick={leftAction.onPress}
            aria-label={leftAction.label}
          >
            {leftAction.icon}
          </Button>
        )}
        <div className='flex-1'>
          <h1 className='text-lg font-semibold truncate'>{title}</h1>
          {subtitle && (
            <p className='text-xs text-muted-foreground'>{subtitle}</p>
          )}
        </div>
      </div>

      {rightActions && rightActions.length > 0 && (
        <div className='flex items-center space-x-1'>
          {rightActions.map((action, index) => (
            <Button
              key={index}
              variant='ghost'
              size='sm'
              className='h-11 w-11 p-0'
              onClick={action.onPress}
              aria-label={action.label}
            >
              {action.icon}
            </Button>
          ))}
        </div>
      )}
    </header>
  )
}
