import {
  MeditationContent,
  MeditationHistory,
  MeditationMood,
} from '@/types/meditation'

export const mockMeditationContents: MeditationContent[] = [
  // 初級
  {
    id: '1',
    title: '呼吸に意識を向ける瞑想',
    description: '基本的な呼吸瞑想で心を落ち着かせます',
    duration: 300,
    level: 'beginner',
    category: 'breathing',
    tags: ['基礎', 'リラックス', '集中力'],
    audioUrl: '/audio/breathing-basic.mp3',
    thumbnailUrl: '/images/breathing.jpg',
    isFavorite: true,
    playCount: 15,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    title: '5分間のマインドフルネス',
    description: '日常に取り入れやすい短時間の瞑想',
    duration: 300,
    level: 'beginner',
    category: 'mindfulness',
    tags: ['短時間', '初心者向け', 'ストレス解消'],
    audioUrl: '/audio/mindfulness-5min.mp3',
    playCount: 8,
    createdAt: new Date('2024-01-02'),
    updatedAt: new Date('2024-01-02'),
  },
  {
    id: '3',
    title: '就寝前のリラックス瞑想',
    description: '心地よい眠りへと導く瞑想',
    duration: 600,
    level: 'beginner',
    category: 'sleep',
    tags: ['睡眠', 'リラックス', '夜'],
    audioUrl: '/audio/sleep-relax.mp3',
    isFavorite: true,
    playCount: 12,
    createdAt: new Date('2024-01-03'),
    updatedAt: new Date('2024-01-03'),
  },

  // 中級
  {
    id: '4',
    title: 'ボディスキャン瞑想',
    description: '全身の感覚に意識を向けて深いリラクゼーションを',
    duration: 900,
    level: 'intermediate',
    category: 'body-scan',
    tags: ['身体感覚', 'リラックス', '気づき'],
    audioUrl: '/audio/body-scan.mp3',
    playCount: 5,
    createdAt: new Date('2024-01-04'),
    updatedAt: new Date('2024-01-04'),
  },
  {
    id: '5',
    title: '慈悲の瞑想',
    description: '自分と他者への思いやりを育む瞑想',
    duration: 720,
    level: 'intermediate',
    category: 'loving-kindness',
    tags: ['思いやり', '感謝', '人間関係'],
    audioUrl: '/audio/loving-kindness.mp3',
    playCount: 3,
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05'),
  },
  {
    id: '6',
    title: 'ビジュアライゼーション瞑想',
    description: '心に穏やかな風景を描く瞑想',
    duration: 600,
    level: 'intermediate',
    category: 'visualization',
    tags: ['イメージ', '創造性', 'リラックス'],
    audioUrl: '/audio/visualization.mp3',
    playCount: 7,
    createdAt: new Date('2024-01-06'),
    updatedAt: new Date('2024-01-06'),
  },

  // 上級
  {
    id: '7',
    title: '20分間の深い瞑想',
    description: '長時間の瞑想で深い意識状態へ',
    duration: 1200,
    level: 'advanced',
    category: 'mindfulness',
    tags: ['深い瞑想', '上級者向け', '集中'],
    audioUrl: '/audio/deep-meditation.mp3',
    playCount: 2,
    createdAt: new Date('2024-01-07'),
    updatedAt: new Date('2024-01-07'),
  },
  {
    id: '8',
    title: '無言の瞑想',
    description: 'ガイダンスなしで自己と向き合う瞑想',
    duration: 1800,
    level: 'advanced',
    category: 'mindfulness',
    tags: ['無言', '上級', '自己探求'],
    audioUrl: '/audio/silent.mp3',
    playCount: 1,
    createdAt: new Date('2024-01-08'),
    updatedAt: new Date('2024-01-08'),
  },
]

// 過去30日分のモック履歴データを生成
export function generateMockHistory(): MeditationHistory[] {
  const history: MeditationHistory[] = []
  const today = new Date()

  for (let i = 0; i < 30; i++) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)

    // 70%の確率で瞑想を実施
    if (Math.random() > 0.3) {
      const content =
        mockMeditationContents[
          Math.floor(Math.random() * mockMeditationContents.length)
        ]
      const startTime = new Date(date)
      startTime.setHours(Math.floor(Math.random() * 3) + 6) // 6-8時

      const actualDuration =
        content.duration + Math.floor(Math.random() * 60) - 30 // ±30秒

      history.push({
        id: `history-${i}`,
        contentId: content.id,
        content,
        startedAt: startTime,
        completedAt: new Date(startTime.getTime() + actualDuration * 1000),
        duration: actualDuration,
        isCompleted: Math.random() > 0.1, // 90%完了率
        mood: ['calm', 'focused', 'relaxed', 'energized', 'grateful'][
          Math.floor(Math.random() * 5)
        ] as MeditationMood,
        stressLevel: Math.floor(Math.random() * 5) + 1,
        sleepQuality: Math.floor(Math.random() * 5) + 1,
        notes: Math.random() > 0.7 ? '今日はとても集中できました' : undefined,
      })

      // 20%の確率で同じ日に2回目の瞑想
      if (Math.random() > 0.8) {
        const content2 =
          mockMeditationContents[
            Math.floor(Math.random() * mockMeditationContents.length)
          ]
        const startTime2 = new Date(date)
        startTime2.setHours(Math.floor(Math.random() * 3) + 19) // 19-21時

        const actualDuration2 =
          content2.duration + Math.floor(Math.random() * 60) - 30

        history.push({
          id: `history-${i}-2`,
          contentId: content2.id,
          content: content2,
          startedAt: startTime2,
          completedAt: new Date(startTime2.getTime() + actualDuration2 * 1000),
          duration: actualDuration2,
          isCompleted: true,
          mood: ['calm', 'focused', 'relaxed', 'energized', 'grateful'][
            Math.floor(Math.random() * 5)
          ] as MeditationMood,
          stressLevel: Math.floor(Math.random() * 5) + 1,
          sleepQuality: Math.floor(Math.random() * 5) + 1,
        })
      }
    }
  }

  return history.sort((a, b) => b.startedAt.getTime() - a.startedAt.getTime())
}
