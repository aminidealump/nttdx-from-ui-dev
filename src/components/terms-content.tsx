export function TermsContent() {
  return (
    <div className='space-y-4 text-sm'>
      <h3 className='font-semibold text-base'>利用規約</h3>

      <div className='space-y-3'>
        <section>
          <h4 className='font-medium mb-2'>第1条（適用）</h4>
          <p className='text-muted-foreground leading-relaxed'>
            本利用規約は、NTT健康保険組合（以下「当組合」）が提供するマインドフルネス瞑想Webシステム（以下「本サービス」）の利用に関して、利用者と当組合との間の権利義務関係を定めるものです。
          </p>
        </section>

        <section>
          <h4 className='font-medium mb-2'>第2条（利用登録）</h4>
          <p className='text-muted-foreground leading-relaxed'>
            利用者は、当組合の定める手続きに従い、本サービスの利用登録を申請するものとします。当組合は、申請内容を審査の上、適当と認める場合には利用登録を承認します。
          </p>
        </section>

        <section>
          <h4 className='font-medium mb-2'>第3条（個人情報の取り扱い）</h4>
          <p className='text-muted-foreground leading-relaxed'>
            当組合は、利用者の個人情報を「プライバシーポリシー」に従って適切に取り扱います。Fitbitデータを含む健康情報は、研究目的および個人の健康管理改善のためにのみ使用されます。
          </p>
        </section>

        <section>
          <h4 className='font-medium mb-2'>第4条（禁止事項）</h4>
          <p className='text-muted-foreground leading-relaxed'>
            利用者は、本サービスの利用にあたり、法令または公序良俗に反する行為、本サービスの運営を妨げる行為、その他当組合が不適切と判断する行為を行ってはなりません。
          </p>
        </section>

        <section>
          <h4 className='font-medium mb-2'>第5条（利用制限および登録抹消）</h4>
          <p className='text-muted-foreground leading-relaxed'>
            当組合は、利用者が本規約に違反した場合、または本サービスの適切な運営のために必要と判断した場合、事前の通知なく利用制限または登録抹消を行うことができます。
          </p>
        </section>
      </div>
    </div>
  )
}

export function PrivacyPolicyContent() {
  return (
    <div className='space-y-4 text-sm'>
      <h3 className='font-semibold text-base'>プライバシーポリシー</h3>

      <div className='space-y-3'>
        <section>
          <h4 className='font-medium mb-2'>収集する情報</h4>
          <p className='text-muted-foreground leading-relaxed'>
            当組合は、本サービスの提供にあたり、以下の情報を収集します：
            <br />
            ・基本情報（メールアドレス、氏名等）
            <br />
            ・Fitbitデバイスから取得される健康データ（歩数、睡眠時間、心拍数等）
            <br />
            ・瞑想記録および気分データ
            <br />
            ・アンケート回答内容
          </p>
        </section>

        <section>
          <h4 className='font-medium mb-2'>情報の利用目的</h4>
          <p className='text-muted-foreground leading-relaxed'>
            収集した情報は以下の目的で利用します：
            <br />
            ・パーソナライズされた瞑想プログラムの提供
            <br />
            ・健康状態の分析とフィードバック
            <br />
            ・サービス改善のための統計分析
            <br />
            ・研究目的（匿名化処理後）
          </p>
        </section>

        <section>
          <h4 className='font-medium mb-2'>情報の第三者提供</h4>
          <p className='text-muted-foreground leading-relaxed'>
            当組合は、法令に基づく場合を除き、利用者の同意なしに個人情報を第三者に提供することはありません。研究発表等では、個人を特定できない形で統計データを使用する場合があります。
          </p>
        </section>

        <section>
          <h4 className='font-medium mb-2'>データの保管と削除</h4>
          <p className='text-muted-foreground leading-relaxed'>
            収集したデータは適切なセキュリティ対策の下で保管されます。利用者からの削除要求があった場合、または法令で定められた保管期間を経過した場合、速やかに削除いたします。
          </p>
        </section>
      </div>
    </div>
  )
}
