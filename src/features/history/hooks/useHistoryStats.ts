import { useMemo } from 'react'
import type { MeditationSession } from '@/types/meditation'
import {
  calculateStats,
  getWeeklyStats,
  getMonthlyStats,
} from '@/lib/meditation-utils'

export function useHistoryStats(
  history: MeditationSession[],
  currentMonth: number,
  currentYear: number
) {
  const stats = useMemo(() => calculateStats(history), [history])
  const monthlyStats = useMemo(
    () => getMonthlyStats(history, currentMonth, currentYear),
    [history, currentMonth, currentYear]
  )
  const weeklyStats = useMemo(() => getWeeklyStats(history), [history])

  const markedDates = useMemo(() => {
    const dates = new Set<string>()
    history.forEach(h => {
      if (h.isCompleted) {
        const date = new Date(h.startedAt)
        const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
        dates.add(dateStr)
      }
    })
    return dates
  }, [history])

  return {
    stats,
    monthlyStats,
    weeklyStats,
    markedDates,
  }
}

export function useFilteredHistory(
  history: MeditationSession[],
  selectedDate: Date | null
) {
  return useMemo(() => {
    if (!selectedDate) return history.slice(0, 10) // 最新10件

    return history.filter(h => {
      const sessionDate = new Date(h.startedAt)
      return sessionDate.toDateString() === selectedDate.toDateString()
    })
  }, [history, selectedDate])
}
