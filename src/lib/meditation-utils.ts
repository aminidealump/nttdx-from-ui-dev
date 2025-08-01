import {
  MeditationCategory,
  MeditationHistory,
  MeditationLevel,
  MeditationStats,
  DailyStats,
  WeeklyStats,
  MonthlyStats,
} from '@/types/meditation'

export const MEDITATION_CATEGORIES: Record<
  MeditationCategory,
  { label: string; icon: string }
> = {
  mindfulness: { label: 'マインドフルネス', icon: '🧘' },
  breathing: { label: '呼吸法', icon: '🌬️' },
  'body-scan': { label: 'ボディスキャン', icon: '👤' },
  visualization: { label: 'ビジュアライゼーション', icon: '🌈' },
  'loving-kindness': { label: '慈悲の瞑想', icon: '💗' },
  sleep: { label: '睡眠瞑想', icon: '😴' },
}

export const MEDITATION_LEVELS: Record<
  MeditationLevel,
  { label: string; description: string }
> = {
  beginner: { label: '初級', description: '瞑想を始めたばかりの方向け' },
  intermediate: {
    label: '中級',
    description: '基本的な瞑想に慣れてきた方向け',
  },
  advanced: { label: '上級', description: '深い瞑想体験を求める方向け' },
}

export function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  if (minutes === 0) {
    return `${remainingSeconds}秒`
  }
  return remainingSeconds === 0
    ? `${minutes}分`
    : `${minutes}分${remainingSeconds}秒`
}

export function formatShortDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60)
  return `${minutes}分`
}

export function calculateStreak(history: MeditationHistory[]): number {
  if (history.length === 0) return 0

  const sortedHistory = [...history].sort(
    (a, b) => b.startedAt.getTime() - a.startedAt.getTime()
  )
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  let streak = 0
  const currentDate = new Date(today)

  for (const session of sortedHistory) {
    const sessionDate = new Date(session.startedAt)
    sessionDate.setHours(0, 0, 0, 0)

    if (sessionDate.getTime() === currentDate.getTime()) {
      streak++
      currentDate.setDate(currentDate.getDate() - 1)
    } else if (sessionDate.getTime() < currentDate.getTime()) {
      break
    }
  }

  return streak
}

export function calculateStats(history: MeditationHistory[]): MeditationStats {
  const completedSessions = history.filter(h => h.isCompleted)
  const totalDuration = completedSessions.reduce(
    (sum, h) => sum + h.duration,
    0
  )

  const categoryCounts = completedSessions.reduce(
    (acc, h) => {
      if (h.content?.category) {
        acc[h.content.category] = (acc[h.content.category] || 0) + 1
      }
      return acc
    },
    {} as Record<MeditationCategory, number>
  )

  const favoriteCategory = Object.entries(categoryCounts).sort(
    ([, a], [, b]) => b - a
  )[0]?.[0] as MeditationCategory | undefined

  return {
    totalSessions: completedSessions.length,
    totalDuration,
    currentStreak: calculateStreak(completedSessions),
    longestStreak: calculateLongestStreak(completedSessions),
    lastSessionDate: completedSessions[0]?.startedAt,
    favoriteCategory: favoriteCategory || null,
    averageSessionDuration:
      completedSessions.length > 0
        ? totalDuration / completedSessions.length
        : 0,
    completionRate:
      history.length > 0
        ? (completedSessions.length / history.length) * 100
        : 0,
  }
}

function calculateLongestStreak(history: MeditationHistory[]): number {
  if (history.length === 0) return 0

  const sortedHistory = [...history].sort(
    (a, b) => a.startedAt.getTime() - b.startedAt.getTime()
  )
  let longestStreak = 0
  let currentStreak = 0
  let lastDate: Date | null = null

  for (const session of sortedHistory) {
    const sessionDate = new Date(session.startedAt)
    sessionDate.setHours(0, 0, 0, 0)

    if (!lastDate) {
      currentStreak = 1
    } else {
      const dayDiff =
        (sessionDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24)
      if (dayDiff === 1) {
        currentStreak++
      } else if (dayDiff > 1) {
        currentStreak = 1
      }
    }

    longestStreak = Math.max(longestStreak, currentStreak)
    lastDate = sessionDate
  }

  return longestStreak
}

export function getWeeklyStats(
  history: MeditationHistory[],
  weekOffset = 0
): WeeklyStats {
  const today = new Date()
  const weekStart = new Date(today)
  weekStart.setDate(today.getDate() - today.getDay() - weekOffset * 7)
  weekStart.setHours(0, 0, 0, 0)

  const weekEnd = new Date(weekStart)
  weekEnd.setDate(weekStart.getDate() + 6)
  weekEnd.setHours(23, 59, 59, 999)

  const weekHistory = history.filter(
    h => h.startedAt >= weekStart && h.startedAt <= weekEnd && h.isCompleted
  )

  const dailyStats: DailyStats[] = []
  for (let i = 0; i < 7; i++) {
    const date = new Date(weekStart)
    date.setDate(weekStart.getDate() + i)

    const dayHistory = weekHistory.filter(h => {
      const sessionDate = new Date(h.startedAt)
      return sessionDate.toDateString() === date.toDateString()
    })

    dailyStats.push({
      date: new Date(date),
      sessionsCount: dayHistory.length,
      totalDuration: dayHistory.reduce((sum, h) => sum + h.duration, 0),
      completed: dayHistory.length > 0,
    })
  }

  return {
    weekStart,
    weekEnd,
    dailyStats,
    totalSessions: weekHistory.length,
    totalDuration: weekHistory.reduce((sum, h) => sum + h.duration, 0),
    activeDays: dailyStats.filter(d => d.completed).length,
  }
}

export function getMonthlyStats(
  history: MeditationHistory[],
  month: number,
  year: number
): MonthlyStats {
  const monthStart = new Date(year, month - 1, 1)
  const monthEnd = new Date(year, month, 0, 23, 59, 59, 999)

  const monthHistory = history.filter(
    h => h.startedAt >= monthStart && h.startedAt <= monthEnd && h.isCompleted
  )

  const daysInMonth = monthEnd.getDate()
  const dailyStats: DailyStats[] = []

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month - 1, day)
    const dayHistory = monthHistory.filter(h => {
      const sessionDate = new Date(h.startedAt)
      return sessionDate.toDateString() === date.toDateString()
    })

    dailyStats.push({
      date: new Date(date),
      sessionsCount: dayHistory.length,
      totalDuration: dayHistory.reduce((sum, h) => sum + h.duration, 0),
      completed: dayHistory.length > 0,
    })
  }

  const activeDays = dailyStats.filter(d => d.completed).length

  return {
    month,
    year,
    totalSessions: monthHistory.length,
    totalDuration: monthHistory.reduce((sum, h) => sum + h.duration, 0),
    activeDays,
    completionRate: (activeDays / daysInMonth) * 100,
    dailyStats,
  }
}
