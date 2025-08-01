import { format } from 'date-fns'
import { ja } from 'date-fns/locale'

interface SelectedDateFilterProps {
  selectedDate: Date
  onClear: () => void
}

export function SelectedDateFilter({
  selectedDate,
  onClear,
}: SelectedDateFilterProps) {
  return (
    <div className='mb-4 p-3 bg-muted rounded-lg flex items-center justify-between'>
      <span className='text-sm'>
        {format(selectedDate, 'yyyy年M月d日(E)', { locale: ja })}
        の履歴
      </span>
      <button
        onClick={onClear}
        className='text-xs text-muted-foreground hover:text-foreground'
      >
        クリア
      </button>
    </div>
  )
}
