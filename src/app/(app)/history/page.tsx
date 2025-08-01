'use client'

import { useState } from 'react'
import { MobileHeader } from '@/components/layout/mobile-header'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ChevronLeft, Calendar } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useMeditation } from '@/contexts/meditation-context'
import {
  useHistoryStats,
  useFilteredHistory,
} from '@/features/history/hooks/useHistoryStats'
import { CalendarSheet } from '@/features/history/components/CalendarSheet'
import { HistoryListTab } from '@/features/history/components/HistoryListTab'
import { StatsTab } from '@/features/history/components/StatsTab'

export default function HistoryPage() {
  const router = useRouter()
  const { history } = useMeditation()
  const [showCalendar, setShowCalendar] = useState(false)
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [viewMode, setViewMode] = useState<'list' | 'stats'>('list')

  const today = new Date()
  const currentMonth = today.getMonth() + 1
  const currentYear = today.getFullYear()

  const { stats, monthlyStats, weeklyStats, markedDates } = useHistoryStats(
    history,
    currentMonth,
    currentYear
  )
  const filteredHistory = useFilteredHistory(history, selectedDate)

  return (
    <div className='flex flex-col min-h-screen'>
      <MobileHeader
        title='実施履歴'
        leftAction={{
          icon: <ChevronLeft className='h-5 w-5' />,
          onPress: () => router.back(),
          label: '戻る',
        }}
        rightActions={[
          {
            icon: <Calendar className='h-5 w-5' />,
            onPress: () => setShowCalendar(true),
            label: 'カレンダー',
          },
        ]}
      />

      <main className='flex-1 overflow-y-auto pb-12'>
        <Tabs
          value={viewMode}
          onValueChange={v => setViewMode(v as 'list' | 'stats')}
          className='w-full'
        >
          <TabsList className='w-full sticky top-0 z-10'>
            <TabsTrigger value='list' className='flex-1'>
              履歴
            </TabsTrigger>
            <TabsTrigger value='stats' className='flex-1'>
              統計
            </TabsTrigger>
          </TabsList>

          <TabsContent value='list'>
            <HistoryListTab
              currentMonth={currentMonth}
              currentYear={currentYear}
              monthlyStats={monthlyStats}
              currentStreak={stats.currentStreak}
              selectedDate={selectedDate}
              onClearSelectedDate={() => setSelectedDate(null)}
              filteredHistory={filteredHistory}
            />
          </TabsContent>

          <TabsContent value='stats'>
            <StatsTab stats={stats} weeklyStats={weeklyStats} />
          </TabsContent>
        </Tabs>
      </main>

      <CalendarSheet
        open={showCalendar}
        onOpenChange={setShowCalendar}
        month={currentMonth}
        year={currentYear}
        markedDates={markedDates}
        selectedDate={selectedDate || undefined}
        onDateClick={date => {
          setSelectedDate(date)
          setViewMode('list')
        }}
      />
    </div>
  )
}
