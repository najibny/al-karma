import { Handshake } from 'lucide-react'
import type { Copy } from '../i18n'
import { Reveal } from './ui'

// مساحة الشركاء: رسالة هادئة فقط، بلا أسماء أو شعارات مختلقة
export default function Partners({ t }: { t: Copy }) {
  return (
    <Reveal id="partners" className="section partners-sec">
      <div className="wrap partners"><Handshake size={26} aria-hidden /><div><h2>{t.partners.title}</h2><p className="body">{t.partners.text}</p></div></div>
    </Reveal>
  )
}
