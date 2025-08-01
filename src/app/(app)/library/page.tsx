'use client'

import { useState } from 'react'
import { MobileHeader } from '@/components/layout/mobile-header'
import { ChevronLeft, Search, Filter } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useMeditation } from '@/contexts/meditation-context'
import { MeditationCategory, MeditationContent } from '@/types/meditation'
import { useContentFilter } from '@/features/library/hooks/useContentFilter'
import {
  ContentCard,
  LevelTabs,
  CategoryFilter,
  SearchSheet,
  FilterSheet,
} from '@/features/library/components'

type TabValue = 'all' | 'morning' | 'bedtime' | 'breathing'

export default function LibraryPage() {
  const router = useRouter()
  const { contents } = useMeditation()
  const [selectedTab, setSelectedTab] = useState<TabValue>('all')
  const [selectedCategory, setSelectedCategory] =
    useState<MeditationCategory | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [showSearch, setShowSearch] = useState(false)
  const [showFilter, setShowFilter] = useState(false)

  const filteredContents = useContentFilter({
    contents,
    selectedLevel: 'all',
    selectedCategory,
    showFavoritesOnly: false,
    searchQuery,
    favorites: new Set<string>(),
  }).filter(content => {
    if (selectedTab === 'all') return true
    if (selectedTab === 'morning') {
      return (
        content.category === 'mindfulness' || content.category === 'breathing'
      )
    }
    if (selectedTab === 'bedtime') {
      return (
        content.category === 'sleep' || content.category === 'visualization'
      )
    }
    if (selectedTab === 'breathing') {
      return content.category === 'breathing'
    }
    return true
  })

  const handleContentClick = (content: MeditationContent) => {
    router.push(`/meditation?contentId=${content.id}`)
  }

  return (
    <div className='flex flex-col min-h-screen'>
      <MobileHeader
        title='瞑想ライブラリ'
        leftAction={{
          icon: <ChevronLeft className='h-5 w-5' />,
          onPress: () => router.back(),
          label: '戻る',
        }}
        rightActions={[
          {
            icon: <Search className='h-5 w-5' />,
            onPress: () => setShowSearch(true),
            label: '検索',
          },
          {
            icon: <Filter className='h-5 w-5' />,
            onPress: () => setShowFilter(true),
            label: 'フィルター',
          },
        ]}
      />

      <main className='flex-1 overflow-y-auto pb-12'>
        <LevelTabs value={selectedTab} onChange={setSelectedTab} />

        <div className='px-4 py-4'>
          <CategoryFilter
            selectedCategory={selectedCategory}
            onClearCategory={() => setSelectedCategory(null)}
          />

          <div className='grid gap-4'>
            {filteredContents.length > 0 ? (
              filteredContents.map(content => (
                <ContentCard
                  key={content.id}
                  content={content}
                  onClick={handleContentClick}
                />
              ))
            ) : (
              <div className='text-center text-muted-foreground py-8'>
                該当する瞑想が見つかりません
              </div>
            )}
          </div>
        </div>
      </main>

      <SearchSheet
        open={showSearch}
        onOpenChange={setShowSearch}
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
      />

      <FilterSheet
        open={showFilter}
        onOpenChange={setShowFilter}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />
    </div>
  )
}
