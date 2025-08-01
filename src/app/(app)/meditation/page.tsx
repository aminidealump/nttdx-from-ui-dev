'use client'

import { useState, useEffect, useRef, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  ChevronLeft,
  CheckCircle,
} from 'lucide-react'
import { Howl } from 'howler'
import { useMeditation } from '@/contexts/meditation-context'
import { MeditationHistory } from '@/types/meditation'

function MeditationContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { getContentById, addHistory, history } = useMeditation()
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [volume, setVolume] = useState(80)
  const [isCompleted, setIsCompleted] = useState(false)
  const [sessionStartTime, setSessionStartTime] = useState<Date | null>(null)
  const soundRef = useRef<Howl | null>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  // URLパラメータまたはデフォルトコンテンツを取得
  const contentId = searchParams.get('contentId') || '1'
  const content = getContentById(contentId)
  const duration = content?.duration || 300

  // 音声の初期化
  useEffect(() => {
    if (!content) return

    soundRef.current = new Howl({
      src: [content.audioUrl],
      volume: volume / 100,
      onend: () => {
        handleCompletion()
      },
      onload: () => {
        console.log('Audio loaded')
      },
      onloaderror: (id, error) => {
        console.error('Audio load error:', error)
        // モック音声ファイルがない場合は、タイマーのみで動作
      },
    })

    return () => {
      if (soundRef.current) {
        soundRef.current.unload()
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [content])

  // タイマーの更新
  useEffect(() => {
    if (isPlaying && !isCompleted) {
      intervalRef.current = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= duration) {
            handleCompletion()
            return duration
          }
          return prev + 1
        })
      }, 1000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, duration, isCompleted])

  const handleCompletion = () => {
    setIsCompleted(true)
    setIsPlaying(false)

    // 履歴に追加
    if (content && sessionStartTime) {
      const newHistory: MeditationHistory = {
        id: `history-${Date.now()}`,
        contentId: content.id,
        content,
        startedAt: sessionStartTime,
        completedAt: new Date(),
        duration: currentTime,
        isCompleted: true,
      }
      addHistory(newHistory)
    }
  }

  // ボリューム変更
  useEffect(() => {
    if (soundRef.current) {
      soundRef.current.volume(volume / 100)
    }
  }, [volume])

  const togglePlayPause = () => {
    if (!soundRef.current) return

    if (isPlaying) {
      soundRef.current.pause()
      setIsPlaying(false)
    } else {
      // 初回再生時にセッション開始時刻を記録
      if (!sessionStartTime) {
        setSessionStartTime(new Date())
      }
      soundRef.current.play()
      setIsPlaying(true)
    }
  }

  const resetSession = () => {
    if (soundRef.current) {
      soundRef.current.stop()
    }
    setCurrentTime(0)
    setIsPlaying(false)
    setIsCompleted(false)
    setSessionStartTime(null)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const progress = (currentTime / duration) * 100

  // コンテンツが見つからない場合
  if (!content) {
    return (
      <div className='flex-1 flex flex-col items-center justify-center p-4'>
        <p className='text-muted-foreground mb-4'>
          瞑想コンテンツが見つかりません
        </p>
        <Button onClick={() => router.push('/library')}>
          ライブラリに戻る
        </Button>
      </div>
    )
  }

  // 今月の統計を計算
  const today = new Date()
  const thisMonthHistory = history.filter(h => {
    const sessionDate = new Date(h.startedAt)
    return (
      sessionDate.getMonth() === today.getMonth() &&
      sessionDate.getFullYear() === today.getFullYear() &&
      h.isCompleted
    )
  })
  const currentStreak = calculateCurrentStreak()

  function calculateCurrentStreak() {
    const sortedHistory = [...history]
      .filter(h => h.isCompleted)
      .sort((a, b) => b.startedAt.getTime() - a.startedAt.getTime())

    if (sortedHistory.length === 0) return 0

    let streak = 0
    const currentDate = new Date()
    currentDate.setHours(0, 0, 0, 0)

    for (const session of sortedHistory) {
      const sessionDate = new Date(session.startedAt)
      sessionDate.setHours(0, 0, 0, 0)

      const dayDiff = Math.floor(
        (currentDate.getTime() - sessionDate.getTime()) / (1000 * 60 * 60 * 24)
      )

      if (dayDiff === streak) {
        streak++
      } else if (dayDiff > streak) {
        break
      }
    }

    return streak
  }

  if (isCompleted) {
    return (
      <div className='flex-1 flex flex-col p-4 pb-20'>
        <div className='flex-1 flex flex-col items-center justify-center -mt-20'>
          <CheckCircle className='w-20 h-20 text-green-500 mb-6' />
          <h1 className='text-2xl font-semibold text-center mb-2'>
            瞑想完了！
          </h1>
          <p className='text-muted-foreground text-center mb-8'>
            {content.title}を完了しました
          </p>

          <Card className='w-full max-w-sm p-6 mb-6'>
            <div className='space-y-4'>
              <div className='flex justify-between items-center'>
                <span className='text-sm text-muted-foreground'>実施時間</span>
                <span className='font-medium'>{formatTime(currentTime)}</span>
              </div>
              <div className='flex justify-between items-center'>
                <span className='text-sm text-muted-foreground'>
                  今月の実施回数
                </span>
                <span className='font-medium'>{thisMonthHistory.length}回</span>
              </div>
              <div className='flex justify-between items-center'>
                <span className='text-sm text-muted-foreground'>連続日数</span>
                <span className='font-medium'>{currentStreak}日</span>
              </div>
            </div>
          </Card>

          <div className='w-full max-w-sm space-y-3'>
            <Button
              className='w-full'
              onClick={() => router.push('/survey/daily')}
            >
              日次アンケートに回答
            </Button>
            <Button
              variant='outline'
              className='w-full'
              onClick={() => router.push('/home')}
            >
              ホームに戻る
            </Button>
          </div>
        </div>
      </div>
    )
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
          <h1 className='text-lg font-semibold'>{content.title}</h1>
          <p className='text-sm text-muted-foreground'>{content.description}</p>
        </div>
      </div>

      {/* メインコンテンツ */}
      <div className='flex-1 flex flex-col items-center justify-center p-6'>
        {/* プログレスサークル */}
        <div className='relative w-48 h-48 mb-8'>
          <svg className='w-48 h-48 transform -rotate-90'>
            <circle
              cx='96'
              cy='96'
              r='88'
              stroke='currentColor'
              strokeWidth='8'
              fill='none'
              className='text-muted'
            />
            <circle
              cx='96'
              cy='96'
              r='88'
              stroke='currentColor'
              strokeWidth='8'
              fill='none'
              strokeDasharray={`${2 * Math.PI * 88}`}
              strokeDashoffset={`${2 * Math.PI * 88 * (1 - progress / 100)}`}
              className='text-primary transition-all duration-500'
            />
          </svg>
          <div className='absolute inset-0 flex flex-col items-center justify-center'>
            <span className='text-3xl font-semibold'>
              {formatTime(currentTime)}
            </span>
            <span className='text-sm text-muted-foreground'>
              / {formatTime(duration)}
            </span>
          </div>
        </div>

        {/* コントロール */}
        <div className='flex items-center gap-4 mb-8'>
          <Button variant='outline' size='icon' onClick={resetSession}>
            <RotateCcw className='h-5 w-5' />
          </Button>
          <Button
            size='icon'
            className='w-16 h-16 rounded-full'
            onClick={togglePlayPause}
          >
            {isPlaying ? (
              <Pause className='h-6 w-6' />
            ) : (
              <Play className='h-6 w-6 ml-1' />
            )}
          </Button>
          <div className='w-12' /> {/* スペーサー */}
        </div>

        {/* ボリューム */}
        <div className='w-full max-w-xs'>
          <div className='flex items-center gap-3'>
            <Volume2 className='h-4 w-4 text-muted-foreground' />
            <Slider
              value={[volume]}
              onValueChange={([value]) => setVolume(value)}
              max={100}
              step={1}
              className='flex-1'
            />
            <span className='text-sm text-muted-foreground w-10 text-right'>
              {volume}%
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function MeditationPage() {
  return (
    <Suspense
      fallback={
        <div className='flex-1 flex items-center justify-center'>
          <p className='text-muted-foreground'>読み込み中...</p>
        </div>
      }
    >
      <MeditationContent />
    </Suspense>
  )
}
