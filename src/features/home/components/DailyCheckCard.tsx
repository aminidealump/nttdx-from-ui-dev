import { useState, useEffect } from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { CounterInput } from './CounterInput'
import type {
  StressCheckData,
  TimeOfDay,
  DailyStressCheckData,
} from '../types/stress-check'
import { getCurrentTimeOfDay, getTimeOfDayIcon } from '../utils/time-of-day'

const MOOD_OPTIONS = [
  { emoji: '😊', label: 'とても良い', value: 'very_good' },
  { emoji: '🙂', label: '良い', value: 'good' },
  { emoji: '😐', label: 'ふつう', value: 'neutral' },
  { emoji: '🙁', label: '悪い', value: 'bad' },
  { emoji: '😣', label: 'とても悪い', value: 'very_bad' },
]

interface DailyCheckCardProps {
  selectedMood: string | null
  onMoodSelect: (mood: string) => void
  stressCheckData: DailyStressCheckData
  onStressCheckChange: (data: DailyStressCheckData) => void
  selectedDate: Date
  formatDate: (date: Date) => string
  navigateDate: (direction: 'prev' | 'next') => void
}

export function DailyCheckCard({
  selectedMood,
  onMoodSelect,
  stressCheckData,
  onStressCheckChange,
  selectedDate,
  formatDate,
  navigateDate,
}: DailyCheckCardProps) {
  const [activeTimeOfDay, setActiveTimeOfDay] = useState<TimeOfDay>(() =>
    getCurrentTimeOfDay()
  )

  useEffect(() => {
    setActiveTimeOfDay(getCurrentTimeOfDay())
  }, [selectedDate])

  const handleCountChange = (
    field: keyof StressCheckData,
    newValue: number
  ) => {
    onStressCheckChange({
      ...stressCheckData,
      [activeTimeOfDay]: {
        ...stressCheckData[activeTimeOfDay],
        [field]: newValue,
      },
    })
  }

  const isRecorded = (timeOfDay: TimeOfDay) => {
    const data = stressCheckData[timeOfDay]
    return (
      data.stressCount > 0 ||
      data.breathingCount > 0 ||
      data.meditationCount > 0
    )
  }

  const renderTimeOfDayButton = (timeOfDay: TimeOfDay) => {
    const isActive = activeTimeOfDay === timeOfDay
    const hasData = isRecorded(timeOfDay)

    return (
      <button
        onClick={() => setActiveTimeOfDay(timeOfDay)}
        className={`
          flex-1 p-2 rounded-lg transition-all
          ${
            isActive
              ? `bg-secondary border-secondary-foreground border-2 shadow-sm`
              : 'bg-muted hover:bg-muted/80 border-2 border-transparent'
          }
        `}
      >
        <div className='flex items-center justify-center gap-2'>
          <span className='text-2xl'>{getTimeOfDayIcon(timeOfDay)}</span>
          {hasData && (
            <Badge variant='secondary' className='ml-1'>
              ✓
            </Badge>
          )}
        </div>
      </button>
    )
  }

  const renderStressCheckInputs = () => {
    const data = stressCheckData[activeTimeOfDay]

    return (
      <div className='space-y-4'>
        <CounterInput
          label='ストレスと強く感じた回数'
          value={data.stressCount}
          onChange={val => handleCountChange('stressCount', val)}
        />
        <CounterInput
          label='深呼吸をした回数'
          value={data.breathingCount}
          onChange={val => handleCountChange('breathingCount', val)}
        />
        <CounterInput
          label='瞑想をした回数'
          value={data.meditationCount}
          onChange={val => handleCountChange('meditationCount', val)}
        />
      </div>
    )
  }

  return (
    <Card className='mb-4'>
      <CardHeader>
        <div className='flex items-center justify-between'>
          <CardTitle className='text-base'>
            {formatDate(selectedDate)}の記録
          </CardTitle>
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
      <CardContent className='space-y-4'>
        {/* 気分選択 */}
        <div>
          <p className='text-sm font-medium mb-3'>今日の気分</p>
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
        </div>

        {/* 時間帯セレクター */}
        <div className='flex gap-2'>
          {renderTimeOfDayButton('day')}
          {renderTimeOfDayButton('night')}
        </div>

        {/* ストレスチェック */}
        <div>
          <p className='text-sm font-medium mb-3'>ストレスチェック</p>
          <p className='text-sm text-muted-foreground mb-3'>
            {activeTimeOfDay === 'day'
              ? 'お昼に午前中を振り返りましょう'
              : 'お昼以降の自分を振り返りましょう'}
          </p>
          {renderStressCheckInputs()}
        </div>
      </CardContent>
    </Card>
  )
}
