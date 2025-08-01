import { useState, useEffect } from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CounterInput } from './CounterInput'
import type {
  StressCheckData,
  TimeOfDay,
  StressCheckProps,
} from '../types/stress-check'
import {
  getCurrentTimeOfDay,
  getTimeOfDayLabel,
  getTimeOfDayIcon,
  getTimeOfDayStyles,
} from '../utils/time-of-day'

export function StressCheckCard({
  value,
  onChange,
  selectedDate,
}: StressCheckProps) {
  const [activeTimeOfDay, setActiveTimeOfDay] = useState<TimeOfDay>(() =>
    getCurrentTimeOfDay()
  )

  useEffect(() => {
    // 日付が変わったら、現在の時間帯に切り替える
    setActiveTimeOfDay(getCurrentTimeOfDay())
  }, [selectedDate])

  const handleCountChange = (
    field: keyof StressCheckData,
    newValue: number
  ) => {
    onChange({
      ...value,
      [activeTimeOfDay]: {
        ...value[activeTimeOfDay],
        [field]: newValue,
      },
    })
  }

  const isRecorded = (timeOfDay: TimeOfDay) => {
    const data = value[timeOfDay]
    return (
      data.stressCount > 0 ||
      data.breathingCount > 0 ||
      data.meditationCount > 0
    )
  }

  const renderTimeOfDayButton = (timeOfDay: TimeOfDay) => {
    const styles = getTimeOfDayStyles(timeOfDay)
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
    const data = value[activeTimeOfDay]

    return (
      <div className='space-y-4'>
        <CounterInput
          label='ストレスと強く感じた回数'
          value={data.stressCount}
          onChange={val => handleCountChange('stressCount', val)}
          quickValues={[0, 1, 3, 5, 10]}
        />
        <CounterInput
          label='深呼吸をした回数'
          value={data.breathingCount}
          onChange={val => handleCountChange('breathingCount', val)}
          quickValues={[0, 1, 3, 5, 10]}
        />
        <CounterInput
          label='瞑想をした回数'
          value={data.meditationCount}
          onChange={val => handleCountChange('meditationCount', val)}
          quickValues={[0, 1, 2, 3, 5]}
        />
      </div>
    )
  }

  const dayProgress = isRecorded('day') ? 1 : 0
  const nightProgress = isRecorded('night') ? 1 : 0
  const totalProgress = ((dayProgress + nightProgress) / 2) * 100

  return (
    <Card className='mb-4'>
      <CardHeader>
        <CardTitle className='text-base'>ストレスチェック</CardTitle>
      </CardHeader>
      <CardContent className='space-y-4'>
        {/* 時間帯セレクター */}
        <div className='flex gap-2'>
          {renderTimeOfDayButton('day')}
          {renderTimeOfDayButton('night')}
        </div>

        <CardDescription className='text-sm'>
          {activeTimeOfDay === 'day'
            ? 'お昼に午前中を振り返りましょう'
            : 'お昼以降の自分を振り返りましょう'}
        </CardDescription>

        {/* 入力フォーム */}
        <div className='mt-4'>{renderStressCheckInputs()}</div>
      </CardContent>
    </Card>
  )
}
