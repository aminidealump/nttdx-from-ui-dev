import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { MeditationCategory } from '@/types/meditation'
import { MEDITATION_CATEGORIES } from '@/lib/meditation-utils'

interface FilterSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  selectedCategory: MeditationCategory | null
  onCategoryChange: (category: MeditationCategory | null) => void
}

export function FilterSheet({
  open,
  onOpenChange,
  selectedCategory,
  onCategoryChange,
}: FilterSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side='bottom' className='h-[400px]'>
        <SheetHeader>
          <SheetTitle>フィルター</SheetTitle>
        </SheetHeader>
        <div className='mt-4 space-y-4'>
          <div>
            <h3 className='font-medium mb-2'>カテゴリ</h3>
            <div className='grid grid-cols-2 gap-2'>
              {Object.entries(MEDITATION_CATEGORIES).map(([key, value]) => (
                <Button
                  key={key}
                  variant={selectedCategory === key ? 'default' : 'outline'}
                  size='sm'
                  onClick={() =>
                    onCategoryChange(
                      selectedCategory === key
                        ? null
                        : (key as MeditationCategory)
                    )
                  }
                  className='justify-start'
                >
                  <span className='mr-2'>{value.icon}</span>
                  {value.label}
                </Button>
              ))}
            </div>
          </div>
          <Button className='w-full' onClick={() => onOpenChange(false)}>
            適用
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
