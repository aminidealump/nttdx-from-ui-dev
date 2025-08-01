'use client'
import '@/lib/amplify-config'
import { useAuthActions } from '@/hooks/useAuthActions'
import { Loader2, AlertCircle , RefreshCw,Smartphone } from 'lucide-react'
import { MobileHeader } from '@/components/layout/mobile-header'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  ChevronLeft,
  ChevronRight,
  User,
  Info,
  LogOut,
  Activity,
  Check,
  X,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState , useEffect} from 'react'
import { useFitbitAuth } from '../../../hooks/useFitbitAuth'
import { useAuthGuard } from '../../../hooks/useAuthGuard'


export default function SettingsPage() {
  const router = useRouter()
  const { isAuthenticated, isLoading: authLoading, user } = useAuthGuard('/login', true)
  const lastSyncTime = new Date()
  lastSyncTime.setHours(lastSyncTime.getHours() - 2)
  // モックFitbit連携状態
  const { signOut, isLoading: isLogoutLoading, error: logoutError } = useAuthActions()

  const {
    connectionStatus,
    isLoading: isFitbitLoading,
    error: fitbitError,
    connectFitbit,
    disconnectFitbit,
    syncFitbitData
  } = useFitbitAuth()


  // Handle logout
  const handleLogout = async () => {
    const result = await signOut()
    if (result.success) {
      router.push('/login')
    }
  }

  // Check Fitbit connection 
  const handleFitbitConnect = () => {
    connectFitbit()
  }

  // Handle Fitbit disconnection
  const handleFitbitDisconnect = async () => {
    if (confirm('Fitbitとの連携を解除しますか？')) {
      await disconnectFitbit()
    }
  }
// Handle Fitbit data sync
  const handleSyncData = async () => {
    await syncFitbitData()
  }

  //Show loading spinner while checking auth - USE authLoading (not isLoading)
  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }
 // If not authenticated, the hook will redirect to login
  if (!isAuthenticated || !user) {
    return null
  }


  const settingsItems = [
    {
      icon: <User className='h-4 w-4' />,
      title: 'プロフィール設定',
      description: 'アカウント情報の編集',
      href: '/settings/profile',
    },
    {
      icon: <Info className='h-4 w-4' />,
      title: 'アプリについて',
      description: 'バージョン情報・利用規約',
      href: '/settings/about',
    },
  ]



  return (
    <div className='flex flex-col min-h-screen'>
      <MobileHeader
        title='設定'
        leftAction={{
          icon: <ChevronLeft className='h-5 w-5' />,
          onPress: () => router.back(),
          label: '戻る',
        }}
      />

      <main className='flex-1 overflow-y-auto pb-12 px-4 pt-4 pb-4'>
        
         {/* Error Display */}
        {(logoutError || fitbitError) && (
          <div className="flex items-center space-x-2 p-4 border border-red-200 bg-red-50 rounded-lg mb-4">
            <AlertCircle className="h-4 w-4 text-red-600 flex-shrink-0" />
            <p className="text-sm text-red-800">{logoutError || fitbitError}</p>
          </div>
        )}
        
        
        {/* プロフィールカード */}
        <Card className='mb-4'>
          <CardContent className='pt-6'>
            <div className='flex items-center space-x-4'>
              <Avatar className='h-16 w-16'>
                <AvatarFallback className='bg-secondary text-secondary-foreground text-xl'>
                  {/* 田中 */}
                   {user.username ? user.username.slice(0, 2).toUpperCase() : 'U'}
                </AvatarFallback>
              </Avatar>
              <div className='flex-1'>
                <h2 className='text-lg font-semibold'>
                  {/* 田中 太郎 */}
                  {connectionStatus.userData?.user.displayName || user.username || 'ユーザー'}
                </h2>
                <p className='text-sm text-muted-foreground'>
                  {user.username}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Fitbit連携状態カード */}
        <Card className='mb-6'>
          <CardHeader>
            <div className='flex items-center justify-between'>
              <div className='flex items-center space-x-3'>
                <div className='p-2 bg-muted rounded-lg'>
                  <Activity className='h-5 w-5 text-secondary' />
                </div>
                <div>
                  <CardTitle className='text-base'>Fitbit連携</CardTitle>
                  <CardDescription className='text-xs'>
                    {/* {isFitbitConnected ? '接続済み' : '未接続'} */}
                    {connectionStatus.isConnected ? '接続済み' : '未接続'}

                  </CardDescription>
                </div>
              </div>
              <div className='flex items-center'>
                {isFitbitLoading ? (
                  <Loader2 className='h-4 w-4 animate-spin text-muted-foreground' />
                ) : connectionStatus.isConnected ? (
                  <div className='flex items-center space-x-2'>
                    <Check className='h-4 w-4 text-green-500' />
                    <span className='text-sm text-green-500'>接続中</span>
                  </div>
                ) : (
                  <div className='flex items-center space-x-2'>
                    <X className='h-4 w-4 text-red-500' />
                    <span className='text-sm text-red-500'>未接続</span>
                  </div>
                )}
              </div>
            </div>
          </CardHeader>
         {connectionStatus.isConnected && (
            <CardContent className='pt-0'>
              <div className='space-y-2 text-sm'>
                 {/* User Info */}
                 {connectionStatus.userData && (
                  <div className='flex justify-between'>
                    <span className='text-muted-foreground'>最終同期</span>
                    <span>
                      {lastSyncTime.toLocaleTimeString('ja-JP', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                 )}
                 {/* Last Sync */}
                <div className='flex justify-between'>
                  <span className='text-muted-foreground'>最終同期</span>
                  <span>
                    {connectionStatus.lastSync ? 
                      connectionStatus.lastSync.toLocaleTimeString('ja-JP', {
                        hour: '2-digit',
                        minute: '2-digit',
                      }) : 
                      '未同期'
                    }
                  </span>
                </div>
                {/* Device */}
                <div className='flex justify-between'>
                  <span className='text-muted-foreground'>デバイス</span>
                  <span>{connectionStatus.deviceName || 'Unknown Device'}</span>
                </div>
                <Button
                  variant='outline'
                  size='sm'
                  className='w-full mt-3'
                  onClick={handleSyncData}
                  disabled={isFitbitLoading}
                >
                 {isFitbitLoading ? (
                      <>
                        <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                        同期中...
                      </>
                    ) : (
                      <>
                        <RefreshCw className='mr-2 h-4 w-4' />
                        データを同期
                      </>
                    )}
                </Button>
                <Button
                    variant='outline'
                    size='sm'
                    className='w-full text-red-600 border-red-200 hover:bg-red-50'
                    onClick={handleFitbitDisconnect}
                    disabled={isFitbitLoading}
                  >
                    <Smartphone className='mr-2 h-4 w-4' />
                    接続を解除
                  </Button>
              </div>
            </CardContent>
          )}
          {!connectionStatus.isConnected && (
            <CardContent className='pt-0'>
              <Button
                className='w-full bg-secondary hover:bg-secondary/90'
                onClick={handleFitbitConnect}
                  disabled={isFitbitLoading}
              >
                {isFitbitLoading ? (
                    <>
                      <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                      連携中...
                    </>
                  ) : (
                    <>
                      <Activity className='mr-2 h-4 w-4' />
                      Fitbitと連携する
                    </>
                  )}
              </Button>
            </CardContent>
          )}
        </Card>

        {/* 設定項目リスト */}
        <div className='space-y-2'>
          {settingsItems.map((item, index) => (
            <Card
              key={index}
              className='cursor-pointer hover:bg-muted/50 transition-colors'
              onClick={() => router.push(item.href)}
            >
              <CardHeader className='pb-3'>
                <div className='flex items-center justify-between'>
                  <div className='flex items-center space-x-3'>
                    <div className='p-2 bg-muted rounded-lg'>{item.icon}</div>
                    <div>
                      <CardTitle className='text-base'>{item.title}</CardTitle>
                      <CardDescription className='text-xs'>
                        {item.description}
                      </CardDescription>
                    </div>
                  </div>
                  <ChevronRight className='h-4 w-4 text-muted-foreground' />
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>

        {/* ログアウトボタン */}
        {/* <div className='mt-8'>
          <Button
            variant='outline'
            className='w-full justify-center space-x-2'
            onClick={() => console.log('Logout')}
          >
            <LogOut className='h-4 w-4' />
            <span>ログアウト</span>
          </Button>
        </div> */}

        <div className='mt-8'>
          <Button
            variant='outline'
            className='w-full justify-center space-x-2'
            onClick={handleLogout}
            disabled={isLogoutLoading}
          >
            {isLogoutLoading ? (
              <>
                <Loader2 className='h-4 w-4 animate-spin' />
                <span>ログアウト中...</span>
              </>
            ) : (
              <>
                <LogOut className='h-4 w-4' />
                <span>ログアウト</span>
              </>
            )}
          </Button>
        </div>






        {/* バージョン情報 */}
        <div className='mt-8 text-center text-xs text-muted-foreground'>
          <p>マインドフルネス瞑想</p>
          <p>Version 1.0.0</p>
        </div>
      </main>
    </div>
  )
}
