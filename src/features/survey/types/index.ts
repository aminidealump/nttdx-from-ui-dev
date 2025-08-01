export type QuestionType = 'single-choice' | 'multiple-choice' | 'text'

export type ScoringType = 'pss10' | 'who5' | 'gad7' | 'maas'

export interface Option {
  value: string
  label: string
}

export interface ValidationRule {
  minLength?: number
  maxLength?: number
  exclusiveOption?: string
  conditionalRequired?: {
    condition: {
      field: string
      operator: 'equals' | 'notEquals'
      value: string
    }
    message: string
  }
  messages?: Record<string, string>
}

export interface Scoring {
  type: ScoringType
  reverse?: boolean
}

export interface Question {
  id: string
  type: QuestionType
  question: string
  required: boolean
  hint?: string
  options?: Option[]
  validation?: ValidationRule
  scoring?: Scoring
}

export interface Section {
  id: string
  title: string
  description?: string
  questions: Question[]
}

export interface Survey {
  id: string
  title: string
  description: string
  sections: Section[]
}

export interface SurveyResponse {
  surveyId: string
  userId: string
  responses: Record<string, string | string[]>
  startedAt: Date
  completedAt?: Date
}

export interface SurveyScore {
  type: ScoringType
  score: number
  maxScore: number
  interpretation?: string
}
