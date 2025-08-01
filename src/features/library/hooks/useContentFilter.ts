import { useMemo } from 'react'
import {
  MeditationContent,
  MeditationLevel,
  MeditationCategory,
} from '@/types/meditation'

interface UseContentFilterProps {
  contents: MeditationContent[]
  selectedLevel: MeditationLevel | 'all'
  selectedCategory: MeditationCategory | null
  showFavoritesOnly: boolean
  searchQuery: string
  favorites: Set<string>
}

export function useContentFilter({
  contents,
  selectedLevel,
  selectedCategory,
  showFavoritesOnly,
  searchQuery,
  favorites,
}: UseContentFilterProps) {
  return useMemo(() => {
    let filtered = contents

    // レベルフィルター
    if (selectedLevel !== 'all') {
      filtered = filtered.filter(c => c.level === selectedLevel)
    }

    // カテゴリフィルター
    if (selectedCategory) {
      filtered = filtered.filter(c => c.category === selectedCategory)
    }

    // お気に入りフィルター
    if (showFavoritesOnly) {
      filtered = filtered.filter(c => favorites.has(c.id))
    }

    // 検索クエリ
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        c =>
          c.title.toLowerCase().includes(query) ||
          c.description.toLowerCase().includes(query) ||
          c.tags.some(tag => tag.toLowerCase().includes(query))
      )
    }

    return filtered
  }, [
    contents,
    selectedLevel,
    selectedCategory,
    showFavoritesOnly,
    searchQuery,
    favorites,
  ])
}
