import type { Config } from 'tailwindcss'

/** @type {import('tailwindcss').Config} */
const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    // モバイルファースト・ブレークポイント
    screens: {
      xs: '320px', // 小型スマホ（iPhone SE 1st gen）
      sm: '375px', // 標準スマホ（iPhone 12/13/14 mini）
      md: '414px', // 大型スマホ（iPhone 12/13/14 Pro Max）
      lg: '768px', // タブレット（iPad mini）
      xl: '1024px', // デスクトップ・大型タブレット
      '2xl': '1280px', // 大型デスクトップ
    },
    extend: {
      colors: {
        // Midnightメディテーションテーマの配色
        primary: '#4A5568', // ミッドナイトグレー
        secondary: '#63B3ED', // ムーンライトブルー
        accent: '#9F7AEA', // ラベンダー
        background: '#1A202C', // ダークネイビー
        surface: '#2D3748', // スレートグレー
        foreground: '#F7FAFC', // ムーンホワイト
        border: '#4A5568', // ミディアムグレー
        muted: '#718096', // グレー
        success: '#68D391', // ソフトグリーン
        warning: '#F6AD55', // アンバー
        error: '#FC8181', // ソフトレッド
        info: '#63B3ED', // ムーンライトブルー
        // モバイル専用カラー
        'midnight-dark': '#1A202C',
        'midnight-light': '#2D3748',
      },
      // モバイル最適化用のスペーシング
      spacing: {
        'safe-area-top': 'env(safe-area-inset-top)',
        'safe-area-bottom': 'env(safe-area-inset-bottom)',
        'safe-area-left': 'env(safe-area-inset-left)',
        'safe-area-right': 'env(safe-area-inset-right)',
      },
      // タッチフレンドリーなサイズ
      minHeight: {
        touch: '44px',
        'touch-lg': '48px',
      },
      minWidth: {
        touch: '44px',
        'touch-lg': '48px',
      },
      // アニメーション
      animation: {
        'pull-refresh': 'pull-refresh 0.3s ease-out',
        ripple: 'ripple 0.6s linear',
        'bounce-in': 'bounce-in 0.3s ease-out',
      },
      keyframes: {
        'pull-refresh': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        ripple: {
          '0%': { transform: 'scale(0)', opacity: '1' },
          '100%': { transform: 'scale(4)', opacity: '0' },
        },
        'bounce-in': {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
    // カスタムプラグイン: セーフエリア対応
    function ({ addUtilities }: any) {
      const newUtilities = {
        '.safe-area-top': {
          'padding-top': 'env(safe-area-inset-top)',
        },
        '.safe-area-bottom': {
          'padding-bottom': 'env(safe-area-inset-bottom)',
        },
        '.safe-area-left': {
          'padding-left': 'env(safe-area-inset-left)',
        },
        '.safe-area-right': {
          'padding-right': 'env(safe-area-inset-right)',
        },
        '.safe-area-inset': {
          'padding-top': 'env(safe-area-inset-top)',
          'padding-bottom': 'env(safe-area-inset-bottom)',
          'padding-left': 'env(safe-area-inset-left)',
          'padding-right': 'env(safe-area-inset-right)',
        },
      }
      addUtilities(newUtilities)
    },
  ],
} satisfies Config

export default config
