export type TimeOfDay = 'day' | 'night'

export interface StressCheckData {
  stressCount: number
  breathingCount: number
  meditationCount: number
}

export interface StressCheckRecord {
  date: Date
  timeOfDay: TimeOfDay
  data: StressCheckData
}

export interface DailyStressCheckData {
  day: StressCheckData
  night: StressCheckData
}

export interface StressCheckProps {
  value: DailyStressCheckData
  onChange: (data: DailyStressCheckData) => void
  selectedDate: Date
}
