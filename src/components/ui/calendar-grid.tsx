'use client'

import { useMemo } from 'react'
import { cn } from '@/lib/utils'

interface CalendarGridProps {
  month: number
  year: number
  markedDates?: Set<string> // Format: YYYY-MM-DD
  onDateClick?: (date: Date) => void
  selectedDate?: Date
}

export function CalendarGrid({
  month,
  year,
  markedDates = new Set(),
  onDateClick,
  selectedDate,
}: CalendarGridProps) {
  const { days } = useMemo(() => {
    const firstDay = new Date(year, month - 1, 1)
    const lastDay = new Date(year, month, 0)
    const startOffset = firstDay.getDay()
    const daysInMonth = lastDay.getDate()

    const days: (number | null)[] = []

    // 前月の空白
    for (let i = 0; i < startOffset; i++) {
      days.push(null)
    }

    // 当月の日付
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i)
    }

    return { days, startOffset }
  }, [month, year])

  const weekDays = ['日', '月', '火', '水', '木', '金', '土']

  const isToday = (day: number) => {
    const today = new Date()
    return (
      today.getFullYear() === year &&
      today.getMonth() === month - 1 &&
      today.getDate() === day
    )
  }

  const isMarked = (day: number) => {
    const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return markedDates.has(dateStr)
  }

  const isSelected = (day: number) => {
    if (!selectedDate) return false
    return (
      selectedDate.getFullYear() === year &&
      selectedDate.getMonth() === month - 1 &&
      selectedDate.getDate() === day
    )
  }

  return (
    <div className='w-full'>
      <div className='grid grid-cols-7 mb-2'>
        {weekDays.map((day, index) => (
          <div
            key={day}
            className={cn(
              'text-center text-xs font-medium py-2',
              index === 0 ? 'text-red-500' : '',
              index === 6 ? 'text-blue-500' : ''
            )}
          >
            {day}
          </div>
        ))}
      </div>
      <div className='grid grid-cols-7 gap-1'>
        {days.map((day, index) => (
          <button
            key={index}
            className={cn(
              'aspect-square flex items-center justify-center text-sm rounded-full relative',
              day === null ? 'invisible' : '',
              isToday(day!) ? 'font-bold' : '',
              isSelected(day!) ? 'bg-primary text-primary-foreground' : '',
              isMarked(day!) && !isSelected(day!) ? 'bg-secondary/20' : '',
              onDateClick && day ? 'hover:bg-muted cursor-pointer' : ''
            )}
            onClick={() =>
              day && onDateClick && onDateClick(new Date(year, month - 1, day))
            }
            disabled={!day || !onDateClick}
          >
            {day}
            {day && isMarked(day) && (
              <div className='absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-secondary rounded-full' />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
