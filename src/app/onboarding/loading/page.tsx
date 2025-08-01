'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Loader2, Activity, Heart, Brain } from 'lucide-react'

export default function LoadingPage() {
  const router = useRouter()

  useEffect(() => {
    const timer = setTimeout(() => {
      // 絶対パスでホーム画面へリダイレクト
      window.location.href = '/home'
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className='min-h-screen flex flex-col bg-background p-4'>
      <div className='flex-1 flex flex-col items-center justify-center max-w-md mx-auto w-full'>
        {/* プログレスインジケーター */}
        <div className='w-full mb-8'>
          <div className='flex items-center justify-between mb-2'>
            <span className='text-sm text-muted-foreground'>ステップ 2/2</span>
            <span className='text-sm text-muted-foreground'>初期化中</span>
          </div>
          <div className='h-2 bg-surface rounded-full overflow-hidden'>
            <div className='h-full w-full bg-primary rounded-full transition-all duration-300' />
          </div>
        </div>
        <Card className='w-full'>
          <CardHeader className='text-center'>
            <div className='w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4'>
              <Loader2 className='h-10 w-10 text-primary animate-spin' />
            </div>
            <CardTitle className='text-2xl'>初期化中</CardTitle>
          </CardHeader>
          <CardContent className='space-y-6 text-center'>
            <p className='text-muted-foreground'>
              あなたのデータを準備しています...
            </p>

            <div className='space-y-4'>
              <div className='flex items-center space-x-3 p-3 rounded-lg bg-muted/50'>
                <Activity className='h-5 w-5 text-primary' />
                <span className='text-sm'>Fitbitデータの取得</span>
                <Loader2 className='h-4 w-4 animate-spin ml-auto' />
              </div>

              <div className='flex items-center space-x-3 p-3 rounded-lg bg-muted/50'>
                <Heart className='h-5 w-5 text-primary' />
                <span className='text-sm'>健康指標の分析</span>
                <Loader2 className='h-4 w-4 animate-spin ml-auto' />
              </div>

              <div className='flex items-center space-x-3 p-3 rounded-lg bg-muted/50'>
                <Brain className='h-5 w-5 text-primary' />
                <span className='text-sm'>パーソナライズ設定</span>
                <Loader2 className='h-4 w-4 animate-spin ml-auto' />
              </div>
            </div>

            <div className='space-y-2'>
              <div className='w-full bg-muted rounded-full h-2'>
                <div className='bg-primary h-2 rounded-full transition-all duration-1000 w-3/4' />
              </div>
              <p className='text-xs text-muted-foreground'>
                しばらくお待ちください...
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
