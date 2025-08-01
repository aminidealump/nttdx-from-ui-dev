import { Button } from '@/components/ui/button'
import { Tag } from 'lucide-react'
import { MeditationCategory } from '@/types/meditation'
import { MEDITATION_CATEGORIES } from '@/lib/meditation-utils'

interface CategoryFilterProps {
  selectedCategory: MeditationCategory | null
  onClearCategory: () => void
}

export function CategoryFilter({
  selectedCategory,
  onClearCategory,
}: CategoryFilterProps) {
  if (!selectedCategory) return null

  return (
    <div className='mb-4 flex items-center gap-2'>
      <Tag className='h-4 w-4' />
      <span className='text-sm'>
        カテゴリ: {MEDITATION_CATEGORIES[selectedCategory].label}
      </span>
      <Button
        variant='ghost'
        size='sm'
        onClick={onClearCategory}
        className='ml-auto h-6 px-2'
      >
        クリア
      </Button>
    </div>
  )
}
