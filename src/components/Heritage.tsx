import { Landmark } from 'lucide-react'
import type { Copy } from '../i18n'
import { Btn, Img, Reveal } from './ui'

// تاريخ النادي: لا معلومات تاريخية معتمدة بعد، لذا لوحة بالشعار وحالة "بانتظار التأكيد" بدل أي ادعاء
export default function Heritage({ t }: { t: Copy }) {
  return (
    <Reveal id="heritage" className="section">
      <div className="wrap heritage">
        <figure className="heritage-media heritage-crest"><Img src="/images/0.png" alt={t.crestAlt} missing={t.missing} width={700} height={700} /></figure>
        <div className="heritage-text">
          <p className="eyebrow gold"><Landmark size={15} aria-hidden />{t.heritage.eyebrow}</p>
          <h2>{t.heritage.title}</h2>
          <p className="body">{t.heritage.text}</p>
          <p style={{ marginBlockStart: '1rem' }}><span className="chip">{t.tbc}</span></p>
          <Btn href="#stories" variant="ghost">{t.heritage.button}</Btn>
        </div>
      </div>
    </Reveal>
  )
}
