'use client'
import '@/lib/amplify-config'
import { MobileHeader } from '@/components/layout/mobile-header'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useAuthGuard } from '@/hooks/useAuthGuard'
import { useDateNavigation } from '@/features/home/hooks/useDateNavigation'
import { useWeekNavigation } from '@/features/home/hooks/useWeekNavigation'
import {
  WeeklyStatusCard,
  DailyMeditationChecklist,
  FitbitDataCard,
  SurveyListCard,
} from '@/features/home/components'
import { DailyCheckCard } from '@/features/home/components/DailyCheckCard'
import type { DailyStressCheckData } from '@/features/home/types/stress-check'

export default function HomePage() {
  const router = useRouter()
  const { isAuthenticated, isLoading, user } = useAuthGuard('/login', true)
  const [selectedMood, setSelectedMood] = useState<string | null>(null)
  const [completedSessions] = useState<string[]>(['morning']) // デモ用に朝の瞑想を完了済みに
  // TODO: 瞑想完了時に setCompletedSessions を使って状態を更新

  const [stressCheckData, setStressCheckData] = useState<DailyStressCheckData>({
    day: {
      stressCount: 0,
      breathingCount: 0,
      meditationCount: 0,
    },
    night: {
      stressCount: 0,
      breathingCount: 0,
      meditationCount: 0,
    },
  })

  const { selectedDate, navigateDate, formatDate, formatFullDate } =
    useDateNavigation()
  const { selectedWeek, navigateWeek, formatWeek } = useWeekNavigation()

  // Get user's display name
  const getUserDisplayName = () => {
    if (!user) return 'ユーザー'
    
    // Check if we have Fitbit user data
    const fitbitUserData = localStorage.getItem('fitbit_user_data')
    if (fitbitUserData) {
      try {
        const userData = JSON.parse(fitbitUserData)
        return userData.user.displayName || user.username || 'ユーザー'
      } catch (error) {
        console.error('Error parsing Fitbit user data:', error)
      }
    }
    
    return user.username || 'ユーザー'
  }

  //show loading spinner while auth is loading
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }
 // If not authenticated, the hook will redirect to login
 if (!isAuthenticated || !user) {
    return null
  }

  return (
    <div className='flex flex-col min-h-screen'>
      <MobileHeader
        title='こんにちは、田中さん'
        subtitle={formatFullDate(new Date())}
      />

      <main className='flex-1 overflow-y-auto px-4 pt-4 pb-20'>
        <SurveyListCard />

        <DailyCheckCard
          selectedMood={selectedMood}
          onMoodSelect={setSelectedMood}
          stressCheckData={stressCheckData}
          onStressCheckChange={setStressCheckData}
          selectedDate={selectedDate}
          formatDate={formatDate}
          navigateDate={navigateDate}
        />

        {/* 瞑想開始ボタン */}
        <Button
          size='lg'
          className='w-full h-16 mb-6 text-lg font-semibold bg-secondary hover:bg-secondary/90'
          onClick={() => router.push('/meditation')}
        >
          瞑想を始める
        </Button>

        <WeeklyStatusCard
          selectedWeek={selectedWeek}
          formatWeek={formatWeek}
          navigateWeek={navigateWeek}
        />

        <DailyMeditationChecklist
          completedSessions={completedSessions}
          formatDate={formatDate}
        />

        <FitbitDataCard formatDate={formatDate} />
      </main>
    </div>
  )
}
