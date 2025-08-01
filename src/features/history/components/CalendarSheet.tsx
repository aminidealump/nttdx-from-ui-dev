import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { CalendarGrid } from '@/components/ui/calendar-grid'

interface CalendarSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  month: number
  year: number
  markedDates: Set<string>
  selectedDate: Date | undefined
  onDateClick: (date: Date) => void
}

export function CalendarSheet({
  open,
  onOpenChange,
  month,
  year,
  markedDates,
  selectedDate,
  onDateClick,
}: CalendarSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side='bottom' className='h-[400px]'>
        <SheetHeader>
          <SheetTitle>カレンダー</SheetTitle>
        </SheetHeader>
        <div className='mt-4'>
          <CalendarGrid
            month={month}
            year={year}
            markedDates={markedDates}
            selectedDate={selectedDate}
            onDateClick={date => {
              onDateClick(date)
              onOpenChange(false)
            }}
          />
        </div>
      </SheetContent>
    </Sheet>
  )
}
