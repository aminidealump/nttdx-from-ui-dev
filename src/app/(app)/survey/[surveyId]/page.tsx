'use client'

import { useRouter, useParams } from 'next/navigation'
import { ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SurveyForm } from '@/features/survey/components/SurveyForm'
import { surveys } from '@/features/survey/data'
import type { SurveyResponse } from '@/features/survey/types'
import { calculateSurveyScores } from '@/features/survey/utils/scoring'
import { useEffect, useState } from 'react'

export default function SurveyPage() {
  const router = useRouter()
  const params = useParams()
  const surveyId = params.surveyId as string
  const survey = surveys[surveyId]
  const [savedData, setSavedData] = useState<Partial<SurveyResponse>>()

  useEffect(() => {
    // Load saved draft from localStorage
    const draft = localStorage.getItem(`survey_${surveyId}_draft`)
    if (draft) {
      setSavedData(JSON.parse(draft))
    }
  }, [surveyId])

  if (!survey) {
    return (
      <div className='flex-1 flex flex-col items-center justify-center p-4'>
        <p className='text-muted-foreground mb-4'>
          アンケートが見つかりませんでした
        </p>
        <Button onClick={() => router.push('/home')}>ホームに戻る</Button>
      </div>
    )
  }

  const handleSubmit = async (data: SurveyResponse) => {
    try {
      // Calculate scores if applicable
      const scores = calculateSurveyScores(survey, data.responses)

      // TODO: Save to API
      console.log('Survey Response:', data)
      console.log('Scores:', scores)

      // Clear draft
      localStorage.removeItem(`survey_${surveyId}_draft`)

      // Show success message and redirect
      alert('アンケートを送信しました')
      router.push('/home')
    } catch (error) {
      console.error('Failed to submit survey:', error)
      alert('送信に失敗しました。もう一度お試しください。')
    }
  }

  const handleCancel = () => {
    if (confirm('入力内容は保存されません。よろしいですか？')) {
      router.push('/home')
    }
  }

  return (
    <div className='flex-1 flex flex-col'>
      {/* Header */}
      <div className='flex items-center gap-4 p-4 border-b'>
        <Button
          variant='ghost'
          size='icon'
          onClick={() => router.push('/home')}
        >
          <ChevronLeft className='h-5 w-5' />
        </Button>
        <div className='flex-1'>
          <h1 className='text-lg font-semibold'>{survey.title}</h1>
          <p className='text-sm text-muted-foreground line-clamp-1'>
            {survey.description}
          </p>
        </div>
      </div>

      {/* Form */}
      <div className='flex-1 overflow-y-auto p-4 pb-20'>
        <div className='max-w-3xl mx-auto'>
          <div className='mb-6'>
            <p className='text-sm text-muted-foreground'>
              {survey.description}
            </p>
          </div>
          <SurveyForm
            survey={survey}
            onSubmit={handleSubmit}
            savedData={savedData}
            onCancel={handleCancel}
          />
        </div>
      </div>
    </div>
  )
}
