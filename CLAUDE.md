# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 🎯 Project Overview

This is a personalized mindfulness meditation web system for NTT Health Insurance Union (健保) as a Proof of Concept (PoC). The system provides personalized healthcare services with stress management population approach testing on intervention/control groups of ~50 participants each.

## 🚀 Development Commands

```bash
# Start development server with Turbopack
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Run linting
pnpm lint

# Run linting with auto-fix
pnpm lint:fix

# Format code with Prettier
pnpm format

# Check formatting
pnpm format:check

# Run tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests with coverage
pnpm test:coverage
```

## 🏗️ Architecture & Tech Stack

- **Framework**: Next.js 15.4.1 (App Router)
- **Frontend**: React 19.1.0 with TypeScript
- **Styling**: Tailwind CSS v3 with PostCSS
- **Font**: Geist (Sans & Mono)
- **Package Manager**: pnpm
- **Linting**: ESLint with Next.js config

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout with fonts
│   ├── page.tsx          # Homepage (Next.js starter)
│   └── globals.css       # Global styles
```

## 🎨 Design System

- **Color Theme**: Midnight configuration (see docs/03_Midnight 配色詳細設計書.md)
- **PWA**: Mobile-first design approach
- **Responsive**: Supports both desktop and mobile interfaces

## 📚 Documentation

Comprehensive project documentation in `docs/` directory:

- `00_パーソナライズ・マインドフルネス瞑想Webシステム開発_ご提案資料_詳細.md` - Core proposal
- `01_被験者向けWebアプリ_画面構成設計.md` - UI/UX design specifications
- `02_画面遷移図.md` - User flow diagrams
- `03_Midnight配色詳細設計書.md` - Color scheme specifications
- `04_技術スタック詳細仕様書.md` - Technical stack details

## 🔄 PoC Flow

1. Consent acquisition (System)
2. Fitbit integration setup (System)
3. Pre-questionnaire (System)
4. Pre-data extraction (External)
5. Group assignment (External)
6. Mindfulness program delivery (System)
7. Data extraction (External)
8. Analysis & review (External)

## 🧪 Testing & Development Methodology

このプロジェクトは **t_wadaのテスト駆動開発** の原則に従って開発します：

### TDD (Test-Driven Development) の基本サイクル

1. **RED**: 失敗するテストを書く
2. **GREEN**: テストが通る最小限のコードを書く
3. **REFACTOR**: コードを改善する

### テスト戦略

- **単体テスト**: 各コンポーネントとユーティリティ関数のテスト
- **統合テスト**: コンポーネント間の連携テスト
- **E2Eテスト**: ユーザーシナリオに基づく画面遷移テスト
- **テストファースト**: 新機能開発前に必ずテストを先に書く

### テストフレームワーク

- **Vitest**: 単体テスト・統合テスト
- **React Testing Library**: Reactコンポーネントテスト
- **Playwright**: E2Eテスト（検討中）

### 品質保証

- テストカバレッジ90%以上を目標
- 継続的インテグレーション（CI）での自動テスト実行
- コードレビュー時のテスト観点チェック

## 🚦 Current Status

- Initial Next.js setup complete
- Design system and color theme finalized
- PWA mobile-first architecture planned
- Documentation structure established
