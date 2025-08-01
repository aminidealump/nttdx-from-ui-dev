import type { Survey, SurveyScore, ScoringType } from '../types'

export const calculateSurveyScores = (
  survey: Survey,
  responses: Record<string, string | string[]>
): Record<string, SurveyScore> => {
  const scoresByType: Record<
    string,
    { score: number; maxScore: number; questions: number }
  > = {}

  survey.sections.forEach(section => {
    section.questions.forEach(question => {
      if (question.scoring && question.type === 'single-choice') {
        const { type, reverse } = question.scoring
        const response = responses[question.id] as string

        if (response) {
          const rawScore = parseInt(response, 10)
          const score = reverse ? reverseScore(type, rawScore) : rawScore

          if (!scoresByType[type]) {
            scoresByType[type] = { score: 0, maxScore: 0, questions: 0 }
          }

          scoresByType[type].score += score
          scoresByType[type].maxScore += getMaxScore(type)
          scoresByType[type].questions += 1
        }
      }
    })
  })

  const scores: Record<string, SurveyScore> = {}

  Object.entries(scoresByType).forEach(([type, data]) => {
    scores[type] = {
      type: type as ScoringType,
      score: data.score,
      maxScore: data.maxScore,
      interpretation: getInterpretation(
        type as ScoringType,
        data.score,
        data.questions
      ),
    }
  })

  return scores
}

const reverseScore = (type: string, score: number): number => {
  switch (type) {
    case 'pss10':
      return 4 - score
    case 'maas':
      return 6 - score + 1
    default:
      return score
  }
}

const getMaxScore = (type: string): number => {
  switch (type) {
    case 'pss10':
      return 4
    case 'who5':
      return 5
    case 'gad7':
      return 3
    case 'maas':
      return 6
    default:
      return 0
  }
}

const getInterpretation = (
  type: 'pss10' | 'who5' | 'gad7' | 'maas',
  score: number,
  questions: number
): string => {
  const avgScore = score / questions

  switch (type) {
    case 'pss10':
      if (score <= 13) return '低ストレス'
      if (score <= 26) return '中程度のストレス'
      return '高ストレス'

    case 'who5':
      const percentage = (score / (questions * 5)) * 100
      if (percentage >= 70) return '良好な精神的健康状態'
      if (percentage >= 50) return 'やや低下した精神的健康状態'
      return '精神的健康状態の低下が懸念されます'

    case 'gad7':
      if (score <= 4) return '不安症状なし'
      if (score <= 9) return '軽度の不安症状'
      if (score <= 14) return '中等度の不安症状'
      return '重度の不安症状'

    case 'maas':
      if (avgScore >= 4.5) return '高いマインドフルネス'
      if (avgScore >= 3) return '中程度のマインドフルネス'
      return '低いマインドフルネス'

    default:
      return ''
  }
}
