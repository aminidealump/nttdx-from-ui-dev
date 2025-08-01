'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ClipboardList, Clock, CheckCircle2, AlertCircle } from 'lucide-react'
import Link from 'next/link'

interface Survey {
  id: string
  title: string
  description: string
  status: 'not_started' | 'in_progress' | 'completed'
  dueDate?: string
  completedDate?: string
  questions: number
  estimatedTime: number
}

const surveys: Survey[] = [
  {
    id: 'before_seminar',
    title: 'セミナー前アンケート',
    description: 'セミナー参加前の状態を確認するアンケートです',
    status: 'completed',
    completedDate: '2024-01-10',
    questions: 10,
    estimatedTime: 5,
  },
  {
    id: 'after_seminar',
    title: 'セミナー後アンケート',
    description: 'セミナー参加後の感想と理解度を確認するアンケートです',
    status: 'not_started',
    dueDate: '2024-01-31',
    questions: 8,
    estimatedTime: 5,
  },
  {
    id: 'life_and_sleep_survey_1',
    title: '初回アンケート',
    description: '日常生活と睡眠の質に関するアンケートです',
    status: 'not_started',
    questions: 15,
    estimatedTime: 10,
  },
  {
    id: 'life_and_sleep_survey_2',
    title: 'フォローアップアンケート',
    description: '生活習慣の変化を確認するフォローアップアンケートです',
    status: 'not_started',
    questions: 15,
    estimatedTime: 10,
  },
  {
    id: 'daily',
    title: '日々のアンケート',
    description: '毎日の心身の状態を記録する簡単なアンケートです',
    status: 'in_progress',
    questions: 5,
    estimatedTime: 2,
  },
]

export default function SurveyListPage() {
  const [filter, setFilter] = useState<
    'all' | 'not_started' | 'in_progress' | 'completed'
  >('all')

  const filteredSurveys = surveys.filter(survey => {
    if (filter === 'all') return true
    return survey.status === filter
  })

  const getStatusBadge = (status: Survey['status']) => {
    switch (status) {
      case 'not_started':
        return <Badge variant='secondary'>未開始</Badge>
      case 'in_progress':
        return <Badge variant='default'>進行中</Badge>
      case 'completed':
        return (
          <Badge variant='outline' className='text-green-600 border-green-600'>
            完了
          </Badge>
        )
    }
  }

  const getStatusIcon = (status: Survey['status']) => {
    switch (status) {
      case 'not_started':
        return <AlertCircle className='h-5 w-5 text-muted-foreground' />
      case 'in_progress':
        return <Clock className='h-5 w-5 text-primary' />
      case 'completed':
        return <CheckCircle2 className='h-5 w-5 text-green-600' />
    }
  }

  return (
    <div className='container max-w-4xl mx-auto p-4 pb-20'>
      <div className='mb-6'>
        <h1 className='text-2xl font-bold mb-2'>アンケート一覧</h1>
        <p className='text-muted-foreground'>各種アンケートにご回答ください</p>
      </div>

      <div className='flex gap-2 mb-6 overflow-x-auto pb-2'>
        <Button
          variant={filter === 'all' ? 'default' : 'outline'}
          size='sm'
          onClick={() => setFilter('all')}
        >
          すべて
        </Button>
        <Button
          variant={filter === 'not_started' ? 'default' : 'outline'}
          size='sm'
          onClick={() => setFilter('not_started')}
        >
          未開始
        </Button>
        <Button
          variant={filter === 'in_progress' ? 'default' : 'outline'}
          size='sm'
          onClick={() => setFilter('in_progress')}
        >
          進行中
        </Button>
        <Button
          variant={filter === 'completed' ? 'default' : 'outline'}
          size='sm'
          onClick={() => setFilter('completed')}
        >
          完了
        </Button>
      </div>

      <div className='space-y-4'>
        {filteredSurveys.map(survey => (
          <Card key={survey.id} className='hover:shadow-lg transition-shadow'>
            <CardHeader className='pb-3'>
              <div className='flex items-start justify-between'>
                <div className='flex items-start gap-3'>
                  {getStatusIcon(survey.status)}
                  <div>
                    <CardTitle className='text-lg'>{survey.title}</CardTitle>
                    <p className='text-sm text-muted-foreground mt-1'>
                      {survey.description}
                    </p>
                  </div>
                </div>
                {getStatusBadge(survey.status)}
              </div>
            </CardHeader>
            <CardContent>
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-4 text-sm text-muted-foreground'>
                  <div className='flex items-center gap-1'>
                    <ClipboardList className='h-4 w-4' />
                    <span>{survey.questions}問</span>
                  </div>
                  <div className='flex items-center gap-1'>
                    <Clock className='h-4 w-4' />
                    <span>約{survey.estimatedTime}分</span>
                  </div>
                  {survey.dueDate && (
                    <div className='text-orange-600'>
                      期限: {survey.dueDate}
                    </div>
                  )}
                  {survey.completedDate && (
                    <div className='text-green-600'>
                      完了: {survey.completedDate}
                    </div>
                  )}
                </div>
                {survey.status !== 'completed' && (
                  <Link href={`/survey/${survey.id}`}>
                    <Button size='sm'>
                      {survey.status === 'in_progress' ? '続ける' : '開始する'}
                    </Button>
                  </Link>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
