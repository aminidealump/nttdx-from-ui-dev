import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

type TabValue = 'all' | 'morning' | 'bedtime' | 'breathing'

interface LevelTabsProps {
  value: TabValue
  onChange: (value: TabValue) => void
}

export function LevelTabs({ value, onChange }: LevelTabsProps) {
  return (
    <Tabs
      value={value}
      onValueChange={v => onChange(v as TabValue)}
      className='w-full'
    >
      <TabsList className='w-full sticky top-0 z-10'>
        <TabsTrigger value='all' className='flex-1'>
          すべて
        </TabsTrigger>
        <TabsTrigger value='morning' className='flex-1'>
          朝
        </TabsTrigger>
        <TabsTrigger value='bedtime' className='flex-1'>
          就寝前
        </TabsTrigger>
        <TabsTrigger value='breathing' className='flex-1'>
          深呼吸
        </TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
