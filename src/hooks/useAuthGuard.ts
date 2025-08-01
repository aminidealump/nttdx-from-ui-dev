// hooks/useAuthGuard.ts
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { getCurrentUser } from 'aws-amplify/auth'

export function useAuthGuard(redirectTo: string = '/login', requireAuth: boolean = true) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    checkAuthStatus()
  }, [])

  const checkAuthStatus = async () => {
    try {
      const currentUser = await getCurrentUser()
      setUser(currentUser)
      setIsAuthenticated(true)
      
      // If user is authenticated but this is a page that requires NO auth (like login)
      if (!requireAuth) {
        console.log('User is authenticated, redirecting from public page...')
        router.push('/home') // Redirect authenticated users away from login page
        return
      }
      
    } catch (error) {
      console.log('User not authenticated:', error)
      setIsAuthenticated(false)
      setUser(null)
      
      // If user is NOT authenticated but this is a protected page
      if (requireAuth) {
        console.log('User not authenticated, redirecting to login...')
        router.push(redirectTo)
        return
      }
      
    } finally {
      setIsLoading(false)
    }
  }

  return {
    isAuthenticated,
    isLoading,
    user,
    checkAuthStatus
  }
}