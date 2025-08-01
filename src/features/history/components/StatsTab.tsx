import { OverallStatsCard } from './OverallStatsCard'
import { WeeklyStatsCard } from './WeeklyStatsCard'
import type { MeditationCategory } from '@/types/meditation'

interface Stats {
  totalSessions: number
  totalDuration: number
  longestStreak: number
  currentStreak: number
  favoriteCategory: MeditationCategory | null
}

interface StatsTabProps {
  stats: Stats
  weeklyStats: {
    weekStart: Date
    weekEnd: Date
    activeDays: number
    totalDuration: number
    totalSessions: number
    dailyStats: { totalDuration: number }[]
  }
}

export function StatsTab({ stats, weeklyStats }: StatsTabProps) {
  return (
    <div className='px-4 pb-4'>
      <OverallStatsCard stats={stats} />
      <WeeklyStatsCard weeklyStats={weeklyStats} />
    </div>
  )
}
