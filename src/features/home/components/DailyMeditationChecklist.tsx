import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Moon, Sun, Sunrise, Sunset } from 'lucide-react'

const MEDITATION_SESSIONS = [
  { id: 'morning', label: '朝の瞑想', icon: Sunrise },
  { id: 'afternoon', label: '昼の深呼吸', icon: Sun },
  { id: 'evening', label: '夜の深呼吸', icon: Sunset },
  { id: 'bedtime', label: '就寝前の瞑想', icon: Moon },
]

interface DailyMeditationChecklistProps {
  completedSessions: string[]
  formatDate: (date: Date) => string
}

export function DailyMeditationChecklist({
  completedSessions,
  formatDate,
}: DailyMeditationChecklistProps) {
  return (
    <Card className='mb-4'>
      <CardHeader>
        <CardTitle className='text-lg'>
          {formatDate(new Date())}の瞑想
        </CardTitle>
        <CardDescription className='text-sm'>
          {completedSessions.length}/4回完了 • 瞑想を行うと自動的に記録されます
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className='space-y-3'>
          {/* 瞑想を実行すると自動的にチェックがつきます */}
          {MEDITATION_SESSIONS.map(session => {
            const Icon = session.icon
            const isCompleted = completedSessions.includes(session.id)

            return (
              <div
                key={session.id}
                className='flex items-center space-x-3 p-3 rounded-lg bg-muted/50'
              >
                <Checkbox
                  id={session.id}
                  checked={isCompleted}
                  disabled
                  className='h-5 w-5 data-[state=checked]:bg-primary data-[state=checked]:border-primary'
                />
                <Icon
                  className={`h-5 w-5 ${isCompleted ? 'text-primary' : 'text-muted-foreground'}`}
                />
                <span
                  className={`flex-1 text-sm ${
                    isCompleted ? 'text-foreground' : 'text-muted-foreground'
                  }`}
                >
                  {session.label}
                </span>
                {isCompleted && (
                  <span className='text-xs text-primary'>完了</span>
                )}
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
