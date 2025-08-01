import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface SearchSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  searchQuery: string
  onSearchQueryChange: (query: string) => void
}

export function SearchSheet({
  open,
  onOpenChange,
  searchQuery,
  onSearchQueryChange,
}: SearchSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side='bottom' className='h-[300px]'>
        <SheetHeader>
          <SheetTitle>瞑想を検索</SheetTitle>
        </SheetHeader>
        <div className='mt-4 space-y-4'>
          <Input
            placeholder='キーワードを入力...'
            value={searchQuery}
            onChange={e => onSearchQueryChange(e.target.value)}
            className='w-full'
          />
          <Button className='w-full' onClick={() => onOpenChange(false)}>
            検索
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
