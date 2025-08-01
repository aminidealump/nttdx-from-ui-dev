'use client'
import '@/lib/amplify-config'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
import { Loader2 } from 'lucide-react'
import { signIn } from 'aws-amplify/auth'
import { useAuthGuard } from '../../../hooks/useAuthGuard'

const loginSchema = z.object({
  email: z.string().email('有効なメールアドレスを入力してください'),
  password: z.string().min(8, 'パスワードは8文字以上で入力してください'),
})

type LoginFormData = z.infer<typeof loginSchema>

export default function LoginPage() {
  const router = useRouter()
  const { isAuthenticated, isLoading: authLoading } = useAuthGuard('/home', false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  // const onSubmit = async (data: LoginFormData) => {
  //   setIsLoading(true)

  //   // モックログイン処理
  //   try {
  //     await new Promise(resolve => setTimeout(resolve, 1000))
  //     console.log('Login data:', data)

  //     // 仮のログイン成功処理
  //     // 初回ログインの場合はオンボーディングへ（モック）
  //     const isFirstLogin = data.email.includes('new') // モック条件
  //     router.push(isFirstLogin ? '/onboarding/fitbit' : '/home')
  //   } catch (error) {
  //     console.error('Login error:', error)
  //   } finally {
  //     setIsLoading(false)
  //   }
  // }


  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true)
    setError(null)

    try {
      const result = await signIn({
        username: data.email,
        password: data.password,
      })

      console.log('Login result:', result)

      // Check if additional steps are needed
      if (result.nextStep) {
        if (result.nextStep.signInStep === 'CONFIRM_SIGN_UP') {
          // User needs to verify email
          router.push(`/verify-email?email=${encodeURIComponent(data.email)}`)
          return
        } else if (result.nextStep.signInStep === 'CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED') {
          // User needs to set new password (first time login)
          router.push(`/change-password?email=${encodeURIComponent(data.email)}`)
          return
        }
      }

      // Successful login - redirect to home
      router.push('/home')

    } catch (err: any) {
      console.error('Login error:', err)
      
      let errorMessage = 'ログインに失敗しました'
      
      // Handle specific error cases
      if (err.name === 'NotAuthorizedException') {
        errorMessage = 'メールアドレスまたはパスワードが正しくありません'
      } else if (err.name === 'UserNotConfirmedException') {
        errorMessage = 'メール認証が完了していません'
        // Redirect to email verification
        setTimeout(() => {
          router.push(`/verify-email?email=${encodeURIComponent(data.email)}`)
        }, 2000)
      } else if (err.name === 'UserNotFoundException') {
        errorMessage = 'アカウントが見つかりません'
      } else if (err.name === 'TooManyRequestsException') {
        errorMessage = 'ログイン試行回数が上限に達しました。しばらく待ってから再試行してください'
      } else if (err.message) {
        errorMessage = err.message
      }
      
      setError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }
  
  if (isAuthenticated) {
    return null
  }



  return (
    <Card className='w-full max-w-md'>
      <CardHeader className='space-y-1'>
        <div className='flex justify-center mb-4'>
          <div className='w-20 h-20 bg-secondary rounded-full flex items-center justify-center'>
            <span className='text-3xl font-bold text-secondary-foreground'>
              MF
            </span>
          </div>
        </div>
        <CardTitle className='text-2xl text-center'>ログイン</CardTitle>
        <CardDescription className='text-center'>
          マインドフルネス瞑想へようこそ
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
            <FormField
              control={form.control}
              name='email'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>メールアドレス</FormLabel>
                  <FormControl>
                    <Input
                      type='email'
                      placeholder='you@example.com'
                      disabled={isLoading}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className='text-destructive font-medium' />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='password'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>パスワード</FormLabel>
                  <FormControl>
                    <Input type='password' disabled={isLoading} {...field} />
                  </FormControl>
                  <FormMessage className='text-destructive font-medium' />
                </FormItem>
              )}
            />
            <div className='text-right'>
              <Link
                href='/forgot-password'
                className='text-sm text-secondary hover:underline'
              >
                パスワードを忘れた方
              </Link>
            </div>
            <Button type='submit' className='w-full h-12' disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                  ログイン中...
                </>
              ) : (
                'ログイン'
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
      <CardFooter>
        <div className='w-full text-center'>
          <span className='text-sm text-muted-foreground'>
            アカウントをお持ちでない方は
          </span>
          <Link
            href='/signup'
            className='text-sm text-secondary hover:underline ml-1'
          >
            こちらから登録
          </Link>
        </div>
      </CardFooter>
    </Card>
  )
}
