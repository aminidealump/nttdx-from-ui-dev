'use client'

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react'
import { MeditationContent, MeditationHistory } from '@/types/meditation'
import { mockMeditationContents, generateMockHistory } from '@/lib/mock-data'

interface MeditationContextType {
  contents: MeditationContent[]
  history: MeditationHistory[]
  favorites: Set<string>
  addToFavorites: (contentId: string) => void
  removeFromFavorites: (contentId: string) => void
  toggleFavorite: (contentId: string) => void
  addHistory: (history: MeditationHistory) => void
  getContentById: (id: string) => MeditationContent | undefined
}

const MeditationContext = createContext<MeditationContextType | undefined>(
  undefined
)

export function MeditationProvider({ children }: { children: ReactNode }) {
  const [contents] = useState<MeditationContent[]>(mockMeditationContents)
  const [history, setHistory] = useState<MeditationHistory[]>([])
  const [favorites, setFavorites] = useState<Set<string>>(new Set())

  useEffect(() => {
    // ローカルストレージから履歴とお気に入りを読み込む
    const savedHistory = localStorage.getItem('meditationHistory')
    const savedFavorites = localStorage.getItem('meditationFavorites')

    if (savedHistory) {
      try {
        const parsedHistory = JSON.parse(savedHistory)
        // 日付をDateオブジェクトに変換
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const historyWithDates = parsedHistory.map((h: any) => ({
          ...h,
          startedAt: new Date(h.startedAt),
          completedAt: h.completedAt ? new Date(h.completedAt) : undefined,
          content: h.content
            ? {
                ...h.content,
                createdAt: new Date(h.content.createdAt),
                updatedAt: new Date(h.content.updatedAt),
              }
            : undefined,
        }))
        setHistory(historyWithDates)
      } catch {
        // モックデータを使用
        setHistory(generateMockHistory())
      }
    } else {
      // 初回はモックデータを生成
      setHistory(generateMockHistory())
    }

    if (savedFavorites) {
      try {
        setFavorites(new Set(JSON.parse(savedFavorites)))
      } catch {
        // デフォルトのお気に入りを設定
        setFavorites(new Set(contents.filter(c => c.isFavorite).map(c => c.id)))
      }
    } else {
      // デフォルトのお気に入りを設定
      setFavorites(new Set(contents.filter(c => c.isFavorite).map(c => c.id)))
    }
  }, [contents])

  useEffect(() => {
    // 履歴をローカルストレージに保存
    if (history.length > 0) {
      localStorage.setItem('meditationHistory', JSON.stringify(history))
    }
  }, [history])

  useEffect(() => {
    // お気に入りをローカルストレージに保存
    localStorage.setItem(
      'meditationFavorites',
      JSON.stringify(Array.from(favorites))
    )
  }, [favorites])

  const addToFavorites = (contentId: string) => {
    setFavorites(prev => new Set(prev).add(contentId))
  }

  const removeFromFavorites = (contentId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev)
      newFavorites.delete(contentId)
      return newFavorites
    })
  }

  const toggleFavorite = (contentId: string) => {
    if (favorites.has(contentId)) {
      removeFromFavorites(contentId)
    } else {
      addToFavorites(contentId)
    }
  }

  const addHistory = (newHistory: MeditationHistory) => {
    setHistory(prev => [newHistory, ...prev])
  }

  const getContentById = (id: string) => {
    return contents.find(c => c.id === id)
  }

  return (
    <MeditationContext.Provider
      value={{
        contents,
        history,
        favorites,
        addToFavorites,
        removeFromFavorites,
        toggleFavorite,
        addHistory,
        getContentById,
      }}
    >
      {children}
    </MeditationContext.Provider>
  )
}

export function useMeditation() {
  const context = useContext(MeditationContext)
  if (context === undefined) {
    throw new Error('useMeditation must be used within a MeditationProvider')
  }
  return context
}
