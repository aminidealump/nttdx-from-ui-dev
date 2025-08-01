import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Target, Clock, TrendingUp, Heart } from 'lucide-react'
import { MEDITATION_CATEGORIES } from '@/lib/meditation-utils'
import type { MeditationCategory } from '@/types/meditation'

interface Stats {
  totalSessions: number
  totalDuration: number
  longestStreak: number
  currentStreak: number
  favoriteCategory: MeditationCategory | null
}

interface OverallStatsCardProps {
  stats: Stats
}

export function OverallStatsCard({ stats }: OverallStatsCardProps) {
  return (
    <Card className='mb-4'>
      <CardHeader>
        <CardTitle className='text-base'>総合統計</CardTitle>
      </CardHeader>
      <CardContent className='space-y-4'>
        <div className='grid grid-cols-2 gap-4'>
          <div className='space-y-1'>
            <div className='flex items-center gap-2'>
              <Target className='h-4 w-4 text-secondary' />
              <span className='text-sm font-medium'>総セッション数</span>
            </div>
            <p className='text-2xl font-bold'>{stats.totalSessions}回</p>
          </div>
          <div className='space-y-1'>
            <div className='flex items-center gap-2'>
              <Clock className='h-4 w-4 text-accent' />
              <span className='text-sm font-medium'>総瞑想時間</span>
            </div>
            <p className='text-2xl font-bold'>
              {Math.floor(stats.totalDuration / 3600)}時間
            </p>
          </div>
          <div className='space-y-1'>
            <div className='flex items-center gap-2'>
              <TrendingUp className='h-4 w-4 text-primary' />
              <span className='text-sm font-medium'>最長連続日数</span>
            </div>
            <p className='text-2xl font-bold'>{stats.longestStreak}日</p>
          </div>
          <div className='space-y-1'>
            <div className='flex items-center gap-2'>
              <Heart className='h-4 w-4 text-red-500' />
              <span className='text-sm font-medium'>お気に入り</span>
            </div>
            <p className='text-sm'>
              {stats.favoriteCategory
                ? MEDITATION_CATEGORIES[stats.favoriteCategory].label
                : '-'}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
