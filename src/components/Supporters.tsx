import { Camera, Megaphone, Users } from 'lucide-react'
import type { Copy } from '../i18n'
import { Btn, Img, Reveal } from './ui'

const icons = [Camera, Megaphone, Users]

// قسم الجمهور: صورة 4.jpg دون وصفها بمباراة أو تاريخ محدد، ثم بطاقات "قريباً" بلا ادعاءات
export default function Supporters({ t }: { t: Copy }) {
  return (
    <Reveal id="supporters" className="section">
      <div className="wrap">
        <div className="fans">
          <Img src="/images/4.jpg" alt={t.fans.alt} missing={t.missing} className="fans-img" width={610} height={503} />
          <div className="fans-text"><h2>{t.fans.title}</h2><p className="body">{t.fans.text}</p><Btn href="#club">{t.fans.button}</Btn></div>
        </div>
        <ul className="soon-cards sup-soon" aria-label={t.fans.galleryTitle}>
          {t.fans.soonCards.map((n, i) => { const I = icons[i]; return (
            <li key={n} className="soon-card"><I size={26} aria-hidden /><span>{n}</span><small>{t.soon}</small></li>) })}
        </ul>
      </div>
    </Reveal>
  )
}
