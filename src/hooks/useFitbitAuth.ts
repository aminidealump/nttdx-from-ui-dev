// hooks/useFitbitAuth.ts - Fixed version
import { useState, useEffect } from 'react'

interface FitbitUserData {
  user: {
    encodedId: string
    displayName: string
    fullName: string
    avatar: string
    memberSince: string
  }
}

interface FitbitConnectionStatus {
  isConnected: boolean
  userData: FitbitUserData | null
  lastSync: Date | null
  deviceName: string | null
}

export function useFitbitAuth() {
  const [connectionStatus, setConnectionStatus] = useState<FitbitConnectionStatus>({
    isConnected: false,
    userData: null,
    lastSync: null,
    deviceName: null
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Check Fitbit connection status on mount
  useEffect(() => {
    checkFitbitConnection()
  }, [])

  // Generate random state for security
  const generateRandomState = () => {
    return Math.random().toString(36).substring(2, 15) + 
           Math.random().toString(36).substring(2, 15)
  }

  // Generate OAuth2 authorization URL
  const generateAuthUrl = () => {
    // Generate and store state
    const state = generateRandomState()
    sessionStorage.setItem('fitbit_oauth_state', state)
    
    const params = new URLSearchParams({
      response_type: 'code',
      client_id: process.env.NEXT_PUBLIC_FITBIT_CLIENT_ID!,
      redirect_uri: process.env.NEXT_PUBLIC_FITBIT_REDIRECT_URI!,
      scope: 'activity heartrate location nutrition profile settings sleep social weight',
      state: state
    })

    const authUrl = `${process.env.NEXT_PUBLIC_FITBIT_AUTH_URL}?${params.toString()}`
    console.log('Generated auth URL:', authUrl)
    console.log('Stored state:', state)
    
    return authUrl
  }

  // Start Fitbit OAuth flow
  const connectFitbit = () => {
    setIsLoading(true)
    setError(null)
    
    try {
      const authUrl = generateAuthUrl()
      
      console.log('Redirecting to Fitbit OAuth...')
      
      // Redirect to Fitbit authorization
      window.location.href = authUrl
    } catch (err: any) {
      console.error('Error starting Fitbit OAuth:', err)
      setError('Fitbit連携の開始に失敗しました')
      setIsLoading(false)
    }
  }

  // Check current Fitbit connection status
  const checkFitbitConnection = async () => {
    try {
      // Check if we have stored Fitbit tokens
      const accessToken = localStorage.getItem('fitbit_access_token')
      const userDataString = localStorage.getItem('fitbit_user_data')
      
      console.log('Checking Fitbit connection...', { accessToken: !!accessToken, userData: !!userDataString })
      
      if (accessToken && userDataString) {
        // Parse stored user data
        const userData = JSON.parse(userDataString)
        
        setConnectionStatus({
          isConnected: true,
          userData,
          lastSync: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
          deviceName: 'Fitbit Charge 5'
        })
        
        console.log('Fitbit connection found:', userData)
      } else {
        setConnectionStatus({
          isConnected: false,
          userData: null,
          lastSync: null,
          deviceName: null
        })
        
        console.log('No Fitbit connection found')
      }
    } catch (error) {
      console.error('Error checking Fitbit connection:', error)
      clearFitbitTokens()
    }
  }

  // Disconnect Fitbit
  const disconnectFitbit = async () => {
    setIsLoading(true)
    setError(null)
    
    try {
      console.log('Disconnecting Fitbit...')
      
      // Clear local tokens
      clearFitbitTokens()
      
      // Update connection status
      setConnectionStatus({
        isConnected: false,
        userData: null,
        lastSync: null,
        deviceName: null
      })
      
      console.log('Fitbit disconnected successfully')
      
    } catch (err: any) {
      setError('Fitbit連携の解除に失敗しました')
    } finally {
      setIsLoading(false)
    }
  }

  // Clear Fitbit tokens from storage
  const clearFitbitTokens = () => {
    localStorage.removeItem('fitbit_access_token')
    localStorage.removeItem('fitbit_refresh_token')
    localStorage.removeItem('fitbit_user_data')
    sessionStorage.removeItem('fitbit_oauth_state')
  }

  // Sync Fitbit data manually
  const syncFitbitData = async () => {
    setIsLoading(true)
    setError(null)
    
    try {
      const accessToken = localStorage.getItem('fitbit_access_token')
      
      if (!accessToken) {
        throw new Error('Fitbit access token not found')
      }
      
      console.log('Syncing Fitbit data...')
      
      // Simulate sync process
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Update last sync time
      setConnectionStatus(prev => ({
        ...prev,
        lastSync: new Date()
      }))
      
      console.log('Fitbit data synced successfully')
      
    } catch (err: any) {
      setError('データの同期に失敗しました')
    } finally {
      setIsLoading(false)
    }
  }

  return {
    connectionStatus,
    isLoading,
    error,
    connectFitbit,
    disconnectFitbit,
    syncFitbitData,
    checkFitbitConnection
  }
}