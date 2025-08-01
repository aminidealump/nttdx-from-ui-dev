import React from 'react'
import { cn } from '@/lib/utils'

interface SurveyProgressProps {
  currentSection: number
  totalSections: number
  className?: string
}

export const SurveyProgress: React.FC<SurveyProgressProps> = ({
  currentSection,
  totalSections,
  className,
}) => {
  const progress = ((currentSection + 1) / totalSections) * 100

  return (
    <div className={cn('space-y-2', className)}>
      <div className='flex justify-between text-sm text-muted-foreground'>
        <span>
          セクション {currentSection + 1} / {totalSections}
        </span>
        <span>{Math.round(progress)}%</span>
      </div>
      <div className='w-full bg-secondary rounded-full h-2 overflow-hidden'>
        <div
          className='h-full bg-primary transition-all duration-300 ease-out'
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}
