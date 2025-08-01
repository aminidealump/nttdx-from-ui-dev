'use client'

import { MobileHeader } from '@/components/layout/mobile-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ChevronLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function PrivacyPage() {
  const router = useRouter()

  return (
    <div className='min-h-screen bg-background'>
      <MobileHeader
        title='プライバシーポリシー'
        leftAction={{
          icon: <ChevronLeft className='h-5 w-5' />,
          onPress: () => router.back(),
          label: '戻る',
        }}
      />

      <main className='p-4 pb-20'>
        <Card>
          <CardHeader>
            <CardTitle className='text-lg'>プライバシーポリシー</CardTitle>
          </CardHeader>
          <CardContent className='prose prose-sm dark:prose-invert max-w-none'>
            <p className='text-sm text-muted-foreground'>
              最終更新日: 2025年7月18日
            </p>

            <h3 className='text-base font-semibold mt-6'>1. はじめに</h3>
            <p className='text-sm'>
              NTT健康保険組合（以下「当組合」といいます。）は、マインドフルネス瞑想アプリケーション
              （以下「本アプリ」といいます。）をご利用いただく皆様（以下「ユーザー」といいます。）の
              プライバシーを尊重し、個人情報を保護することを重要な責務と考えています。
            </p>

            <h3 className='text-base font-semibold mt-6'>2. 収集する情報</h3>
            <p className='text-sm'>当組合は、以下の情報を収集します：</p>
            <ul className='text-sm list-disc pl-5 space-y-1'>
              <li>アカウント情報（メールアドレス、パスワード）</li>
              <li>プロフィール情報（氏名、性別、年齢など）</li>
              <li>健康関連データ（瞑想実施記録、アンケート回答）</li>
              <li>
                Fitbitデバイスから取得するデータ（心拍数、睡眠データ、活動データ）
              </li>
              <li>アプリ利用状況（ログイン履歴、機能利用状況）</li>
            </ul>

            <h3 className='text-base font-semibold mt-6'>3. 情報の利用目的</h3>
            <p className='text-sm'>収集した情報は、以下の目的で利用します：</p>
            <ul className='text-sm list-disc pl-5 space-y-1'>
              <li>本アプリのサービス提供および運営</li>
              <li>パーソナライズされた瞑想プログラムの提供</li>
              <li>健康状態の分析とフィードバック</li>
              <li>サービスの改善および新機能の開発</li>
              <li>統計データの作成（個人を特定できない形式）</li>
              <li>お問い合わせへの対応</li>
            </ul>

            <h3 className='text-base font-semibold mt-6'>4. 第三者への提供</h3>
            <p className='text-sm'>
              当組合は、以下の場合を除き、ユーザーの個人情報を第三者に提供することはありません：
            </p>
            <ul className='text-sm list-disc pl-5 space-y-1'>
              <li>ユーザーの同意がある場合</li>
              <li>法令に基づく場合</li>
              <li>人の生命、身体または財産の保護のために必要がある場合</li>
              <li>
                公衆衛生の向上または児童の健全な育成の推進のために特に必要がある場合
              </li>
            </ul>

            <h3 className='text-base font-semibold mt-6'>5. 情報の安全管理</h3>
            <p className='text-sm'>
              当組合は、収集した個人情報の漏洩、滅失または毀損の防止その他の安全管理のために、
              適切な技術的および組織的措置を講じます。
            </p>

            <h3 className='text-base font-semibold mt-6'>6. Cookieの使用</h3>
            <p className='text-sm'>
              本アプリは、サービスの品質向上のためにCookieを使用することがあります。
              ユーザーは、ブラウザの設定によりCookieの使用を拒否することができますが、
              その場合、本アプリの一部機能が利用できなくなる可能性があります。
            </p>

            <h3 className='text-base font-semibold mt-6'>
              7. 個人情報の開示・訂正・削除
            </h3>
            <p className='text-sm'>
              ユーザーは、当組合に対して自己の個人情報の開示、訂正、削除を求めることができます。
              これらの請求を行う場合は、本アプリ内の設定画面または当組合への問い合わせ窓口からご連絡ください。
            </p>

            <h3 className='text-base font-semibold mt-6'>
              8. プライバシーポリシーの変更
            </h3>
            <p className='text-sm'>
              当組合は、必要に応じて本プライバシーポリシーを変更することがあります。
              重要な変更を行う場合は、本アプリ内での通知その他の適切な方法により、ユーザーに通知します。
            </p>

            <h3 className='text-base font-semibold mt-6'>9. お問い合わせ</h3>
            <p className='text-sm'>
              本プライバシーポリシーに関するお問い合わせは、以下の窓口までご連絡ください：
            </p>
            <div className='mt-2 p-3 bg-muted rounded-lg'>
              <p className='text-sm'>NTT健康保険組合 個人情報保護担当</p>
              <p className='text-sm'>メール: privacy@ntt-kenpo.jp</p>
              <p className='text-sm'>電話: 03-xxxx-xxxx（平日9:00-17:00）</p>
            </div>

            <div className='mt-8 p-4 bg-muted rounded-lg'>
              <p className='text-sm text-center'>以上</p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
