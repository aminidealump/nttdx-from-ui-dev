// hooks/useFitbitData.ts
import { useState, useEffect } from 'react'

export interface FitbitDailyData {
  steps: number
  sleepHours: number
  activeMinutes: number
  heartRate?: {
    average: number
    resting: number
  }
  distance?: number
  calories?: number
  isConnected: boolean
  lastSync?: Date
}

export function useFitbitData() {
  const [data, setData] = useState<FitbitDailyData>({
    steps: 0,
    sleepHours: 0,
    activeMinutes: 0,
    isConnected: false
  })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchFitbitData()
  }, [])

  const fetchFitbitData = async () => {
    setIsLoading(true)
    setError(null)

    try {
      // Check if user is connected to Fitbit
      const accessToken = localStorage.getItem('fitbit_access_token')
      
      if (!accessToken) {
        // User not connected - show default/mock data
        setData({
          steps: 0,
          sleepHours: 0,
          activeMinutes: 0,
          isConnected: false
        })
        return
      }

      // User is connected - fetch real data (simulated for now)
      console.log('Fetching Fitbit data...')
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // In a real app, you would call your backend API here
      // const response = await fetch('/api/fitbit/daily-summary', {
      //   headers: { Authorization: `Bearer ${accessToken}` }
      // })
      
      // For now, we'll simulate realistic data
      const mockRealData = generateRealisticFitbitData()
      
      setData({
        ...mockRealData,
        isConnected: true,
        lastSync: new Date()
      })

    } catch (err: any) {
      console.error('Error fetching Fitbit data:', err)
      setError('Fitbitデータの取得に失敗しました')
      
      // Fallback to disconnected state
      setData({
        steps: 0,
        sleepHours: 0,
        activeMinutes: 0,
        isConnected: false
      })
    } finally {
      setIsLoading(false)
    }
  }

  // Generate realistic Fitbit data for demo
  const generateRealisticFitbitData = (): Omit<FitbitDailyData, 'isConnected' | 'lastSync'> => {
    const now = new Date()
    const hour = now.getHours()
    
    // Generate data based on time of day for realism
    const baseSteps = Math.floor(Math.random() * 5000) + 3000
    const timeMultiplier = Math.min(hour / 20, 1) // Steps accumulate throughout the day
    
    return {
      steps: Math.floor(baseSteps * timeMultiplier),
      sleepHours: Number((Math.random() * 2 + 6.5).toFixed(1)), // 6.5-8.5 hours
      activeMinutes: Math.floor(Math.random() * 40 + 20), // 20-60 minutes
      heartRate: {
        average: Math.floor(Math.random() * 20 + 70), // 70-90 bpm
        resting: Math.floor(Math.random() * 10 + 55)   // 55-65 bpm
      },
      distance: Number((baseSteps * timeMultiplier * 0.0008).toFixed(2)), // km
      calories: Math.floor(baseSteps * timeMultiplier * 0.04 + 1200) // calories
    }
  }

  // Manual refresh function
  const refreshData = async () => {
    await fetchFitbitData()
  }

  // Check connection status
  const checkConnection = () => {
    const accessToken = localStorage.getItem('fitbit_access_token')
    return !!accessToken
  }

  return {
    data,
    isLoading,
    error,
    refreshData,
    isConnected: checkConnection()
  }
}