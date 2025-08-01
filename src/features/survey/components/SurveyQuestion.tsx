import React from 'react'
import type { Question } from '../types'
import { SingleChoiceQuestion } from './SingleChoiceQuestion'
import { MultipleChoiceQuestion } from './MultipleChoiceQuestion'
import { TextQuestion } from './TextQuestion'

interface SurveyQuestionProps {
  question: Question
}

export const SurveyQuestion: React.FC<SurveyQuestionProps> = ({ question }) => {
  switch (question.type) {
    case 'single-choice':
      return <SingleChoiceQuestion question={question} />
    case 'multiple-choice':
      return <MultipleChoiceQuestion question={question} />
    case 'text':
      return <TextQuestion question={question} />
    default:
      return null
  }
}
