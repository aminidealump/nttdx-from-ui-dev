import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useCallback, useEffect, useState } from 'react'
import type { Survey, SurveyResponse } from '../types'
import { createSurveySchema } from '../utils/validation'
import { generateDefaultValues } from '../utils/form-generator'

interface UseSurveyFormOptions {
  survey: Survey
  onSubmit: (data: SurveyResponse) => void | Promise<void>
  savedData?: Partial<SurveyResponse>
}

export const useSurveyForm = ({
  survey,
  onSubmit,
  savedData,
}: UseSurveyFormOptions) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0)

  const defaultValues = savedData?.responses || generateDefaultValues(survey)

  const schema = createSurveySchema(
    survey,
    defaultValues as Record<string, string | string[]>
  )

  const form = useForm({
    defaultValues,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(schema) as any,
    mode: 'onChange',
  })

  const { watch } = form
  const formData = watch()

  const validateCurrentSection = useCallback(async (): Promise<boolean> => {
    const currentSection = survey.sections[currentSectionIndex]
    if (!currentSection) return true

    const fields = currentSection.questions.map(q => q.id)
    const result = await form.trigger(fields)
    return result
  }, [currentSectionIndex, survey.sections, form])

  const goToNextSection = useCallback(async () => {
    const isValid = await validateCurrentSection()
    if (!isValid) return false

    if (currentSectionIndex < survey.sections.length - 1) {
      setCurrentSectionIndex(currentSectionIndex + 1)
      return true
    }
    return false
  }, [currentSectionIndex, survey.sections.length, validateCurrentSection])

  const goToPreviousSection = useCallback(() => {
    if (currentSectionIndex > 0) {
      setCurrentSectionIndex(currentSectionIndex - 1)
      return true
    }
    return false
  }, [currentSectionIndex])

  const goToSection = useCallback(
    (index: number) => {
      if (index >= 0 && index < survey.sections.length) {
        setCurrentSectionIndex(index)
      }
    },
    [survey.sections.length]
  )

  const handleSubmit = form.handleSubmit(async data => {
    setIsSubmitting(true)
    try {
      const response: SurveyResponse = {
        surveyId: survey.id,
        userId: '', // This should be set by the parent component
        responses: data as Record<string, string | string[]>,
        startedAt: savedData?.startedAt || new Date(),
        completedAt: new Date(),
      }
      await onSubmit(response)
    } finally {
      setIsSubmitting(false)
    }
  })

  const saveProgress = useCallback(() => {
    const data: Partial<SurveyResponse> = {
      surveyId: survey.id,
      responses: formData,
      startedAt: savedData?.startedAt || new Date(),
    }
    // Save to localStorage or API
    localStorage.setItem(`survey_${survey.id}_draft`, JSON.stringify(data))
  }, [survey.id, formData, savedData?.startedAt])

  // Auto-save every 30 seconds
  useEffect(() => {
    const interval = setInterval(saveProgress, 30000)
    return () => clearInterval(interval)
  }, [saveProgress])

  return {
    form,
    currentSectionIndex,
    currentSection: survey.sections[currentSectionIndex],
    totalSections: survey.sections.length,
    isFirstSection: currentSectionIndex === 0,
    isLastSection: currentSectionIndex === survey.sections.length - 1,
    isSubmitting,
    goToNextSection,
    goToPreviousSection,
    goToSection,
    handleSubmit,
    saveProgress,
  }
}
