import React from 'react'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { ChevronRight, MessageCircleWarning } from 'lucide-react'
import Link from 'next/link'

const UNANSWERED_SURVEYS_COUNT = 1

export const SurveyListCard: React.FC = () => {
  if (!UNANSWERED_SURVEYS_COUNT) {
    return null
  }

  return (
    <Card className='mb-4'>
      <Link href='/survey'>
        <CardHeader>
          <CardTitle className='text-sm flex items-center gap-2'>
            <MessageCircleWarning className='h-5 w-5 text-secondary' />
            {UNANSWERED_SURVEYS_COUNT}件の未回答アンケート
            <ChevronRight className='h-5 w-5 ml-auto' />
          </CardTitle>
        </CardHeader>
      </Link>
    </Card>
  )
}
