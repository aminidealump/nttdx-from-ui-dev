import { BottomNavigation } from '@/components/layout/bottom-navigation'
import { MeditationProvider } from '@/contexts/meditation-context'
import Image from 'next/image'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <MeditationProvider>
      <div className='min-h-screen bg-background lg:bg-black/50 lg:flex lg:items-center lg:justify-center lg:p-4 relative'>
        {/* PC用背景ロゴ */}
        <div className='hidden lg:block absolute bottom-8 right-8'>
          <Image
            src='/logo.png'
            alt='Meditation Logo'
            width={300}
            height={300}
            className='opacity-10'
          />
        </div>
        <div className='min-h-screen lg:min-h-[auto] lg:h-[90vh] w-full lg:max-w-md mx-auto lg:rounded-lg lg:shadow-2xl lg:bg-background lg:border lg:border-border/50 lg:overflow-hidden relative'>
          <main className='h-full pb-14 safe-area-bottom overflow-y-auto'>
            <div className='p-4'>{children}</div>
          </main>
          <BottomNavigation />
        </div>
      </div>
    </MeditationProvider>
  )
}
