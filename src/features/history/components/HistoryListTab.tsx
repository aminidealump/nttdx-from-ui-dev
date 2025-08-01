import type { MeditationSession } from '@/types/meditation'
import { MonthlyStatsCard } from './MonthlyStatsCard'
import { SelectedDateFilter } from './SelectedDateFilter'
import { SessionHistoryCard } from './SessionHistoryCard'

interface HistoryListTabProps {
  currentMonth: number
  currentYear: number
  monthlyStats: {
    activeDays: number
    totalDuration: number
  }
  currentStreak: number
  selectedDate: Date | null
  onClearSelectedDate: () => void
  filteredHistory: MeditationSession[]
}

export function HistoryListTab({
  currentMonth,
  currentYear,
  monthlyStats,
  currentStreak,
  selectedDate,
  onClearSelectedDate,
  filteredHistory,
}: HistoryListTabProps) {
  return (
    <div className='px-4 pb-4'>
      <MonthlyStatsCard
        year={currentYear}
        month={currentMonth}
        activeDays={monthlyStats.activeDays}
        totalDuration={monthlyStats.totalDuration}
        currentStreak={currentStreak}
      />

      {selectedDate && (
        <SelectedDateFilter
          selectedDate={selectedDate}
          onClear={onClearSelectedDate}
        />
      )}

      <div className='space-y-4'>
        <h2 className='text-sm font-semibold text-muted-foreground'>
          {selectedDate ? '選択日の瞑想' : '最近の瞑想'}
        </h2>

        {filteredHistory.length > 0 ? (
          filteredHistory.map(session => (
            <SessionHistoryCard key={session.id} session={session} />
          ))
        ) : (
          <div className='text-center text-muted-foreground py-8'>
            瞑想履歴がありません
          </div>
        )}
      </div>
    </div>
  )
}
