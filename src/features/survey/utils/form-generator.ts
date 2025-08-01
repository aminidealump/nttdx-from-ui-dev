import type { Survey, Question } from '../types'

export const generateDefaultValues = (
  survey: Survey
): Record<string, string | string[]> => {
  const defaultValues: Record<string, string | string[]> = {}

  survey.sections.forEach(section => {
    section.questions.forEach(question => {
      defaultValues[question.id] = getQuestionDefaultValue(question)
    })
  })

  return defaultValues
}

const getQuestionDefaultValue = (question: Question): string | string[] => {
  switch (question.type) {
    case 'single-choice':
      return ''
    case 'multiple-choice':
      return []
    case 'text':
      return ''
    default:
      return ''
  }
}

export const getAllQuestions = (survey: Survey): Question[] => {
  return survey.sections.flatMap(section => section.questions)
}

export const getQuestionById = (
  survey: Survey,
  questionId: string
): Question | undefined => {
  return getAllQuestions(survey).find(q => q.id === questionId)
}

export const getSectionProgress = (
  survey: Survey,
  sectionId: string,
  responses: Record<string, string | string[]>
): { completed: number; total: number } => {
  const section = survey.sections.find(s => s.id === sectionId)
  if (!section) return { completed: 0, total: 0 }

  const completed = section.questions.filter(question => {
    const response = responses[question.id]
    if (question.type === 'multiple-choice') {
      return Array.isArray(response) && response.length > 0
    }
    return response && response !== ''
  }).length

  return { completed, total: section.questions.length }
}

export const getTotalProgress = (
  survey: Survey,
  responses: Record<string, string | string[]>
): { completed: number; total: number } => {
  let completed = 0
  let total = 0

  survey.sections.forEach(section => {
    const sectionProgress = getSectionProgress(survey, section.id, responses)
    completed += sectionProgress.completed
    total += sectionProgress.total
  })

  return { completed, total }
}
