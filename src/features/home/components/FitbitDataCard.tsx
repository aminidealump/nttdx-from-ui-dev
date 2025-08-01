import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Footprints, Moon, Activity , Heart, RefreshCw, WifiOff, Settings } from 'lucide-react'
import { useFitbitData } from '@/hooks/useFitbitData'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'


interface FitbitDataCardProps {
  formatDate: (date: Date) => string
 
}

export function FitbitDataCard({ formatDate }: FitbitDataCardProps) {
  const { data, isLoading, error, refreshData, isConnected } = useFitbitData()
  const router = useRouter()
  // デモ用のデフォルトデータ
  const fitbitData = data || {
    steps: 8234,
    sleepHours: 7.5,
    activeMinutes: 32,
  }
  if (!isConnected) {
      return (
        <Card className='mb-4'>
          <CardHeader>
            <CardTitle className='text-base'>
              {formatDate(new Date())}の活動
            </CardTitle>
            <CardDescription className='text-sm'>
              Fitbitからのデータ
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className='grid grid-cols-3 gap-4 text-center'>
              <div className='space-y-2'>
                <div className='flex items-center justify-center'>
                  <Footprints className='h-8 w-8 text-secondary' />
                </div>
                <div>
                  <p className='text-2xl font-bold'>
                    {fitbitData.steps.toLocaleString()}
                  </p>
                  <p className='text-xs text-muted-foreground'>歩数</p>
                </div>
              </div>
              <div className='space-y-2'>
                <div className='flex items-center justify-center'>
                  <Moon className='h-8 w-8 text-accent' />
                </div>
                <div>
                  <p className='text-2xl font-bold'>{fitbitData.sleepHours}</p>
                  <p className='text-xs text-muted-foreground'>睡眠時間</p>
                </div>
              </div>
              <div className='space-y-2'>
                <div className='flex items-center justify-center'>
                  <Activity className='h-8 w-8 text-primary' />
                </div>
                <div>
                  <p className='text-2xl font-bold'>{fitbitData.activeMinutes}</p>
                  <p className='text-xs text-muted-foreground'>運動分</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )
  }

  return (
    <Card className='mb-4'>
      <CardHeader>
        <div className='flex items-center justify-between'>
          <div>
            <CardTitle className='text-base'>
              {formatDate(new Date())}の活動
            </CardTitle>
            <CardDescription className='text-sm'>
              {data.lastSync && (
                <>最終同期: {data.lastSync.toLocaleTimeString('ja-JP', {
                  hour: '2-digit',
                  minute: '2-digit'
                })}</>
              )}
            </CardDescription>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={refreshData}
            disabled={isLoading}
            className='h-8 w-8 p-0'
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {error && (
          <div className='mb-4 p-3 bg-red-50 border border-red-200 rounded-lg'>
            <p className='text-sm text-red-600'>{error}</p>
          </div>
        )}
        
        <div className='grid grid-cols-3 gap-4 text-center mb-4'>
          <div className='space-y-2'>
            <div className='flex items-center justify-center'>
              <Footprints className='h-8 w-8 text-secondary' />
            </div>
            <div>
              <p className='text-2xl font-bold'>
                {isLoading ? '...' : data.steps.toLocaleString()}
              </p>
              <p className='text-xs text-muted-foreground'>歩数</p>
            </div>
          </div>
          <div className='space-y-2'>
            <div className='flex items-center justify-center'>
              <Moon className='h-8 w-8 text-accent' />
            </div>
            <div>
              <p className='text-2xl font-bold'>
                {isLoading ? '...' : `${data.sleepHours}h`}
              </p>
              <p className='text-xs text-muted-foreground'>睡眠時間</p>
            </div>
          </div>
          <div className='space-y-2'>
            <div className='flex items-center justify-center'>
              <Activity className='h-8 w-8 text-primary' />
            </div>
            <div>
              <p className='text-2xl font-bold'>
                {isLoading ? '...' : `${data.activeMinutes}分`}
              </p>
              <p className='text-xs text-muted-foreground'>運動時間</p>
            </div>
          </div>
        </div>

        {/* Additional metrics if available */}
        {data.heartRate && data.distance && data.calories && !isLoading && (
          <div className='grid grid-cols-3 gap-4 text-center pt-4 border-t'>
            <div className='space-y-1'>
              <div className='flex items-center justify-center'>
                <Heart className='h-6 w-6 text-red-500' />
              </div>
              <div>
                <p className='text-lg font-semibold'>{data.heartRate.average}</p>
                <p className='text-xs text-muted-foreground'>平均心拍数</p>
              </div>
            </div>
            <div className='space-y-1'>
              <div className='flex items-center justify-center'>
                <Footprints className='h-6 w-6 text-blue-500' />
              </div>
              <div>
                <p className='text-lg font-semibold'>{data.distance}km</p>
                <p className='text-xs text-muted-foreground'>移動距離</p>
              </div>
            </div>
            <div className='space-y-1'>
              <div className='flex items-center justify-center'>
                <Activity className='h-6 w-6 text-orange-500' />
              </div>
              <div>
                <p className='text-lg font-semibold'>{data.calories}</p>
                <p className='text-xs text-muted-foreground'>消費カロリー</p>
              </div>
            </div>
          </div>
        )}

        {/* Loading state */}
        {isLoading && (
          <div className='text-center py-4'>
            <RefreshCw className='h-6 w-6 animate-spin mx-auto mb-2 text-muted-foreground' />
            <p className='text-sm text-muted-foreground'>データを取得中...</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
