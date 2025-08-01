import { formatDuration } from '@/lib/meditation-utils'

interface DailyStat {
  totalDuration: number
}

interface WeeklyChartProps {
  dailyStats: DailyStat[]
}

export function WeeklyChart({ dailyStats }: WeeklyChartProps) {
  const maxDuration = Math.max(...dailyStats.map(d => d.totalDuration))
  const days = ['日', '月', '火', '水', '木', '金', '土']

  return (
    <div className='space-y-2'>
      {dailyStats.map((day, index) => {
        const percentage =
          maxDuration > 0 ? (day.totalDuration / maxDuration) * 100 : 0
        return (
          <div key={index} className='flex items-center gap-2'>
            <span className='text-xs w-6'>{days[index]}</span>
            <div className='flex-1 bg-muted rounded-full h-6 relative overflow-hidden'>
              <div
                className='absolute left-0 top-0 h-full bg-secondary/50 transition-all'
                style={{ width: `${percentage}%` }}
              />
              <span className='absolute left-2 top-1/2 -translate-y-1/2 text-xs'>
                {day.totalDuration > 0
                  ? formatDuration(day.totalDuration)
                  : '-'}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
