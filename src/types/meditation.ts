export type MeditationLevel = 'beginner' | 'intermediate' | 'advanced'
export type MeditationCategory =
  | 'mindfulness'
  | 'breathing'
  | 'body-scan'
  | 'visualization'
  | 'loving-kindness'
  | 'sleep'
export type MeditationMood =
  | 'calm'
  | 'focused'
  | 'relaxed'
  | 'energized'
  | 'grateful'

export interface MeditationContent {
  id: string
  title: string
  description: string
  duration: number // in seconds
  level: MeditationLevel
  category: MeditationCategory
  tags: string[]
  audioUrl: string
  thumbnailUrl?: string
  isFavorite?: boolean
  playCount?: number
  createdAt: Date
  updatedAt: Date
}

export interface MeditationSession {
  id: string
  contentId: string
  content?: MeditationContent // populated when needed
  startedAt: Date
  completedAt?: Date
  duration: number // actual duration in seconds
  isCompleted: boolean
  mood?: MeditationMood
  stressLevel?: number // 1-5
  sleepQuality?: number // 1-5
  notes?: string
}

// Alias for backward compatibility
export type MeditationHistory = MeditationSession

export interface MeditationStats {
  totalSessions: number
  totalDuration: number // in seconds
  currentStreak: number
  longestStreak: number
  lastSessionDate?: Date
  favoriteCategory: MeditationCategory | null
  averageSessionDuration: number
  completionRate: number // percentage
}

export interface DailyStats {
  date: Date
  sessionsCount: number
  totalDuration: number
  completed: boolean
}

export interface WeeklyStats {
  weekStart: Date
  weekEnd: Date
  dailyStats: DailyStats[]
  totalSessions: number
  totalDuration: number
  activeDays: number
}

export interface MonthlyStats {
  month: number
  year: number
  totalSessions: number
  totalDuration: number
  activeDays: number
  completionRate: number
  dailyStats: DailyStats[]
}
