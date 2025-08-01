'use client'

import { MobileHeader } from '@/components/layout/mobile-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ChevronLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function TermsPage() {
  const router = useRouter()

  return (
    <div className='min-h-screen bg-background'>
      <MobileHeader
        title='利用規約'
        leftAction={{
          icon: <ChevronLeft className='h-5 w-5' />,
          onPress: () => router.back(),
          label: '戻る',
        }}
      />

      <main className='p-4 pb-20'>
        <Card>
          <CardHeader>
            <CardTitle className='text-lg'>
              マインドフルネス瞑想アプリ利用規約
            </CardTitle>
          </CardHeader>
          <CardContent className='prose prose-sm dark:prose-invert max-w-none'>
            <p className='text-sm text-muted-foreground'>
              最終更新日: 2025年7月18日
            </p>

            <h3 className='text-base font-semibold mt-6'>第1条（総則）</h3>
            <p className='text-sm'>
              本利用規約（以下「本規約」といいます。）は、NTT健康保険組合（以下「当組合」といいます。）が提供する
              マインドフルネス瞑想アプリケーション（以下「本アプリ」といいます。）の利用条件を定めるものです。
            </p>

            <h3 className='text-base font-semibold mt-6'>第2条（利用登録）</h3>
            <p className='text-sm'>
              1.
              本アプリの利用を希望する者は、本規約に同意の上、当組合の定める方法によって利用登録を申請し、
              当組合がこれを承認することによって、利用登録が完了するものとします。
            </p>
            <p className='text-sm'>
              2.
              当組合は、利用登録の申請者に以下の事由があると判断した場合、利用登録の申請を承認しないことがあり、
              その理由については一切の開示義務を負わないものとします。
            </p>

            <h3 className='text-base font-semibold mt-6'>
              第3条（個人情報の取扱い）
            </h3>
            <p className='text-sm'>
              当組合は、本アプリの利用によって取得する個人情報については、当組合「プライバシーポリシー」に従い
              適切に取り扱うものとします。
            </p>

            <h3 className='text-base font-semibold mt-6'>第4条（禁止事項）</h3>
            <p className='text-sm'>
              ユーザーは、本アプリの利用にあたり、以下の行為をしてはなりません。
            </p>
            <ul className='text-sm list-disc pl-5 space-y-1'>
              <li>法令または公序良俗に違反する行為</li>
              <li>犯罪行為に関連する行為</li>
              <li>
                当組合、他のユーザー、またはその他第三者の知的財産権、肖像権、プライバシー、名誉その他の権利または利益を侵害する行為
              </li>
              <li>本アプリの運営を妨害するおそれのある行為</li>
              <li>不正アクセスをし、またはこれを試みる行為</li>
              <li>他のユーザーに関する個人情報等を収集または蓄積する行為</li>
              <li>その他、当組合が不適切と判断する行為</li>
            </ul>

            <h3 className='text-base font-semibold mt-6'>
              第5条（本アプリの提供の停止等）
            </h3>
            <p className='text-sm'>
              当組合は、以下のいずれかの事由があると判断した場合、ユーザーに事前に通知することなく
              本アプリの全部または一部の提供を停止または中断することができるものとします。
            </p>

            <h3 className='text-base font-semibold mt-6'>第6条（免責事項）</h3>
            <p className='text-sm'>
              1.
              当組合は、本アプリに事実上または法律上の瑕疵（安全性、信頼性、正確性、完全性、有効性、
              特定の目的への適合性、セキュリティなどに関する欠陥、エラーやバグ、権利侵害などを含みます。）
              がないことを明示的にも黙示的にも保証しておりません。
            </p>
            <p className='text-sm'>
              2.
              当組合は、本アプリに起因してユーザーに生じたあらゆる損害について、
              当組合の故意または重過失による場合を除き、一切の責任を負いません。
            </p>

            <h3 className='text-base font-semibold mt-6'>
              第7条（利用規約の変更）
            </h3>
            <p className='text-sm'>
              当組合は、必要と判断した場合には、ユーザーに通知することなくいつでも本規約を変更することができるものとします。
              なお、本規約の変更後、本アプリの利用を開始した場合には、当該ユーザーは変更後の規約に同意したものとみなします。
            </p>

            <h3 className='text-base font-semibold mt-6'>
              第8条（準拠法・裁判管轄）
            </h3>
            <p className='text-sm'>
              1. 本規約の解釈にあたっては、日本法を準拠法とします。
            </p>
            <p className='text-sm'>
              2.
              本アプリに関して紛争が生じた場合には、当組合の本店所在地を管轄する裁判所を専属的合意管轄とします。
            </p>

            <div className='mt-8 p-4 bg-muted rounded-lg'>
              <p className='text-sm text-center'>以上</p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
