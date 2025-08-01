'use client'

import React from 'react'
import { Form } from '@/components/ui/form'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Survey, SurveyResponse } from '../types'
import { useSurveyForm } from '../hooks/useSurveyForm'
import { SurveySection } from './SurveySection'
import { SurveyProgress } from './SurveyProgress'

interface SurveyFormProps {
  survey: Survey
  onSubmit: (data: SurveyResponse) => void | Promise<void>
  savedData?: Partial<SurveyResponse>
  onCancel?: () => void
}

export const SurveyForm: React.FC<SurveyFormProps> = ({
  survey,
  onSubmit,
  savedData,
  onCancel,
}) => {
  const {
    form,
    currentSectionIndex,
    totalSections,
    isFirstSection,
    isLastSection,
    isSubmitting,
    goToNextSection,
    goToPreviousSection,
    handleSubmit,
  } = useSurveyForm({ survey, onSubmit, savedData })

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit} className='space-y-6'>
        <SurveyProgress
          currentSection={currentSectionIndex}
          totalSections={totalSections}
        />

        <div className='min-h-[400px]'>
          {survey.sections.map((section, index) => (
            <SurveySection
              key={section.id}
              section={section}
              isActive={index === currentSectionIndex}
            />
          ))}
        </div>

        <div className='flex justify-between gap-4'>
          <div className='flex gap-2'>
            {onCancel && (
              <Button type='button' variant='outline' onClick={onCancel}>
                キャンセル
              </Button>
            )}
            {!isFirstSection && (
              <Button
                type='button'
                variant='outline'
                onClick={goToPreviousSection}
                disabled={isSubmitting}
              >
                <ChevronLeft className='h-4 w-4 mr-1' />
                前へ
              </Button>
            )}
          </div>

          <div className='flex gap-2'>
            {!isLastSection ? (
              <Button
                type='button'
                onClick={goToNextSection}
                disabled={isSubmitting}
              >
                次へ
                <ChevronRight className='h-4 w-4 ml-1' />
              </Button>
            ) : (
              <Button type='submit' disabled={isSubmitting}>
                {isSubmitting ? '送信中...' : '送信'}
              </Button>
            )}
          </div>
        </div>
      </form>
    </Form>
  )
}
