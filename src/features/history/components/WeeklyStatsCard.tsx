import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { format } from 'date-fns'
import { ja } from 'date-fns/locale'
import { formatDuration } from '@/lib/meditation-utils'
import { WeeklyChart } from './WeeklyChart'

interface WeeklyStatsCardProps {
  weeklyStats: {
    weekStart: Date
    weekEnd: Date
    activeDays: number
    totalDuration: number
    totalSessions: number
    dailyStats: { totalDuration: number }[]
  }
}

export function WeeklyStatsCard({ weeklyStats }: WeeklyStatsCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className='text-base'>今週の実績</CardTitle>
        <CardDescription>
          {format(weeklyStats.weekStart, 'M/d', { locale: ja })} -{' '}
          {format(weeklyStats.weekEnd, 'M/d', { locale: ja })}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <WeeklyChart dailyStats={weeklyStats.dailyStats} />
        <div className='mt-4 pt-4 border-t space-y-2'>
          <div className='flex justify-between text-sm'>
            <span className='text-muted-foreground'>実施日数</span>
            <span className='font-medium'>{weeklyStats.activeDays}/7日</span>
          </div>
          <div className='flex justify-between text-sm'>
            <span className='text-muted-foreground'>合計時間</span>
            <span className='font-medium'>
              {formatDuration(weeklyStats.totalDuration)}
            </span>
          </div>
          <div className='flex justify-between text-sm'>
            <span className='text-muted-foreground'>平均時間</span>
            <span className='font-medium'>
              {weeklyStats.totalSessions > 0
                ? formatDuration(
                    Math.floor(
                      weeklyStats.totalDuration / weeklyStats.totalSessions
                    )
                  )
                : '-'}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
