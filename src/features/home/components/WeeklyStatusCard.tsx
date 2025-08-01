import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface WeeklyStatusCardProps {
  selectedWeek: Date
  formatWeek: (date: Date) => string
  navigateWeek: (direction: 'prev' | 'next') => void
}

export function WeeklyStatusCard({
  selectedWeek,
  formatWeek,
  navigateWeek,
}: WeeklyStatusCardProps) {
  return (
    <Card className='mb-4'>
      <CardHeader>
        <div className='flex items-center justify-between'>
          <div>
            <CardTitle className='text-base'>週間実施状況</CardTitle>
            <CardDescription className='text-sm'>
              1日4回の瞑想の実施状況
            </CardDescription>
          </div>
          <div className='flex items-center gap-2'>
            <Button
              variant='ghost'
              size='sm'
              onClick={() => navigateWeek('prev')}
              className='h-8 w-8 p-0'
            >
              <ChevronLeft className='h-4 w-4' />
            </Button>
            <span className='text-xs font-medium min-w-[80px] text-center'>
              {formatWeek(selectedWeek)}
            </span>
            <Button
              variant='ghost'
              size='sm'
              onClick={() => navigateWeek('next')}
              className='h-8 w-8 p-0'
              disabled={selectedWeek >= new Date()}
            >
              <ChevronRight className='h-4 w-4' />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className='h-[200px] flex items-center justify-center text-muted-foreground'>
          週間グラフ（実装予定）
        </div>
      </CardContent>
    </Card>
  )
}
