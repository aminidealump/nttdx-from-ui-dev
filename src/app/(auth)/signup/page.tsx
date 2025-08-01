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
import { Checkbox } from '@/components/ui/checkbox'
import {
  Form,
  FormControl,
  FormDescription,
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
import { ScrollArea } from '@/components/ui/scroll-area'
import { Loader2, ChevronLeft, Activity } from 'lucide-react'
import { TermsContent, PrivacyPolicyContent } from '@/components/terms-content'
import { useAuthActions } from '@/hooks/useAuthActions'
const signupSchema = z
  .object({
    email: z.string().email('有効なメールアドレスを入力してください'),
    password: z
      .string()
      .min(8, 'パスワードは8文字以上で入力してください')
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        'パスワードは大文字、小文字、数字を含む必要があります'
      ),
    confirmPassword: z.string(),
    agreeToTerms: z.boolean().refine(val => val === true, {
      message: '利用規約への同意が必要です',
    }),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: 'パスワードが一致しません',
    path: ['confirmPassword'],
  })

type SignupFormData = z.infer<typeof signupSchema>

export default function SignupPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [showFitbitDialog, setShowFitbitDialog] = useState(false)
  const { signUp, isLoading: authLoading, error: authError } = useAuthActions() 

  const form = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
      agreeToTerms: false,
    },
  })

  const onSubmit = async (data: SignupFormData) => {
    setShowFitbitDialog(true)
  }

  // const handleFitbitConfirm = async () => {
  //   setShowFitbitDialog(false)
  //   setIsLoading(true)

  //   try {
  //     await new Promise(resolve => setTimeout(resolve, 1000))
  //     console.log('Signup data:', form.getValues())

  //     // Fitbit連携画面にリダイレクト
  //     router.push('/onboarding/fitbit')
  //   } catch (error) {
  //     console.error('Signup error:', error)
  //   } finally {
  //     setIsLoading(false)
  //   }
  // }

const handleFitbitConfirm = async () => {
  setShowFitbitDialog(false)
  
  const formData = form.getValues()
  
  const result = await signUp(formData.email, formData.password)
  
  if (result.success) {
    // Check if email verification is needed
    if (result.nextStep?.signUpStep === 'CONFIRM_SIGN_UP') {
      // Pass both email AND password to verification page for auto-login
      router.push(`/verify-email?email=${encodeURIComponent(formData.email)}&password=${encodeURIComponent(formData.password)}`)
    } else {
      // If no verification needed, go directly to Fitbit setup
      router.push('/onboarding/fitbit')
    }
  } else {
    // Handle error - the error will be shown via the hook's error state
    console.error('Signup failed:', result.error)
  }
}



  return (
    <Card className='w-full max-w-md'>
      <CardHeader className='space-y-1'>
        <div className='flex items-center mb-2'>
          <Button
            variant='ghost'
            size='sm'
            className='mr-2 p-0 h-auto'
            onClick={() => router.back()}
          >
            <ChevronLeft className='h-5 w-5' />
          </Button>
          <CardTitle className='text-2xl'>アカウント作成</CardTitle>
        </div>
        <CardDescription>マインドフルネス瞑想を始めましょう</CardDescription>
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
                  <FormMessage />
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
                    <Input
                      type='password'
                      placeholder='パスワードを入力'
                      disabled={isLoading}
                      {...field}
                    />
                  </FormControl>
                  <FormDescription className='text-xs'>
                    8文字以上、大文字・小文字・数字を含む
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='confirmPassword'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>パスワード（確認）</FormLabel>
                  <FormControl>
                    <Input
                      type='password'
                      placeholder='パスワードを再入力'
                      disabled={isLoading}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* 利用規約とプライバシーポリシー（埋め込み表示） */}
            <div className='space-y-4'>
              <ScrollArea className='h-48 border rounded-md p-3'>
                <TermsContent />
                <div className='mt-6'>
                  <PrivacyPolicyContent />
                </div>
              </ScrollArea>

              <FormField
                control={form.control}
                name='agreeToTerms'
                render={({ field }) => (
                  <FormItem className='flex flex-row items-start space-x-3 space-y-0'>
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        disabled={isLoading}
                      />
                    </FormControl>
                    <div className='space-y-1 leading-none'>
                      <FormLabel className='text-sm font-normal'>
                        上記の利用規約およびプライバシーポリシーに同意します
                      </FormLabel>
                      <FormMessage />
                    </div>
                  </FormItem>
                )}
              />
            </div>
            <Button type='submit' className='w-full h-12' disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                  アカウント作成中...
                </>
              ) : (
                'アカウントを作成'
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
      <CardFooter>
        <div className='w-full text-center'>
          <span className='text-sm text-muted-foreground'>
            すでにアカウントをお持ちの方は
          </span>
          <Link
            href='/login'
            className='text-sm text-secondary hover:underline ml-1'
          >
            ログイン
          </Link>
        </div>
      </CardFooter>

      {/* Fitbit準備確認ダイアログ */}
      <AlertDialog open={showFitbitDialog} onOpenChange={setShowFitbitDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <div className='w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4'>
              <Activity className='h-8 w-8 text-primary' />
            </div>
            <AlertDialogTitle className='text-center'>
              Fitbitの準備確認
            </AlertDialogTitle>
            <div className='text-center space-y-3'>
              <AlertDialogDescription>
                アカウント登録を完了する前に、以下をご確認ください：
              </AlertDialogDescription>

              <div className='bg-muted p-4 rounded-lg text-left space-y-2'>
                <div className='flex items-center space-x-2'>
                  <div className='w-2 h-2 bg-primary rounded-full' />
                  <span className='text-sm'>Fitbitデバイスが手元にある</span>
                </div>
                <div className='flex items-center space-x-2'>
                  <div className='w-2 h-2 bg-primary rounded-full' />
                  <span className='text-sm'>
                    Fitbitアカウントのログイン情報（ID・パスワード）がわかる
                  </span>
                </div>
                <div className='flex items-center space-x-2'>
                  <div className='w-2 h-2 bg-primary rounded-full' />
                  <span className='text-sm'>デバイスが正常に動作している</span>
                </div>
              </div>

              <p className='text-xs text-muted-foreground'>
                次のステップでFitbitとの連携設定を行います
              </p>
            </div>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction
              onClick={handleFitbitConfirm}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                  処理中...
                </>
              ) : (
                '準備完了、続行する'
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  )
}
