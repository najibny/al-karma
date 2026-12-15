import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { CheckCircle2, MinusCircle, XCircle, ExternalLink, Timer } from 'lucide-react'
import type { Copy } from '../i18n'
import { matches, type Match, type TeamId } from '../data/matches'
import { Img, Reveal } from './ui'
import Carousel from './Carousel'

const featured = matches.find((m) => !m.done && m.kickoff)!
const KICKOFF = new Date(featured.kickoff!).getTime() // إزاحة +03:00 الصريحة تعني توقيت بغداد لكل المتصفحات

// عدّ تنازلي يُحدَّث كل ثانية (نص فقط بلا حركة للأرقام)، ويتوقف نهائياً عند الصفر فلا تظهر قيمة سالبة
function useRemaining() {
  const [left, setLeft] = useState(() => KICKOFF - Date.now())
  useEffect(() => {
    if (KICKOFF - Date.now() <= 0) { setLeft(0); return }
    const id = setInterval(() => { const l = KICKOFF - Date.now(); setLeft(l); if (l <= 0) clearInterval(id) }, 1000)
    return () => clearInterval(id)
  }, [])
  return left
}

const initials: Record<TeamId, string> = { karma: 'KR', nasiriya: 'NS', zawraa: 'ZW', gharraf: 'GH', kahraba: 'KH', talaba: 'TL', jolan: 'JL', ghaz: 'GS' }
function Cell({ t, id, score }: { t: Copy; id: TeamId; score?: number }) {
  return (
    <div className={`team-col ${id === 'karma' ? 'is-us' : ''}`}>
      {id === 'karma' ? <Img src="/images/0.png" alt="" missing={t.missing} className="team-crest" width={56} height={56} />
        : <span className="team-initials" aria-hidden dir="ltr">{initials[id]}</span>}
      <span className="team-name">{t.match.teams[id]}</span>
      {score !== undefined && <span className="team-score" dir="ltr">{score}</span>}
    </div>
  )
}
function Source({ t, m }: { t: Copy; m: Match }) {
  return <a className="source" href={m.url} target="_blank" rel="noopener noreferrer">{t.match.source}<ExternalLink size={15} aria-hidden /><span className="sr-only"> — {t.match.teams[m.home]} / {t.match.teams[m.away]} {t.match.newTab}</span></a>
}
// نتيجة الكرمة نفسه (فوز/تعادل/خسارة) تُعرض بنص وأيقونة ولون معاً — لا اعتماد على اللون وحده
export const outcome = (m: Match): 'W' | 'D' | 'L' => { const k = m.home === 'karma' ? m.hs! : m.as!, o = m.home === 'karma' ? m.as! : m.hs!; return k > o ? 'W' : k < o ? 'L' : 'D' }
export function Out({ t, o }: { t: Copy; o: 'W' | 'D' | 'L' }) {
  const I = o === 'W' ? CheckCircle2 : o === 'D' ? MinusCircle : XCircle
  return <span className={`out out-${o}`}><I size={18} aria-hidden />{t.st.res[o]}</span>
}
function WhenLine({ t, m }: { t: Copy; m: Match }) {
  return (
    <p className="kick"><Timer size={16} aria-hidden />
      <time dateTime={m.kickoff ?? m.iso}>{t.match.dates[m.date]}{m.time ? <> · <span dir="ltr">{m.time}</span> {t.match.iraqTime}</> : <> · <span className="pend">{t.match.tbcTime}</span></>}</time></p>
  )
}
const enter = { initial: { opacity: 0.5, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-40px' }, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } }

function Card({ t, m }: { t: Copy; m: Match }) {
  const mm = t.match
  return (
    <motion.article className={`mcard ${m.done ? `res-${outcome(m)}` : ''}`} aria-label={`${mm.teams[m.home]} ${m.done ? `${m.hs} – ${m.as} ` : mm.vs + ' '}${mm.teams[m.away]}`} {...enter}>
      <p className="tags">
        {m.done ? <Out t={t} o={outcome(m)} /> : <span className="status st-up">{mm.upcomingTag}</span>}
        <span className="scope scope-isl">{mm.scope[m.comp]}</span>
      </p>
      <p className="comp"><strong>{mm.comps[m.comp]}</strong><span>{m.detail && mm.details[m.detail]}{m.detail && m.done && ' · '}{m.done && <time dateTime={m.iso}>{mm.dates[m.date]}</time>}</span></p>
      {m.done
        ? <div className="res-teams"><Cell t={t} id={m.home} score={m.hs} /><span className="dash" aria-hidden>–</span><Cell t={t} id={m.away} score={m.as} /></div>
        : <><div className="res-teams"><Cell t={t} id={m.home} /><span className="vs">{mm.vs}</span><Cell t={t} id={m.away} /></div><WhenLine t={t} m={m} /></>}
      {m.done && <p className="ft">{mm.full}</p>}
      <Source t={t} m={m} />
    </motion.article>
  )
}

export default function MatchCentre({ t }: { t: Copy }) {
  const left = useRemaining()
  const m = t.match, f = featured
  const total = Math.max(0, Math.floor(left / 1000))
  const parts: [number, string][] = [[Math.floor(total / 86400), m.d], [Math.floor((total % 86400) / 3600), m.h], [Math.floor((total % 3600) / 60), m.m], [total % 60, m.s]]
  const upcoming = matches.filter((x) => !x.done && x.id !== f.id)
  const done = matches.filter((x) => x.done)
  const big = (
    <motion.article className="fixture mc-fx" aria-labelledby="fx-title" {...enter}>
      <div className="fx-pitch" aria-hidden><i /><i /></div>
      <p className="card-label" id="fx-title">{m.next}</p>
      <p className="tags"><span className="status st-up">{m.upcomingTag}</span><span className={`scope scope-${f.comp}`}>{m.scope[f.comp]}</span></p>
      <p className="comp"><strong>{m.comps[f.comp]}</strong><span>{f.detail && m.details[f.detail]}</span></p>
      <div className="fx-teams"><Cell t={t} id={f.home} /><span className="vs">{m.vs}</span><Cell t={t} id={f.away} /></div>
      <WhenLine t={t} m={f} />
      {left > 0 ? (
        <div className="count" role="timer" aria-label={m.countdown}>
          {parts.map(([n, l]) => <div key={l}><span dir="ltr">{String(n).padStart(2, '0')}</span><small>{l}</small></div>)}
        </div>
      ) : <p className="awaiting"><strong>{m.awaiting}</strong><span>{m.awaitingNote}</span></p>}
      <Source t={t} m={f} />
    </motion.article>
  )
  return (
    <Reveal id="matches" className="section matches">
      <div className="wrap">
        <header className="sec-head"><h2>{m.title}</h2><p className="body">{m.lead}</p></header>
        {/* مجموعتان متجاورتان على الشاشات العريضة (قادمة | نتائج) بفاصل واضح، وشريطان قابلان للسحب على الجوال */}
        <div className="mc-cols">
          <section className="mc-group" aria-labelledby="mc-up">
            <h3 id="mc-up" className="grp-title">{m.upcomingTitle}</h3>
            <Carousel grid firstWide label={m.upLabel} prev={m.prevL} next={m.nextL} item={m.item} of={t.hero.of} start={0}
              items={[big, ...upcoming.map((x) => <Card key={x.id} t={t} m={x} />)]} />
          </section>
          <section className="mc-group mc-res" aria-labelledby="mc-res">
            <h3 id="mc-res" className="grp-title">{m.results}</h3>
            <Carousel grid label={m.resLabel} prev={m.prevL} next={m.nextL} item={m.item} of={t.hero.of}
              items={done.map((x) => <Card key={x.id} t={t} m={x} />)} />
          </section>
        </div>
        <p className="data-note">{m.note}</p>
      </div>
    </Reveal>
  )
}
