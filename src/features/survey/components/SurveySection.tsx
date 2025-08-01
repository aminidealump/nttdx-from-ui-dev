import React from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import type { Section } from '../types'
import { SurveyQuestion } from './SurveyQuestion'

interface SurveySectionProps {
  section: Section
  isActive: boolean
}

export const SurveySection: React.FC<SurveySectionProps> = ({
  section,
  isActive,
}) => {
  if (!isActive) return null

  return (
    <Card className='w-full'>
      <CardHeader>
        <CardTitle className='text-xl'>{section.title}</CardTitle>
        {section.description && (
          <CardDescription>{section.description}</CardDescription>
        )}
      </CardHeader>
      <CardContent className='space-y-6'>
        {section.questions.map(question => (
          <SurveyQuestion key={question.id} question={question} />
        ))}
      </CardContent>
    </Card>
  )
}
