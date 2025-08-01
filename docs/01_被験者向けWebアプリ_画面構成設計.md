# パーソナライズド・マインドフルネス瞑想 被験者向けWebアプリ画面構成設計

## 技術スタック提案

### 推奨技術スタック

- **フロントエンド**: Next.js 15 (App Router)
- **UI Framework**: Tailwind CSS 3.4.x + shadcn/ui
- **状態管理**: Zustand
- **データフェッチング**: TanStack Query
- **認証**: AWS Amplify Auth (Cognito連携)
- **PWA**: next-pwa
- **音声再生**: Howler.js
- **通知**: Web Push API
- **フォーム**: React Hook Form + Zod
- **モバイル対応**: Framer Motion (ジェスチャー), React Use Gesture (タッチ)

### 技術選定理由

- **Next.js 15**: 最新のApp Router、優れたパフォーマンス、PWAサポート
- **shadcn/ui**: 高品質なUIコンポーネント、アクセシビリティ対応、Tailwind CSS 3.4.xとの完全互換性
- **AWS Amplify**: AWSサービスとのシームレスな統合

## モバイルファースト・レスポンシブ設計

### 基本設計方針

- **モバイルファースト**: 375px（iPhone SE/12/13/14 mini基準）から設計
- **PWA最適化**: ネイティブアプリに近い操作性
- **タッチフレンドリー**: 最小44px × 44pxのタッチターゲット
- **片手操作**: 重要な操作は画面下部に配置

### ブレークポイント設定

```css
/* Tailwind CSS カスタムブレークポイント */
module.exports = {
  theme: {
    screens: {
      'xs': '320px',    // 小型スマホ（iPhone SE 1st gen）
      'sm': '375px',    // 標準スマホ（iPhone 12/13/14 mini）
      'md': '414px',    // 大型スマホ（iPhone 12/13/14 Pro Max）
      'lg': '768px',    // タブレット（iPad mini）
      'xl': '1024px',   // デスクトップ・大型タブレット
      '2xl': '1280px',  // 大型デスクトップ
    }
  }
}
```

### レイアウト仕様

- **コンテナ最大幅**:
  - モバイル: 100vw
  - タブレット以上: 600px（中央寄せ）
- **パディング**:
  - モバイル: 16px
  - タブレット以上: 24px
- **セーフエリア対応**:
  - iOS: env(safe-area-inset-\*)
  - Android: viewport-fit=cover

### セーフエリア対応

```css
/* iOS セーフエリア対応 */
.safe-area-top {
  padding-top: env(safe-area-inset-top);
}

.safe-area-bottom {
  padding-bottom: env(safe-area-inset-bottom);
}

.safe-area-left {
  padding-left: env(safe-area-inset-left);
}

.safe-area-right {
  padding-right: env(safe-area-inset-right);
}
```

## タッチフレンドリーUI仕様

### タッチターゲット最適化

- **最小サイズ**: 44px × 44px（iOS HIG準拠）
- **推奨サイズ**: 48px × 48px（Material Design準拠）
- **間隔**: 最小8px、推奨16px
- **アクセシブル**: 最小44px × 44px（WCAG 2.1 AAA準拠）

### タッチフィードバック

- **視覚的フィードバック**:
  - Ripple効果（Material Design）
  - Scale変化（iOS風）
  - Background色変化
- **触覚フィードバック**:
  - 重要なアクション: navigator.vibrate(10)
  - 成功時: navigator.vibrate([10, 50, 10])
  - エラー時: navigator.vibrate([100, 30, 100])

### ジェスチャー対応

- **基本ジェスチャー**:
  - タップ: 基本操作
  - ロングプレス: コンテキストメニュー
  - スワイプ: ナビゲーション、削除
  - ピンチ: ズーム（履歴画面）
  - プルトゥリフレッシュ: データ更新

## モバイルナビゲーション設計

### ボトムタブナビゲーション詳細

```typescript
interface BottomTabItem {
  id: string
  label: string
  icon: React.ComponentType
  activeIcon: React.ComponentType
  href: string
  badge?: number
}

const bottomTabs: BottomTabItem[] = [
  {
    id: 'home',
    label: 'ホーム',
    icon: HomeIcon,
    activeIcon: HomeFilledIcon,
    href: '/home',
  },
  {
    id: 'library',
    label: 'ライブラリ',
    icon: LibraryIcon,
    activeIcon: LibraryFilledIcon,
    href: '/library',
  },
  {
    id: 'history',
    label: '履歴',
    icon: HistoryIcon,
    activeIcon: HistoryFilledIcon,
    href: '/history',
  },
  {
    id: 'settings',
    label: '設定',
    icon: SettingsIcon,
    activeIcon: SettingsFilledIcon,
    href: '/settings',
  },
]
```

### モバイルヘッダー設計

- **高さ**: 56px（標準）+ セーフエリア
- **構成**: 戻るボタン（左）+ タイトル（中央）+ アクション（右）
- **戻るボタン**:
  - iOS: シェブロン（<）
  - Android: 矢印（←）
  - サイズ: 44px × 44px
- **タイトル**:
  - フォントサイズ: 18px
  - 行数: 1行（overflow: ellipsis）
- **アクション**:
  - 最大2つまで
  - アイコンボタン: 44px × 44px

### プルトゥリフレッシュ実装

```typescript
const usePullToRefresh = (onRefresh: () => Promise<void>) => {
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await onRefresh()
    setIsRefreshing(false)
  }

  return { isRefreshing, handleRefresh }
}
```

## 画面構成

### 1. 認証関連画面

#### 1.1 ログイン画面 (`/login`)

**モバイルレイアウト**:

- **ヘッダー**: ロゴ・タイトル（高さ56px + セーフエリア）
- **メインコンテンツ**:
  - メールアドレス入力（Input、高さ56px）
  - パスワード入力（Input type="password"、高さ56px）
  - 「ログイン」ボタン（Button、高さ48px、フルwidth）
  - 「アカウント作成」リンク（44px × 44px タッチエリア）
  - 「パスワードを忘れた方」リンク（44px × 44px タッチエリア）
- **レイアウト**: 中央寄せ、最大幅375px、パディング16px

**タッチフレンドリー要素**:

- フォーカス状態の明確な表示
- 入力時のキーボード最適化（inputmode="email"）
- エラー状態の視覚的フィードバック

#### 1.2 サインアップ画面 (`/signup`)

**モバイルレイアウト**:

- **ヘッダー**: 戻るボタン + タイトル「アカウント作成」
- **メインコンテンツ**:
  - メールアドレス入力（高さ56px）
  - パスワード入力（高さ56px）
  - パスワード確認入力（高さ56px）
  - 利用規約・プライバシーポリシー同意（Checkbox、44px × 44px）
  - 「アカウント作成」ボタン（高さ48px、フルwidth）
  - 規約・ポリシーリンク（BottomSheet表示）
- **フォーム**: スクロール可能、キーボード表示時のレイアウト調整

**モバイル最適化**:

- スクロール時のheaderの固定
- キーボード表示時の自動スクロール
- 各入力フィールド間の適切な間隔（16px）

#### 1.3 利用規約画面 (`/terms`)

**モバイルレイアウト**:

- **ヘッダー**: 戻るボタン + タイトル「利用規約」
- **メインコンテンツ**:
  - 利用規約全文表示（ScrollArea、フルハイト）
  - 読み終わった位置の保存機能

**モバイル最適化**:

- スクロール位置の記憶
- 読みやすいフォントサイズ（16px）
- 行間の調整（1.6倍）

#### 1.4 プライバシーポリシー画面 (`/privacy`)

**モバイルレイアウト**:

- **ヘッダー**: 戻るボタン + タイトル「プライバシーポリシー」
- **メインコンテンツ**:
  - プライバシーポリシー全文表示（ScrollArea、フルハイト）
  - 重要セクションのハイライト

**モバイル最適化**:

- 章立てナビゲーション（floating button）
- 検索機能（オプション）
- 文字サイズ調整機能

## モバイル特化コンポーネント仕様

### BottomSheet コンポーネント

```typescript
interface BottomSheetProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
  snapPoints?: number[]
  initialSnap?: number
}

// 使用例: 設定メニュー、フィルター、アクション選択
```

### ActionSheet コンポーネント

```typescript
interface ActionSheetItem {
  id: string
  label: string
  icon?: React.ComponentType
  variant?: 'default' | 'destructive'
  onPress: () => void
}

// 使用例: ロングプレス時のコンテキストメニュー
```

### MobileHeader コンポーネント

```typescript
interface MobileHeaderProps {
  title: string
  leftAction?: {
    icon: React.ComponentType
    onPress: () => void
    label: string
  }
  rightActions?: Array<{
    icon: React.ComponentType
    onPress: () => void
    label: string
  }>
  backgroundColor?: string
}
```

### SwipeableItem コンポーネント

```typescript
interface SwipeableItemProps {
  children: React.ReactNode
  leftActions?: SwipeAction[]
  rightActions?: SwipeAction[]
  onSwipe?: (direction: 'left' | 'right') => void
}

interface SwipeAction {
  icon: React.ComponentType
  color: string
  onPress: () => void
}

// 使用例: 履歴削除、お気に入り追加
```

## PWA特化機能仕様

### アプリインストール促進

```typescript
interface InstallPromptProps {
  onInstall: () => void
  onDismiss: () => void
  platform: 'ios' | 'android' | 'desktop'
}

// iOS: Add to Home Screen説明
// Android: Browser install prompt
// Desktop: Browser install prompt
```

### スプラッシュスクリーン

```typescript
interface SplashScreenConfig {
  logo: string
  backgroundColor: string
  textColor: string
  animationDuration: number
  minimumDisplayTime: number
}

// 各種画面サイズ対応
const splashScreens = {
  iPhone_SE: { width: 375, height: 667 },
  iPhone_12: { width: 390, height: 844 },
  iPhone_12_Pro_Max: { width: 428, height: 926 },
  iPad: { width: 768, height: 1024 },
  iPad_Pro: { width: 834, height: 1194 },
}
```

### オフライン対応

```typescript
interface OfflineIndicatorProps {
  isOnline: boolean
  onRetry: () => void
}

// Service Worker キャッシュ戦略
const cacheStrategies = {
  'meditation-audio': 'CacheFirst',
  'api-responses': 'NetworkFirst',
  'static-assets': 'StaleWhileRevalidate',
}
```

### Web Push通知

```typescript
interface NotificationConfig {
  title: string
  body: string
  icon: string
  badge: string
  tag: string
  vibrate?: number[]
  actions?: NotificationAction[]
}

interface NotificationAction {
  action: string
  title: string
  icon?: string
}
```

## モバイルパフォーマンス最適化仕様

### 画像最適化

```typescript
// Next.js Image コンポーネント設定
const imageConfig = {
  domains: ['meditation-app.s3.amazonaws.com'],
  formats: ['webp', 'avif'],
  sizes: {
    mobile: '(max-width: 768px) 100vw',
    tablet: '(max-width: 1024px) 50vw',
    desktop: '33vw'
  }
};

// レスポンシブ画像実装
<Image
  src="/meditation-bg.jpg"
  alt="瞑想背景"
  width={375}
  height={667}
  priority={true}
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..."
  sizes="(max-width: 768px) 100vw, 50vw"
/>
```

### 遅延読み込み戦略

```typescript
// Intersection Observer による遅延読み込み
const useLazyLoading = (threshold = 0.1) => {
  const [isVisible, setIsVisible] = useState(false)
  const targetRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold }
    )

    if (targetRef.current) {
      observer.observe(targetRef.current)
    }

    return () => observer.disconnect()
  }, [threshold])

  return [targetRef, isVisible]
}
```

### バンドル最適化

```typescript
// 動的インポートによるcode splitting
const MeditationPlayer = dynamic(() => import('./MeditationPlayer'), {
  loading: () => <PlayerSkeleton />,
  ssr: false
});

// Route-based code splitting
const routes = [
  { path: '/home', component: lazy(() => import('./Home')) },
  { path: '/meditation', component: lazy(() => import('./Meditation')) },
  { path: '/library', component: lazy(() => import('./Library')) },
  { path: '/history', component: lazy(() => import('./History')) }
];
```

### メモリ最適化

```typescript
// 音声ファイルの効率的な管理
class AudioManager {
  private audioCache = new Map<string, HTMLAudioElement>()
  private maxCacheSize = 10

  async loadAudio(url: string): Promise<HTMLAudioElement> {
    if (this.audioCache.has(url)) {
      return this.audioCache.get(url)!
    }

    const audio = new Audio(url)
    await audio.load()

    if (this.audioCache.size >= this.maxCacheSize) {
      const firstKey = this.audioCache.keys().next().value
      this.audioCache.delete(firstKey)
    }

    this.audioCache.set(url, audio)
    return audio
  }
}
```

### バッテリー最適化

```typescript
// バッテリー状態に応じた最適化
const useBatteryOptimization = () => {
  const [batteryLevel, setBatteryLevel] = useState(1)
  const [isCharging, setIsCharging] = useState(true)

  useEffect(() => {
    if ('getBattery' in navigator) {
      navigator.getBattery().then(battery => {
        setBatteryLevel(battery.level)
        setIsCharging(battery.charging)

        battery.addEventListener('levelchange', () => {
          setBatteryLevel(battery.level)
        })
      })
    }
  }, [])

  return {
    shouldReduceAnimations: batteryLevel < 0.2 && !isCharging,
    shouldLimitBackgroundTasks: batteryLevel < 0.1,
    batteryLevel,
    isCharging,
  }
}
```

### 2. 初期設定画面

#### 2.1 Fitbit連携画面 (`/onboarding/fitbit`)

- 連携説明カード（Card）
- 「Fitbitと連携する」ボタン
- 「後で設定する」リンク
- 連携済みステータス表示

#### 2.2 通知設定画面 (`/onboarding/notification`)

- プッシュ通知の説明
- 「通知を許可する」ボタン
- 「後で設定する」リンク
- 通知許可後の完了メッセージ

### 3. メイン機能画面

#### 3.1 ホーム画面 (`/home`)

**モバイルレイアウト**:

- **ヘッダー**: 固定ヘッダー（高さ56px + セーフエリア）
  - 左: アバター/プロフィール画像（44px × 44px）
  - 中央: 「こんにちは、○○さん」
  - 右: 通知アイコン（44px × 44px）
- **メインコンテンツ**（スクロール可能）:
  - 本日の瞑想ステータスカード（フルwidth、高さ120px）
  - 大きな瞑想実施ボタン（高さ64px、フルwidth、目立つ配色）
  - 週間実施グラフ（高さ200px、横スクロール可能）
  - 通知一覧（CardList、遅延読み込み対応）
- **ボトムナビゲーション**: 固定（高さ56px + セーフエリア）

**モバイル最適化**:

- プルトゥリフレッシュ対応（データ更新）
- 瞑想ボタンの触覚フィードバック
- グラフの横スクロール（スワイプ対応）
- 通知カードのスワイプ操作（削除・既読）

#### 3.2 瞑想実施画面 (`/meditation`)

**モバイルレイアウト**:

- **フルスクリーン**: 画面全体を使用
- **ヘッダー**: 半透明固定ヘッダー
  - 左: 戻るボタン（終了確認）
  - 右: メニューボタン（44px × 44px）
- **メインコンテンツ**:
  - 瞑想タイトル（上部、18px）
  - 背景画像/グラデーション（フルスクリーン）
  - 音声プレイヤーUI（下部中央）:
    - 再生/一時停止ボタン（64px × 64px）
    - シークバー（フルwidth、高さ44px）
    - 音量調整スライダー（縦向き、右端）
    - 時間表示（現在時間/総時間）
  - 「完了」ボタン（瞑想終了後、高さ48px）

**モバイル最適化**:

- 画面タップで UI表示/非表示切り替え
- スワイプで前後のトラック移動
- 音量調整のジェスチャー対応
- 画面ロック時のメディア制御対応
- バックグラウンド再生対応

#### 3.3 日次アンケート画面 (`/daily-survey`)

- 気分評価（5段階ラジオボタン）
- リラックス度評価
- 自由記述（Textarea）
- 「送信」ボタン

#### 3.4 セミナーアンケート画面 (`/seminar-survey/[id]`)

- 動的フォーム（週ごとに異なる質問）
- 理解度・満足度評価
- 学習内容記述
- 「送信」ボタン

### 4. コンテンツ管理画面

#### 4.1 瞑想ライブラリ画面 (`/library`)

- 瞑想音声一覧（Card Grid）
- カテゴリフィルター（Tabs）
- 検索機能（Input + Search）
- お気に入り機能

#### 4.2 実施履歴画面 (`/history`)

- カレンダービュー
- 日別実施詳細（Sheet表示）
- 月間サマリー統計

### 5. 設定画面

#### 5.1 プロフィール設定画面 (`/settings/profile`)

- アカウント情報編集フォーム
- パスワード変更（Dialog）
- 通知設定変更

#### 5.2 Fitbit連携管理画面 (`/settings/fitbit`)

- 連携ステータス表示
- 最終同期日時
- 「連携を解除」ボタン（AlertDialog確認）

#### 5.3 アプリ設定画面 (`/settings/app`)

- テーマ設定（ライト/ダーク）
- 言語設定
- オフライン設定

### 6. その他の画面

#### 6.1 オフライン画面

- オフライン時の代替コンテンツ
- キャッシュされた瞑想音声へのアクセス

#### 6.2 エラー画面

- エラーメッセージ表示
- リトライボタン
- ホームへ戻るリンク

## PWA実装要件

### manifest.ts

```typescript
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'マインドフルネス瞑想',
    short_name: 'MF瞑想',
    description: 'パーソナライズド・マインドフルネス瞑想アプリ',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#4A5568',
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
```

### Service Worker機能

- オフライン対応（瞑想音声のキャッシュ）
- バックグラウンド同期
- プッシュ通知受信

## ナビゲーション構造

```
├── 未認証時
│   ├── /login
│   ├── /signup
│   ├── /terms
│   └── /privacy
│
├── 初期設定
│   ├── /onboarding/fitbit
│   └── /onboarding/notification
│
└── 認証後
    ├── /home (ホーム)
    ├── /meditation (瞑想実施)
    ├── /daily-survey (日次アンケート)
    ├── /seminar-survey/[id] (セミナーアンケート)
    ├── /library (ライブラリ)
    ├── /history (履歴)
    └── /settings (設定)
        ├── /settings/profile
        ├── /settings/fitbit
        └── /settings/app
```

## UI/UXガイドライン

### デザイン原則

1. **シンプルで直感的**
   - ワンタップで瞑想開始
   - 大きなタップ領域（最小48px）
   - 明確なCTA

2. **リラックスを促す**
   - 配色: 自然で心地よい色合い
   - 十分な余白
   - スムーズなトランジション

3. **アクセシビリティ**
   - WCAG 2.1 AA準拠
   - フォントサイズ調整可能
   - ダークモード対応

### 配色案（Midnightメディテーションテーマ）

#### メインカラー

- **プライマリ**: #4A5568 (ミッドナイトグレー - 深夜の安らぎ)
- **セカンダリ**: #63B3ED (ムーンライトブルー - 月光のような静寂)
- **アクセント**: #9F7AEA (ラベンダー - リラックスと内省)

#### ベースカラー

- **背景**: #1A202C (ダークネイビー - 深い夜の静寂)
- **サーフェス**: #2D3748 (スレートグレー - 柔らかい影)
- **ボーダー**: #4A5568 (ミディアムグレー - 穏やかな区切り)

#### テキストカラー

- **プライマリテキスト**: #F7FAFC (ムーンホワイト - 月光のような清潔さ)
- **セカンダリテキスト**: #CBD5E0 (シルバー - 星光のような優しさ)
- **ミュートテキスト**: #718096 (グレー - 非アクティブテキスト)

#### フィードバックカラー

- **成功**: #68D391 (ソフトグリーン - 穏やかな安心感)
- **警告**: #F6AD55 (アンバー - 温かい注意)
- **エラー**: #FC8181 (ソフトレッド - 優しい警告)
- **情報**: #63B3ED (ムーンライトブルー - 平安な情報)

#### メディテーション用グラデーション

- **深夜の静寂**: #1A202C → #2D3748 (夜の深みと安らぎ)
- **ムーンライト**: #63B3ED → #9F7AEA (月光からラベンダーへ)
- **オーロラ**: #9F7AEA → #B794F6 (オーロラのような神秘さ)
- **星空**: #2D3748 → #4A5568 (星空のような無限感)

#### アクセシビリティ対応

- コントラスト比: WCAG AA基準満たす組み合わせ
- カラーブラインドフレンドリーな配色
- ライトモード対応用の別パレットを用意

## 実装優先順位

### Phase 1 (MVP - 2週間)

1. 認証機能（Cognito連携）
2. Fitbit OAuth連携
3. 基本的な瞑想再生機能
4. 日次アンケート
5. Web Push通知（通知許可のみ、時間帯設定なし）

### Phase 2 (1週間)

1. 瞑想ライブラリ
2. 実施履歴表示
3. セミナーアンケート
4. オフライン対応（Service Worker）

### Phase 3 (1週間)

1. 詳細な統計表示
2. お気に入り機能
3. ダークモード
4. パフォーマンス最適化

## 画面別実装詳細

### モバイルファースト画面実装例

#### ホーム画面の実装

```typescript
// app/home/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { usePullToRefresh } from '@/hooks/usePullToRefresh';
import { MobileHeader } from '@/components/MobileHeader';
import { BottomNavigation } from '@/components/BottomNavigation';

export default function HomePage() {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { pullToRefresh, isPulling } = usePullToRefresh();

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // データ更新処理
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsRefreshing(false);
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* モバイルヘッダー */}
      <MobileHeader
        title="こんにちは、田中さん"
        leftAction={{
          icon: UserIcon,
          onPress: () => router.push('/profile'),
          label: 'プロフィール'
        }}
        rightActions={[{
          icon: BellIcon,
          onPress: () => router.push('/notifications'),
          label: '通知'
        }]}
      />

      {/* メインコンテンツ */}
      <main className="flex-1 overflow-y-auto pb-12 px-4 pt-4 pb-20 safe-area-bottom">
        {/* プルトゥリフレッシュ */}
        <div
          className={`transition-transform duration-200 ${
            isPulling ? 'transform translate-y-2' : ''
          }`}
          onTouchStart={pullToRefresh.handleTouchStart}
          onTouchMove={pullToRefresh.handleTouchMove}
          onTouchEnd={pullToRefresh.handleTouchEnd}
        >
          {/* 本日のステータスカード */}
          <Card className="mb-4 h-[120px]">
            <CardHeader>
              <CardTitle className="text-lg">今日の瞑想</CardTitle>
              <CardDescription className="text-sm">2/4回完了</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-primary h-2 rounded-full w-1/2"></div>
              </div>
            </CardContent>
          </Card>

          {/* 瞑想開始ボタン */}
          <Button
            size="lg"
            className="w-full h-16 mb-4 text-lg font-semibold"
            onClick={() => {
              // 触覚フィードバック
              if (navigator.vibrate) {
                navigator.vibrate(10);
              }
              router.push('/meditation');
            }}
          >
            瞑想を始める
          </Button>

          {/* 週間グラフ */}
          <Card className="mb-4 h-[200px]">
            <CardHeader>
              <CardTitle className="text-base">週間実施状況</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <WeeklyChart />
              </div>
            </CardContent>
          </Card>

          {/* 通知一覧 */}
          <NotificationList />
        </div>
      </main>

      {/* ボトムナビゲーション */}
      <BottomNavigation />
    </div>
  );
}
```

#### 瞑想実施画面の実装

```typescript
// app/meditation/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useGesture } from '@use-gesture/react';
import { animated, useSpring } from '@react-spring/web';
import { MediaSessionAPI } from '@/utils/mediaSession';

export default function MeditationPage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isUIVisible, setIsUIVisible] = useState(true);

  // UI表示/非表示のアニメーション
  const uiAnimation = useSpring({
    opacity: isUIVisible ? 1 : 0,
    transform: isUIVisible ? 'translateY(0px)' : 'translateY(20px)',
    config: { tension: 300, friction: 30 }
  });

  // スワイプジェスチャー
  const bind = useGesture({
    onTap: () => {
      setIsUIVisible(!isUIVisible);
    },
    onSwipeLeft: () => {
      // 次のトラック
      nextTrack();
    },
    onSwipeRight: () => {
      // 前のトラック
      previousTrack();
    }
  });

  // Media Session API設定
  useEffect(() => {
    MediaSessionAPI.setMetadata({
      title: '深い呼吸の瞑想',
      artist: 'マインドフルネス',
      artwork: [
        { src: '/meditation-art.jpg', sizes: '512x512', type: 'image/jpeg' }
      ]
    });

    MediaSessionAPI.setActionHandler('play', () => setIsPlaying(true));
    MediaSessionAPI.setActionHandler('pause', () => setIsPlaying(false));
    MediaSessionAPI.setActionHandler('nexttrack', nextTrack);
    MediaSessionAPI.setActionHandler('previoustrack', previousTrack);
  }, []);

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-midnight-dark to-midnight-light">
      <animated.div
        {...bind()}
        className="h-full w-full relative overflow-hidden"
      >
        {/* 背景画像 */}
        <div className="absolute inset-0">
          <Image
            src="/meditation-bg.jpg"
            alt="瞑想背景"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* ヘッダー */}
        <animated.header
          style={uiAnimation}
          className="absolute top-0 left-0 right-0 z-10 flex justify-between items-center p-4 pt-safe-area-top"
        >
          <Button
            variant="ghost"
            size="sm"
            className="text-white h-11 w-11"
            onClick={() => router.back()}
          >
            <ChevronLeftIcon className="h-6 w-6" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-white h-11 w-11"
          >
            <MoreHorizontalIcon className="h-6 w-6" />
          </Button>
        </animated.header>

        {/* メインコンテンツ */}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-white p-8">
          {/* タイトル */}
          <animated.h1
            style={uiAnimation}
            className="text-2xl font-semibold mb-8 text-center"
          >
            深い呼吸の瞑想
          </animated.h1>

          {/* 音声プレイヤー */}
          <animated.div
            style={uiAnimation}
            className="w-full max-w-sm space-y-6"
          >
            {/* 再生/一時停止ボタン */}
            <div className="flex justify-center">
              <Button
                variant="outline"
                size="icon"
                className="h-16 w-16 rounded-full border-white/20 bg-white/10 text-white hover:bg-white/20"
                onClick={() => {
                  setIsPlaying(!isPlaying);
                  if (navigator.vibrate) {
                    navigator.vibrate(10);
                  }
                }}
              >
                {isPlaying ? (
                  <PauseIcon className="h-8 w-8" />
                ) : (
                  <PlayIcon className="h-8 w-8" />
                )}
              </Button>
            </div>

            {/* シークバー */}
            <div className="space-y-2">
              <Slider
                value={[currentTime]}
                max={duration}
                step={1}
                className="w-full"
                onValueChange={(value) => setCurrentTime(value[0])}
              />
              <div className="flex justify-between text-sm opacity-70">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* 音量コントロール */}
            <div className="flex items-center space-x-2">
              <VolumeXIcon className="h-4 w-4 opacity-70" />
              <Slider
                value={[volume * 100]}
                max={100}
                step={1}
                className="flex-1"
                onValueChange={(value) => setVolume(value[0] / 100)}
              />
              <Volume2Icon className="h-4 w-4 opacity-70" />
            </div>
          </animated.div>
        </div>
      </animated.div>
    </div>
  );
}

// ユーティリティ関数
function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
```

#### モバイル共通コンポーネント

```typescript
// components/MobileHeader.tsx
interface MobileHeaderProps {
  title: string;
  leftAction?: {
    icon: React.ComponentType<{ className?: string }>;
    onPress: () => void;
    label: string;
  };
  rightActions?: Array<{
    icon: React.ComponentType<{ className?: string }>;
    onPress: () => void;
    label: string;
  }>;
}

export function MobileHeader({ title, leftAction, rightActions }: MobileHeaderProps) {
  return (
    <header className="flex items-center justify-between h-14 px-4 bg-background border-b safe-area-top">
      <div className="flex items-center">
        {leftAction && (
          <Button
            variant="ghost"
            size="sm"
            className="h-11 w-11 mr-2"
            onClick={leftAction.onPress}
            aria-label={leftAction.label}
          >
            <leftAction.icon className="h-5 w-5" />
          </Button>
        )}
        <h1 className="text-lg font-semibold truncate">{title}</h1>
      </div>

      <div className="flex items-center space-x-1">
        {rightActions?.map((action, index) => (
          <Button
            key={index}
            variant="ghost"
            size="sm"
            className="h-11 w-11"
            onClick={action.onPress}
            aria-label={action.label}
          >
            <action.icon className="h-5 w-5" />
          </Button>
        ))}
      </div>
    </header>
  );
}

// components/BottomNavigation.tsx
export function BottomNavigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background border-t safe-area-bottom">
      <div className="flex items-center justify-around h-14">
        {bottomTabs.map((tab) => (
          <Link
            key={tab.id}
            href={tab.href}
            className={`flex flex-col items-center justify-center h-11 w-11 rounded-lg transition-colors ${
              pathname === tab.href
                ? 'text-primary bg-primary/10'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <tab.icon className="h-5 w-5" />
            <span className="text-xs mt-1">{tab.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
```
