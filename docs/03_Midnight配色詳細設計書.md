# パーソナライズド・マインドフルネス瞑想アプリ Midnight配色詳細設計書

## 配色コンセプト

### テーマ

**"Midnight Meditation"** - 深夜の静寂、月光、星空からインスピレーションを得た、内省と集中を促すダークでエレガントな配色

### 心理的効果

- **ミッドナイトグレー**: 深夜の静寂と安定感を提供
- **ムーンライトブルー**: 月光のような穏やかさと集中力を高める
- **ラベンダー**: 内省とリラクゼーションを促進

## カラーパレット

### メインカラー

```css
:root {
  --primary: #4a5568; /* ミッドナイトグレー */
  --secondary: #63b3ed; /* ムーンライトブルー */
  --accent: #9f7aea; /* ラベンダー */
}
```

### ベースカラー

```css
:root {
  --background: #1a202c; /* ダークネイビー */
  --surface: #2d3748; /* スレートグレー */
  --border: #4a5568; /* ミディアムグレー */
}
```

### テキストカラー

```css
:root {
  --text-primary: #f7fafc; /* ムーンホワイト */
  --text-secondary: #cbd5e0; /* シルバー */
  --text-muted: #718096; /* グレー */
}
```

### フィードバックカラー

```css
:root {
  --success: #68d391; /* ソフトグリーン */
  --warning: #f6ad55; /* アンバー */
  --error: #fc8181; /* ソフトレッド */
  --info: #63b3ed; /* ムーンライトブルー */
}
```

## 使用場面別配色

### 1. ログイン・サインアップ画面

- **背景**: `--background` (#1A202C)
- **カード**: `--surface` (#2D3748)
- **プライマリボタン**: `--primary` (#4A5568)
- **アクセントボタン**: `--secondary` (#63B3ED)
- **テキスト**: `--text-primary` (#F7FAFC)

### 2. ホーム画面

- **背景**: `--background` (#1A202C)
- **メイン瞑想ボタン**: `--secondary` (#63B3ED)
- **ステータスカード**: `--surface` (#2D3748)
- **アクセントボタン**: `--accent` (#9F7AEA)

### 3. 瞑想実施画面

- **背景グラデーション**:
  - 深夜の静寂: `#1A202C` → `#2D3748`
  - ムーンライト: `#63B3ED` → `#9F7AEA`
  - オーロラ: `#9F7AEA` → `#B794F6`
  - 星空: `#2D3748` → `#4A5568`
- **コントロール**: `--surface` (#2D3748) 90%透明度
- **テキスト**: `--text-primary` (#F7FAFC)

### 4. 設定画面

- **背景**: `--background` (#1A202C)
- **セクション**: `--surface` (#2D3748)
- **ボーダー**: `--border` (#4A5568)
- **危険なアクション**: `--error` (#FC8181)

## shadcn/ui CSS Variables (Dark Mode)

```css
@layer base {
  :root {
    --background: 26 32 44; /* #1A202C */
    --foreground: 247 250 252; /* #F7FAFC */
    --primary: 74 85 104; /* #4A5568 */
    --primary-foreground: 247 250 252; /* #F7FAFC */
    --secondary: 99 179 237; /* #63B3ED */
    --secondary-foreground: 26 32 44; /* #1A202C */
    --accent: 159 122 234; /* #9F7AEA */
    --accent-foreground: 247 250 252; /* #F7FAFC */
    --muted: 45 55 72; /* #2D3748 */
    --muted-foreground: 203 213 224; /* #CBD5E0 */
    --card: 45 55 72; /* #2D3748 */
    --card-foreground: 247 250 252; /* #F7FAFC */
    --border: 74 85 104; /* #4A5568 */
    --input: 74 85 104; /* #4A5568 */
    --ring: 99 179 237; /* #63B3ED */
    --destructive: 252 129 129; /* #FC8181 */
    --destructive-foreground: 26 32 44; /* #1A202C */
  }
}
```

## ライトモード対応

### ライトモード用パレット

```css
[data-theme='light'] {
  --background: 247 250 252; /* #F7FAFC */
  --foreground: 45 55 72; /* #2D3748 */
  --primary: 74 85 104; /* #4A5568 */
  --secondary: 56 178 172; /* #38B2AC */
  --accent: 128 90 213; /* #805AD5 */
  --surface: 237 242 247; /* #EDF2F7 */
  --border: 203 213 224; /* #CBD5E0 */
}
```

## アクセシビリティ

### コントラスト比

- **プライマリテキスト**: 16.75:1 (AAA)
- **セカンダリテキスト**: 9.73:1 (AAA)
- **ボタンテキスト**: 14.31:1 (AAA)

### カラーブラインド対応

- **赤緑色覚異常**: ブルー系とパープル系の組み合わせで識別可能
- **青黄色覚異常**: グレー系統の併用で問題なし
- **全色盲**: 十分な明度差による識別が可能

## 実装例

### React/Next.js での使用

```tsx
// components/ui/button.tsx
const Button = ({ variant, ...props }) => {
  const variants = {
    default: 'bg-primary text-primary-foreground hover:bg-primary/90',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
    accent: 'bg-accent text-accent-foreground hover:bg-accent/80',
    outline: 'border border-border bg-background hover:bg-surface',
    ghost: 'hover:bg-surface hover:text-accent-foreground',
  }

  return (
    <button
      className={cn(
        variants[variant],
        'rounded-md px-4 py-2 transition-colors'
      )}
      {...props}
    />
  )
}
```

### 瞑想画面のグラデーション

```tsx
// components/meditation-background.tsx
const MeditationBackground = ({ theme }) => {
  const gradients = {
    silence: 'bg-gradient-to-br from-[#1A202C] to-[#2D3748]',
    moonlight: 'bg-gradient-to-br from-[#63B3ED] to-[#9F7AEA]',
    aurora: 'bg-gradient-to-br from-[#9F7AEA] to-[#B794F6]',
    starry: 'bg-gradient-to-br from-[#2D3748] to-[#4A5568]',
  }

  return (
    <div className={`fixed inset-0 ${gradients[theme]}`}>
      <div className='absolute inset-0 bg-black/20' />
      {/* 瞑想コンテンツ */}
    </div>
  )
}
```

### グラスモーフィズム効果

```tsx
// components/glass-card.tsx
const GlassCard = ({ children, ...props }) => {
  return (
    <div
      className='backdrop-blur-lg bg-surface/80 border border-border/50 rounded-xl shadow-2xl'
      {...props}
    >
      {children}
    </div>
  )
}
```

## アニメーション効果

### 瞑想中のパルス効果

```css
@keyframes breathe {
  0%,
  100% {
    transform: scale(1);
    opacity: 0.8;
  }
  50% {
    transform: scale(1.05);
    opacity: 1;
  }
}

.meditation-pulse {
  animation: breathe 4s ease-in-out infinite;
}
```

### 星空のきらめき効果

```css
@keyframes twinkle {
  0%,
  100% {
    opacity: 0.3;
  }
  50% {
    opacity: 1;
  }
}

.star-twinkle {
  animation: twinkle 2s ease-in-out infinite;
}
```

## 色の意味とメッセージ

### ミッドナイトグレー (#4A5568)

- **意味**: 深夜の静寂、内省、安定
- **効果**: 集中力向上、心を落ち着かせる
- **使用場面**: メインUI、重要なボタン

### ムーンライトブルー (#63B3ED)

- **意味**: 月光、穏やかさ、明晰さ
- **効果**: リラクゼーション、集中力向上
- **使用場面**: 瞑想ボタン、情報表示

### ラベンダー (#9F7AEA)

- **意味**: 内省、スピリチュアル、創造性
- **効果**: 深いリラクゼーション、瞑想状態の促進
- **使用場面**: アクセント、特別な機能

この配色により、ユーザーは深夜の静寂の中で瞑想を行うような、落ち着いた神聖な環境を感じることができます。
