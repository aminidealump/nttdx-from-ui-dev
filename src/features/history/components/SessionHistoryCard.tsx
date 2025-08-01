import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { format } from 'date-fns'
import { ja } from 'date-fns/locale'
import { formatDuration, MEDITATION_CATEGORIES } from '@/lib/meditation-utils'
import type { MeditationSession, MeditationMood } from '@/types/meditation'

const MOOD_EMOJIS: Record<MeditationMood, string> = {
  calm: '😌',
  focused: '🤔',
  relaxed: '😊',
  energized: '⚡',
  grateful: '🙏',
}

interface SessionHistoryCardProps {
  session: MeditationSession
}

export function SessionHistoryCard({ session }: SessionHistoryCardProps) {
  return (
    <Card>
      <CardHeader className='pb-3'>
        <div className='flex justify-between items-start'>
          <div>
            <CardTitle className='text-base'>
              {session.content?.title || '瞑想'}
            </CardTitle>
            <CardDescription className='text-xs'>
              {format(new Date(session.startedAt), 'M月d日 HH:mm', {
                locale: ja,
              })}{' '}
              • {formatDuration(session.duration)}
            </CardDescription>
          </div>
          <div className='flex items-center gap-2'>
            {session.mood && (
              <span className='text-sm'>{MOOD_EMOJIS[session.mood]}</span>
            )}
            {!session.isCompleted && (
              <span className='text-xs text-muted-foreground'>未完了</span>
            )}
          </div>
        </div>
      </CardHeader>
      {(session.notes || session.content?.category) && (
        <CardContent>
          {session.content?.category && (
            <p className='text-xs text-muted-foreground mb-1'>
              {MEDITATION_CATEGORIES[session.content.category].icon}{' '}
              {MEDITATION_CATEGORIES[session.content.category].label}
            </p>
          )}
          {session.notes && (
            <p className='text-sm text-muted-foreground'>{session.notes}</p>
          )}
        </CardContent>
      )}
    </Card>
  )
}
