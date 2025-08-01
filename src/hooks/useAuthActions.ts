// hooks/useAuthActions.ts - Updated version with login
import { useState } from 'react'
import { signUp, confirmSignUp, resendSignUpCode, signIn, signOut } from 'aws-amplify/auth'

export function useAuthActions() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSignUp = async (email: string, password: string) => {
    setIsLoading(true)
    setError(null)

    try {
      const result = await signUp({
        username: email,
        password: password,
        options: {
          userAttributes: {
            email: email,
          },
        },
      })

      return {
        success: true,
        nextStep: result.nextStep,
        userId: result.userId,
      }
    } catch (err: any) {
      console.error('SignUp error:', err)
      let errorMessage = 'サインアップに失敗しました'
      
      if (err.name === 'UsernameExistsException') {
        errorMessage = 'このメールアドレスは既に登録されています'
      } else if (err.name === 'InvalidPasswordException') {
        errorMessage = 'パスワードの形式が正しくありません'
      } else if (err.name === 'InvalidParameterException') {
        errorMessage = '入力内容に問題があります'
      } else if (err.message) {
        errorMessage = err.message
      }
      
      setError(errorMessage)
      return {
        success: false,
        error: errorMessage,
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleSignIn = async (email: string, password: string) => {
    setIsLoading(true)
    setError(null)

    try {
      const result = await signIn({
        username: email,
        password: password,
      })

      return {
        success: true,
        nextStep: result.nextStep,
        isSignedIn: result.isSignedIn,
      }
    } catch (err: any) {
      console.error('SignIn error:', err)
      let errorMessage = 'ログインに失敗しました'
      
      if (err.name === 'NotAuthorizedException') {
        errorMessage = 'メールアドレスまたはパスワードが正しくありません'
      } else if (err.name === 'UserNotConfirmedException') {
        errorMessage = 'メール認証が完了していません'
      } else if (err.name === 'UserNotFoundException') {
        errorMessage = 'アカウントが見つかりません'
      } else if (err.name === 'TooManyRequestsException') {
        errorMessage = 'ログイン試行回数が上限に達しました。しばらく待ってから再試行してください'
      } else if (err.message) {
        errorMessage = err.message
      }
      
      setError(errorMessage)
      return {
        success: false,
        error: errorMessage,
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleSignOut = async () => {
    setIsLoading(true)
    setError(null)

    try {
      await signOut()
      return { success: true }
    } catch (err: any) {
      console.error('SignOut error:', err)
      const errorMessage = err.message || 'ログアウトに失敗しました'
      setError(errorMessage)
      return {
        success: false,
        error: errorMessage,
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleConfirmSignUp = async (email: string, code: string) => {
    setIsLoading(true)
    setError(null)

    try {
      await confirmSignUp({
        username: email,
        confirmationCode: code,
      })

      return { success: true }
    } catch (err: any) {
      console.error('Confirm SignUp error:', err)
      let errorMessage = '確認に失敗しました'
      
      if (err.name === 'CodeMismatchException') {
        errorMessage = '確認コードが正しくありません'
      } else if (err.name === 'ExpiredCodeException') {
        errorMessage = '確認コードの有効期限が切れています'
      } else if (err.name === 'LimitExceededException') {
        errorMessage = '試行回数が上限に達しました。しばらく待ってから再試行してください'
      } else if (err.message) {
        errorMessage = err.message
      }
      
      setError(errorMessage)
      return {
        success: false,
        error: errorMessage,
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendCode = async (email: string) => {
    setIsLoading(true)
    setError(null)

    try {
      await resendSignUpCode({
        username: email,
      })

      return { success: true }
    } catch (err: any) {
      console.error('Resend code error:', err)
      let errorMessage = 'コードの再送信に失敗しました'
      
      if (err.name === 'LimitExceededException') {
        errorMessage = '再送信の回数制限に達しました。しばらく待ってから再試行してください'
      } else if (err.name === 'InvalidParameterException') {
        errorMessage = 'ユーザーが見つかりません'
      } else if (err.message) {
        errorMessage = err.message
      }
      
      setError(errorMessage)
      return {
        success: false,
        error: errorMessage,
      }
    } finally {
      setIsLoading(false)
    }
  }

  return {
    isLoading,
    error,
    signUp: handleSignUp,
    signIn: handleSignIn,
    signOut: handleSignOut,
    confirmSignUp: handleConfirmSignUp,
    resendCode: handleResendCode,
  }
}