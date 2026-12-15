import type { Copy } from '../i18n'
import { Reveal } from './ui'

// لمحة النادي: ثلاث حقائق ثابتة فقط، والرقم 3 (الثلاثية) هو البطاقة المميزة
export default function Stats({ t }: { t: Copy }) {
  return (
    <Reveal id="club" className="section snapshot">
      <div className="wrap snapshot-grid">
        <div><h2>{t.snap.title}</h2><p className="body">{t.snap.text}</p><p className="data-note">{t.snap.note}</p></div>
        <ul className="stats">
          {t.snap.stats.map(([n, l], i) => (
            <li key={n} className={`stat ${i === 1 ? 'stat-feature' : ''}`}><span className="stat-num" dir="ltr">{n}</span><span className="stat-label">{l}</span></li>
          ))}
        </ul>
      </div>
    </Reveal>
  )
}
