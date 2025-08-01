'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Loader2,
  Activity,
  Heart,
  TrendingUp,
  CheckCircle2,
} from 'lucide-react'

export default function FitbitConnectPage() {
  const router = useRouter()
  const [isConnecting, setIsConnecting] = useState(false)

  const handleConnect = async () => {
    setIsConnecting(true)
    // モックOAuth認証フロー
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsConnecting(false)
    router.push('/onboarding/loading')
  }

  const handleSkip = () => {
    router.push('/onboarding/loading')
  }

  return (
    <div className='min-h-screen flex flex-col bg-background p-4'>
      <div className='flex-1 flex flex-col items-center justify-center max-w-md mx-auto w-full'>
        {/* プログレスインジケーター */}
        <div className='w-full mb-8'>
          <div className='flex items-center justify-between mb-2'>
            <span className='text-sm text-muted-foreground'>ステップ 1/3</span>
            <span className='text-sm text-muted-foreground'>Fitbit連携</span>
          </div>
          <div className='h-2 bg-surface rounded-full overflow-hidden'>
            <div className='h-full w-1/3 bg-primary rounded-full transition-all duration-300' />
          </div>
        </div>

        <Card className='w-full'>
          <CardHeader className='text-center'>
            <div className='w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4'>
              <Activity className='h-10 w-10 text-primary' />
            </div>
            <CardTitle className='text-2xl'>Fitbitと連携</CardTitle>
            <CardDescription>
              あなたの健康データと瞑想の効果を可視化します
            </CardDescription>
          </CardHeader>
          <CardContent className='space-y-6'>
            {/* 連携のメリット */}
            <div className='space-y-4'>
              <div className='flex items-start space-x-3'>
                <div className='w-8 h-8 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0'>
                  <Heart className='h-4 w-4 text-secondary' />
                </div>
                <div>
                  <p className='font-medium text-sm'>心拍数の変化を確認</p>
                  <p className='text-xs text-muted-foreground'>
                    瞑想前後の心拍数の変化を自動で記録します
                  </p>
                </div>
              </div>
              <div className='flex items-start space-x-3'>
                <div className='w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0'>
                  <TrendingUp className='h-4 w-4 text-accent' />
                </div>
                <div>
                  <p className='font-medium text-sm'>睡眠の質を向上</p>
                  <p className='text-xs text-muted-foreground'>
                    瞑想習慣と睡眠の質の関係を分析できます
                  </p>
                </div>
              </div>
              <div className='flex items-start space-x-3'>
                <div className='w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0'>
                  <CheckCircle2 className='h-4 w-4 text-primary' />
                </div>
                <div>
                  <p className='font-medium text-sm'>
                    パーソナライズされた瞑想
                  </p>
                  <p className='text-xs text-muted-foreground'>
                    あなたの状態に合わせた瞑想プログラムを提案します
                  </p>
                </div>
              </div>
            </div>

            {/* アクションボタン */}
            <div className='space-y-3'>
              <Button
                onClick={handleConnect}
                disabled={isConnecting}
                size='lg'
                className='w-full'
              >
                {isConnecting ? (
                  <>
                    <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                    連携中...
                  </>
                ) : (
                  'Fitbitと連携する'
                )}
              </Button>
              <Button
                onClick={handleSkip}
                variant='ghost'
                size='lg'
                className='w-full'
                disabled={isConnecting}
              >
                あとで設定する
              </Button>
            </div>

            {/* プライバシーに関する注記 */}
            <p className='text-xs text-muted-foreground text-center'>
              Fitbitのデータは安全に管理され、瞑想体験の向上のみに使用されます。
              詳しくは
              <a href='/privacy' className='text-primary underline'>
                プライバシーポリシー
              </a>
              をご確認ください。
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
