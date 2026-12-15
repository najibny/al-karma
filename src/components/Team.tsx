import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import type { Copy } from '../i18n'
import { squad, type Player } from '../data/squad'
import { Img, Reveal } from './ui'
import Carousel from './Carousel'

// بطاقة لاعب: الزر يفتح التفاصيل باللمس أو لوحة المفاتيح (aria-expanded)، والتحويم يضخّم العلامة المائية فقط — لا شيء أساسي يعتمد على التحويم.
// الحقول غير المتوفرة تظهر "بانتظار التأكيد" دون اختلاق
function PlayerCard({ p, t, k }: { p: Player; t: Copy; k: number }) {
  const [open, setOpen] = useState(false)
  const id = `pc-${k}`
  return (
    <div className={`pcard ${open ? 'is-open' : ''}`}>
      <button type="button" className="pcard-btn" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <span className="pcard-photo">
          {p.photo ? <Img src={p.photo} alt={p.name ?? ''} missing={t.missing} className="pcard-img" /> : <Img src="/images/0.png" alt="" missing={t.missing} className="pcard-mark" />}
          <span className="pcard-num" dir="ltr"><small className="sr-only">{t.team.shirt}</small>{p.number ?? '—'}</span>
        </span>
        <span className="pcard-body">
          <span className="pcard-name">{p.name ?? t.team.soonCard}</span>
          <span className="pcard-hint">{open ? t.team.hideHint : t.team.tapHint}<ChevronDown size={16} aria-hidden /></span>
        </span>
      </button>
      <dl id={id} className="pcard-details" hidden={!open}>
        <div><dt>{t.team.nameL}</dt><dd>{p.name ?? t.tbc}</dd></div>
        <div><dt>{t.team.posL}</dt><dd>{p.position ?? t.tbc}</dd></div>
        <div><dt>{t.team.shirt}</dt><dd dir="ltr">{p.number ?? t.tbc}</dd></div>
      </dl>
    </div>
  )
}

export default function Team({ t }: { t: Copy }) {
  return (
    <Reveal id="team" className="section team-sec">
      <div className="wrap">
        <header className="sec-head"><h2>{t.team.title}</h2><p className="body">{t.team.text}</p></header>
        <figure className="team-photo"><Img src="/images/8.jpg" alt={t.team.alt} missing={t.missing} width={2048} height={1366} /></figure>
        <h3 className="grp-title">{t.team.cardsTitle}</h3>
        <Carousel className="car-squad" label={t.team.carousel} prev={t.match.prevL} next={t.match.nextL} item={t.match.item} of={t.hero.of}
          items={squad.map((p, k) => <PlayerCard key={k} p={p} t={t} k={k} />)} />
        <p className="tbc"><span className="chip">{t.team.provisional}</span><span>{t.team.cardsNote}</span></p>
      </div>
    </Reveal>
  )
}
