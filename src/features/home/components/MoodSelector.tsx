import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const MOOD_OPTIONS = [
  { emoji: '😊', label: 'とても良い', value: 'very_good' },
  { emoji: '🙂', label: '良い', value: 'good' },
  { emoji: '😐', label: 'ふつう', value: 'neutral' },
  { emoji: '🙁', label: '悪い', value: 'bad' },
  { emoji: '😣', label: 'とても悪い', value: 'very_bad' },
]

interface MoodSelectorProps {
  selectedMood: string | null
  onMoodSelect: (mood: string) => void
  selectedDate: Date
  formatDate: (date: Date) => string
  navigateDate: (direction: 'prev' | 'next') => void
}

export function MoodSelector({
  selectedMood,
  onMoodSelect,
  selectedDate,
  formatDate,
  navigateDate,
}: MoodSelectorProps) {
  return (
    <Card className='mb-4'>
      <CardHeader>
        <div className='flex items-center justify-between'>
          <div>
            <CardTitle className='text-base'>
              {formatDate(selectedDate)}の気分
            </CardTitle>
            <CardDescription className='text-sm'>
              気分を記録してください
            </CardDescription>
          </div>
          <div className='flex items-center gap-2'>
            <Button
              variant='ghost'
              size='sm'
              onClick={() => navigateDate('prev')}
              className='h-8 w-8 p-0'
            >
              <ChevronLeft className='h-4 w-4' />
            </Button>
            <span className='text-sm font-medium min-w-[40px] text-center'>
              {formatDate(selectedDate)}
            </span>
            <Button
              variant='ghost'
              size='sm'
              onClick={() => navigateDate('next')}
              className='h-8 w-8 p-0'
              disabled={selectedDate >= new Date()}
            >
              <ChevronRight className='h-4 w-4' />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className='flex justify-between gap-2'>
          {MOOD_OPTIONS.map(mood => (
            <button
              key={mood.value}
              onClick={() => onMoodSelect(mood.value)}
              className={`flex-1 flex flex-col items-center justify-center p-3 rounded-lg transition-all ${
                selectedMood === mood.value
                  ? 'bg-secondary text-secondary-foreground'
                  : 'bg-muted hover:bg-muted/80'
              }`}
            >
              <span className='text-2xl mb-1'>{mood.emoji}</span>
              <span className='text-xs'>{mood.label}</span>
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
