'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { ChevronLeft } from 'lucide-react'
import { cn } from '@/lib/utils'

const stressLevels = [
  { value: '1', label: '非常に低い', emoji: '😌' },
  { value: '2', label: '低い', emoji: '🙂' },
  { value: '3', label: '普通', emoji: '😐' },
  { value: '4', label: '高い', emoji: '😟' },
  { value: '5', label: '非常に高い', emoji: '😰' },
]

const moods = [
  { value: 'happy', label: '幸せ', emoji: '😊' },
  { value: 'calm', label: '穏やか', emoji: '😌' },
  { value: 'neutral', label: '普通', emoji: '😐' },
  { value: 'anxious', label: '不安', emoji: '😟' },
  { value: 'sad', label: '悲しい', emoji: '😢' },
]

const sleepQualities = [
  { value: 'excellent', label: 'とても良い' },
  { value: 'good', label: '良い' },
  { value: 'fair', label: '普通' },
  { value: 'poor', label: '悪い' },
  { value: 'very_poor', label: 'とても悪い' },
]

export default function DailySurveyPage() {
  const router = useRouter()
  const [stressLevel, setStressLevel] = useState('')
  const [mood, setMood] = useState('')
  const [sleepQuality, setSleepQuality] = useState('')
  const [notes, setNotes] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const canSubmit = stressLevel && mood && sleepQuality

  const handleSubmit = async () => {
    if (!canSubmit) return

    setIsSubmitting(true)
    // モック送信処理
    await new Promise(resolve => setTimeout(resolve, 1000))

    // 完了後、ホームに戻る
    router.push('/home')
  }

  return (
    <div className='flex-1 flex flex-col'>
      {/* ヘッダー */}
      <div className='flex items-center gap-4 p-4 border-b'>
        <Button
          variant='ghost'
          size='icon'
          onClick={() => router.push('/home')}
        >
          <ChevronLeft className='h-5 w-5' />
        </Button>
        <div className='flex-1'>
          <h1 className='text-lg font-semibold'>日次アンケート</h1>
          <p className='text-sm text-muted-foreground'>
            今日の状態を教えてください
          </p>
        </div>
      </div>

      {/* フォーム */}
      <div className='flex-1 overflow-y-auto pb-12 p-4 pb-20'>
        <div className='space-y-6'>
          {/* ストレスレベル */}
          <Card>
            <CardHeader>
              <CardTitle className='text-base'>
                現在のストレスレベルは？
              </CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={stressLevel}
                onValueChange={setStressLevel}
                className='space-y-3'
              >
                {stressLevels.map(level => (
                  <div
                    key={level.value}
                    className='flex items-center space-x-2'
                  >
                    <RadioGroupItem
                      value={level.value}
                      id={`stress-${level.value}`}
                    />
                    <Label
                      htmlFor={`stress-${level.value}`}
                      className='flex items-center gap-2 cursor-pointer flex-1'
                    >
                      <span className='text-2xl'>{level.emoji}</span>
                      <span>{level.label}</span>
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>

          {/* 気分 */}
          <Card>
            <CardHeader>
              <CardTitle className='text-base'>現在の気分は？</CardTitle>
            </CardHeader>
            <CardContent>
              <div className='grid grid-cols-3 gap-3'>
                {moods.map(moodOption => (
                  <button
                    key={moodOption.value}
                    onClick={() => setMood(moodOption.value)}
                    className={cn(
                      'flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all',
                      mood === moodOption.value
                        ? 'border-primary bg-primary/10'
                        : 'border-muted hover:border-muted-foreground/30'
                    )}
                  >
                    <span className='text-3xl'>{moodOption.emoji}</span>
                    <span className='text-sm'>{moodOption.label}</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 睡眠の質 */}
          <Card>
            <CardHeader>
              <CardTitle className='text-base'>昨夜の睡眠の質は？</CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={sleepQuality}
                onValueChange={setSleepQuality}
                className='space-y-3'
              >
                {sleepQualities.map(quality => (
                  <div
                    key={quality.value}
                    className='flex items-center space-x-2'
                  >
                    <RadioGroupItem
                      value={quality.value}
                      id={`sleep-${quality.value}`}
                    />
                    <Label
                      htmlFor={`sleep-${quality.value}`}
                      className='cursor-pointer'
                    >
                      {quality.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>

          {/* メモ */}
          <Card>
            <CardHeader>
              <CardTitle className='text-base'>メモ（任意）</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder='今日の気づきや感想など...'
                className='min-h-[100px]'
              />
            </CardContent>
          </Card>

          {/* 送信ボタン */}
          <Button
            className='w-full'
            size='lg'
            onClick={handleSubmit}
            disabled={!canSubmit || isSubmitting}
          >
            {isSubmitting ? '送信中...' : 'アンケートを送信'}
          </Button>
        </div>
      </div>
    </div>
  )
}
