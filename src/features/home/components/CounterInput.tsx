import { Button } from '@/components/ui/button'
import { Minus, Plus } from 'lucide-react'

interface CounterInputProps {
  label: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  quickValues?: number[]
}

export function CounterInput({
  label,
  value,
  onChange,
  min = 0,
  max = 99,
  quickValues = [0, 1, 3, 5, 10],
}: CounterInputProps) {
  const handleIncrement = () => {
    if (value < max) {
      onChange(value + 1)
    }
  }

  const handleDecrement = () => {
    if (value > min) {
      onChange(value - 1)
    }
  }

  const handleQuickSelect = (quickValue: number) => {
    if (quickValue >= min && quickValue <= max) {
      onChange(quickValue)
    }
  }

  return (
    <div className='bg-muted p-4 rounded-lg'>
      <label className='text-sm font-medium mb-3 block'>{label}</label>

      <div className='flex items-center justify-center gap-4'>
        <Button
          type='button'
          size='icon'
          variant='outline'
          onClick={handleDecrement}
          disabled={value <= min}
          className='h-10 w-10'
        >
          <Minus className='h-4 w-4' />
        </Button>

        <span className='text-2xl font-bold w-12 text-center tabular-nums'>
          {value}
        </span>

        <Button
          type='button'
          size='icon'
          variant='outline'
          onClick={handleIncrement}
          disabled={value >= max}
          className='h-10 w-10'
        >
          <Plus className='h-4 w-4' />
        </Button>
      </div>
    </div>
  )
}
