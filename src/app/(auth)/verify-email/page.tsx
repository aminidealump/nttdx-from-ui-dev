// src/app/(auth)/verify-email/page.tsx - Updated with Fitbit flow
'use client'

// Import Amplify configuration
import '@/lib/amplify-config'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Loader2, CheckCircle, AlertCircle, Mail, Activity } from 'lucide-react'
import { confirmSignUp, resendSignUpCode, signIn } from 'aws-amplify/auth'
import { useFitbitAuth } from '@/hooks/useFitbitAuth'

const verificationSchema = z.object({
  code: z.string().min(6, '確認コードは6桁です').max(6, '確認コードは6桁です'),
})

type VerificationFormData = z.infer<typeof verificationSchema>

export default function VerifyEmailPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const email = searchParams.get('email') || ''
  const password = searchParams.get('password') || '' // Get password from URL params
  
  const [isLoading, setIsLoading] = useState(false)
  const [isResending, setIsResending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [showFitbitDialog, setShowFitbitDialog] = useState(false)
  const [isAutoLogin, setIsAutoLogin] = useState(false)

  const { connectFitbit } = useFitbitAuth()

  const form = useForm<VerificationFormData>({
    resolver: zodResolver(verificationSchema),
    defaultValues: {
      code: '',
    },
  })

  // Redirect if no email
  useEffect(() => {
    if (!email) {
      router.push('/signup')
    }
  }, [email, router])

  const onSubmit = async (data: VerificationFormData) => {
    setIsLoading(true)
    setError(null)
    setSuccess(null)

    try {
      // Confirm email verification
      await confirmSignUp({
        username: email,
        confirmationCode: data.code,
      })

      setSuccess('メール認証が完了しました！')

      // Auto-login after email verification
      if (password) {
        setIsAutoLogin(true)
        
        try {
          await signIn({
            username: email,
            password: password,
          })
          
          // Show Fitbit connection dialog after successful login
          setTimeout(() => {
            setShowFitbitDialog(true)
          }, 1500)
          
        } catch (loginError: any) {
          console.error('Auto login failed:', loginError)
          // If auto-login fails, redirect to login page
          setTimeout(() => {
            router.push('/login')
          }, 2000)
        }
      } else {
        // No password available, redirect to login
        setTimeout(() => {
          router.push('/login')
        }, 2000)
      }

    } catch (err: any) {
      console.error('Confirmation error:', err)
      setError(err.message || '確認に失敗しました。コードを確認してください。')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendCode = async () => {
    setIsResending(true)
    setError(null)
    setSuccess(null)

    try {
      await resendSignUpCode({
        username: email,
      })

      setSuccess('確認コードを再送信しました。メールをご確認ください。')
      
    } catch (err: any) {
      console.error('Resend error:', err)
      setError(err.message || 'コードの再送信に失敗しました。')
    } finally {
      setIsResending(false)
    }
  }

  const handleFitbitConnect = () => {
    setShowFitbitDialog(false)
    // Start Fitbit OAuth flow
    connectFitbit()
  }

  const handleSkipFitbit = () => {
    setShowFitbitDialog(false)
    // Skip Fitbit and go directly to home
    router.push('/home')
  }

  if (!email) {
    return null // Will redirect
  }

  return (
    <>
      <Card className='w-full max-w-md'>
        <CardHeader className='text-center'>
          <div className='w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4'>
            {success && isAutoLogin ? (
              <CheckCircle className='h-8 w-8 text-green-600' />
            ) : (
              <Mail className='h-8 w-8 text-blue-600' />
            )}
          </div>
          <CardTitle>
            {success && isAutoLogin ? 'ログイン完了' : 'メール認証'}
          </CardTitle>
          <CardDescription>
            {success && isAutoLogin 
              ? 'アカウントの準備が完了しました' 
              : `${email} に確認コードを送信しました`
            }
          </CardDescription>
        </CardHeader>
        
        <CardContent className='space-y-4'>
          {/* Error message */}
          {error && (
            <div className="flex items-center space-x-2 p-4 border border-red-200 bg-red-50 rounded-lg">
              <AlertCircle className="h-4 w-4 text-red-600 flex-shrink-0" />
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}
          
          {/* Success message */}
          {success && (
            <div className="flex items-center space-x-2 p-4 border border-green-200 bg-green-50 rounded-lg">
              <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
              <p className="text-sm text-green-800">{success}</p>
            </div>
          )}

          {!success && (
            <>
              <div className='bg-muted p-4 rounded-lg text-sm text-muted-foreground text-center'>
                <p>メールが届いていない場合は、迷惑メールフォルダもご確認ください。</p>
              </div>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
                  <FormField
                    control={form.control}
                    name='code'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>確認コード</FormLabel>
                        <FormControl>
                          <Input
                            type='text'
                            placeholder='6桁のコードを入力'
                            disabled={isLoading}
                            maxLength={6}
                            className='text-center text-lg tracking-widest'
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <Button
                    type='submit'
                    className='w-full'
                    disabled={isLoading || !form.watch('code') || form.watch('code').length !== 6}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                        確認中...
                      </>
                    ) : (
                      'メール認証を完了'
                    )}
                  </Button>
                </form>
              </Form>
              
              <div className='text-center space-y-2'>
                <p className='text-sm text-muted-foreground'>
                  コードが届いていませんか？
                </p>
                <Button
                  variant='ghost'
                  onClick={handleResendCode}
                  disabled={isResending || isLoading}
                  className='text-sm'
                >
                  {isResending ? (
                    <>
                      <Loader2 className='mr-2 h-3 w-3 animate-spin' />
                      再送信中...
                    </>
                  ) : (
                    'コードを再送信'
                  )}
                </Button>
              </div>
            </>
          )}

          {success && isAutoLogin && (
            <div className='text-center py-4'>
              <Loader2 className='h-6 w-6 animate-spin mx-auto mb-2 text-green-600' />
              <p className='text-sm text-muted-foreground'>
                Fitbit連携の準備中...
              </p>
            </div>
          )}

          <div className='text-center'>
            <Button
              variant='ghost'
              onClick={() => router.push('/signup')}
              className='text-sm text-muted-foreground'
            >
              別のメールアドレスで登録する
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Fitbit Connection Dialog */}
      <AlertDialog open={showFitbitDialog} onOpenChange={setShowFitbitDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <div className='w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4'>
              <Activity className='h-8 w-8 text-primary' />
            </div>
            <AlertDialogTitle className='text-center'>
              Fitbitと連携しませんか？
            </AlertDialogTitle>
            <div className='text-center space-y-3'>
              <AlertDialogDescription>
                健康データを自動取得してより良い瞑想体験を提供します：
              </AlertDialogDescription>

              <div className='bg-muted p-4 rounded-lg text-left space-y-2'>
                <div className='flex items-center space-x-2'>
                  <div className='w-2 h-2 bg-primary rounded-full' />
                  <span className='text-sm'>歩数や活動量の自動記録</span>
                </div>
                <div className='flex items-center space-x-2'>
                  <div className='w-2 h-2 bg-primary rounded-full' />
                  <span className='text-sm'>睡眠データに基づく瞑想提案</span>
                </div>
                <div className='flex items-center space-x-2'>
                  <div className='w-2 h-2 bg-primary rounded-full' />
                  <span className='text-sm'>心拍数データでストレス管理</span>
                </div>
              </div>

              <p className='text-xs text-muted-foreground'>
                後で設定画面からも連携できます
              </p>
            </div>
          </AlertDialogHeader>
          <AlertDialogFooter className='flex flex-col space-y-2'>
            <AlertDialogAction
              onClick={handleFitbitConnect}
              className='w-full'
            >
              <Activity className='mr-2 h-4 w-4' />
              Fitbitと連携する
            </AlertDialogAction>
            <Button
              variant='outline'
              onClick={handleSkipFitbit}
              className='w-full'
            >
              今はスキップ
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}