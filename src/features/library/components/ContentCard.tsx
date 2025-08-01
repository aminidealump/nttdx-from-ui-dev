import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Clock } from 'lucide-react'
import { MeditationContent } from '@/types/meditation'
import {
  MEDITATION_CATEGORIES,
  MEDITATION_LEVELS,
  formatShortDuration,
} from '@/lib/meditation-utils'

interface ContentCardProps {
  content: MeditationContent
  onClick: (content: MeditationContent) => void
}

export function ContentCard({ content, onClick }: ContentCardProps) {
  return (
    <Card
      className='cursor-pointer hover:bg-muted/50 transition-colors'
      onClick={() => onClick(content)}
    >
      <CardHeader>
        <CardTitle className='text-base'>{content.title}</CardTitle>
        <CardDescription className='flex items-center gap-2'>
          <Clock className='h-3 w-3' />
          {formatShortDuration(content.duration)} •{' '}
          {MEDITATION_LEVELS[content.level].label}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className='text-sm text-muted-foreground mb-2'>
          {content.description}
        </p>
        <div className='flex items-center gap-2'>
          <span className='text-xs'>
            {MEDITATION_CATEGORIES[content.category].icon}
          </span>
          <span className='text-xs text-muted-foreground'>
            {MEDITATION_CATEGORIES[content.category].label}
          </span>
          {content.playCount && content.playCount > 0 && (
            <span className='text-xs text-muted-foreground ml-auto'>
              {content.playCount}回再生
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
