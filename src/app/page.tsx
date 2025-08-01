import { redirect } from 'next/navigation'

export default function IndexPage() {
  // モック認証チェック（実際のアプリではセッションやトークンを確認）
  const isAuthenticated = false // 仮の認証状態

  if (isAuthenticated) {
    redirect('/home')
  } else {
    redirect('/login')
  }
}
