import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

interface MonthlyStatsCardProps {
  year: number
  month: number
  activeDays: number
  totalDuration: number
  currentStreak: number
}

export function MonthlyStatsCard({
  year,
  month,
  activeDays,
  totalDuration,
  currentStreak,
}: MonthlyStatsCardProps) {
  return (
    <Card className='mb-4'>
      <CardHeader>
        <CardTitle className='text-base'>今月の実績</CardTitle>
        <CardDescription>
          {year}年{month}月
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className='grid grid-cols-3 gap-4 text-center'>
          <div>
            <p className='text-2xl font-bold text-secondary'>{activeDays}</p>
            <p className='text-xs text-muted-foreground'>実施日数</p>
          </div>
          <div>
            <p className='text-2xl font-bold text-accent'>
              {Math.floor(totalDuration / 60)}
            </p>
            <p className='text-xs text-muted-foreground'>総瞑想時間(分)</p>
          </div>
          <div>
            <p className='text-2xl font-bold text-primary'>{currentStreak}</p>
            <p className='text-xs text-muted-foreground'>連続日数</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
