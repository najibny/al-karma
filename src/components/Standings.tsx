import { useState } from 'react'
import { motion } from 'motion/react'
import { ExternalLink } from 'lucide-react'
import type { Copy, Lang } from '../i18n'
import { table, form, SOURCE_URL, type Row } from '../data/standings'
import { Img, Reveal } from './ui'
import { Out } from './MatchCentre'

// أحرف أولى نصية للأندية التي لا يوجد لها شعار محلي (لا تنزيل شعارات خارجية)
const ini = (en: string) => { const w = en.replace(/^Al-/, '').split(/\s+/); return (w.length > 1 ? w[0][0] + w[1][0] : w[0].slice(0, 2)).toUpperCase() }
const sign = (n: number) => (n > 0 ? `+${n}` : String(n))
const Badge = ({ r, t }: { r: Row; t: Copy }) => r.us
  ? <Img src="/images/0.png" alt="" missing={t.missing} className="club-crest" width={28} height={28} />
  : <span className="club-init" aria-hidden dir="ltr">{ini(r.en)}</span>
const keys = ['p', 'w', 'd', 'l', 'gf', 'ga', 'gd'] as const

export default function Standings({ t, lang }: { t: Copy; lang: Lang }) {
  const s = t.st
  const [all, setAll] = useState(false)
  const num = (r: Row, k: (typeof keys)[number]) => (k === 'gd' ? sign(r.gd) : r[k])
  return (
    <Reveal id="standings" className="section standings">
      <div className="wrap">
        <header className="sec-head"><h2>{s.title}</h2><p className="body">{s.lead}</p></header>
        <div className="st-meta"><span className="chip">{s.season}</span><span className="chip">{s.asOf}</span><span className="chip chip-soft">{s.snapshot}</span></div>

        {/* الحاسوب/اللوح: جدول كامل بعناوين أعمدة مكتوبة بالكامل (بلا تلميحات مخفية) */}
        <div className="st-scroll st-desktop" role="region" tabIndex={0} aria-label={s.tableLabel}>
          <table className="st">
            <caption className="sr-only">{s.title} — {s.season} — {s.asOf}</caption>
            <thead><tr>
              <th scope="col" className="c-rank">{s.cols.rank.s}<span className="sr-only">{s.cols.rank.f}</span></th>
              <th scope="col" className="c-club">{s.cols.club.f}</th>
              {keys.map((k) => <th scope="col" key={k} className="num">{s.cols[k].s}</th>)}
              <th scope="col" className="num">{s.cols.pts.s}</th>
            </tr></thead>
            <tbody>
              {table.map((r, k) => (
                <motion.tr key={r.rank} className={r.us ? 'is-us' : ''} aria-current={r.us ? 'true' : undefined}
                  initial={{ opacity: 0.35, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -40px 0px' }} transition={{ duration: 0.4, delay: Math.min(k, 8) * 0.035 }}>
                  <th scope="row" className="c-rank num">{r.rank}</th>
                  <td className="c-club"><span className="club"><Badge r={r} t={t} /><span>{lang === 'ar' ? r.ar : r.en}</span></span></td>
                  {keys.map((c) => <td key={c} className="num" dir="ltr">{num(r, c)}</td>)}
                  <td className="num pts" dir="ltr">{r.pts}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* الجوال: بطاقات صفوف بدل الجدول العريض — كل حقل بتسمية مكتوبة ظاهرة، ولا تمرير أفقي */}
        <div className="st-mobile">
          <ul className="st-cards" aria-label={s.tableLabel}>
            {(all ? table : table.slice(0, 8)).map((r) => (
              <li key={r.rank} className={`stc ${r.us ? 'is-us' : ''}`} aria-current={r.us ? 'true' : undefined}>
                <div className="stc-top"><span className="stc-rank">{r.rank}</span><span className="club"><Badge r={r} t={t} /><b>{lang === 'ar' ? r.ar : r.en}</b></span>
                  <span className="stc-pts"><b dir="ltr">{r.pts}</b><small>{s.cols.pts.s}</small></span></div>
                <dl className="stc-stats">{keys.map((k) => <div key={k}><dt>{s.cols[k].s}</dt><dd dir="ltr">{num(r, k)}</dd></div>)}</dl>
              </li>
            ))}
          </ul>
          <button type="button" className="btn btn-ghost st-toggle" aria-expanded={all} onClick={() => setAll(!all)}>{all ? s.showLess : s.showAll}</button>
        </div>

        <div className="form">
          <h3 className="grp-title">{s.formTitle} <span>{s.formNote}</span></h3>
          <ul className="form-list">
            {form.map((f, k) => (
              <li key={k}><Out t={t} o={f.res} /><span className="form-line"><span>{f.home[lang]}</span> <b dir="ltr">{f.hs}–{f.as}</b> <span>{f.away[lang]}</span></span></li>
            ))}
          </ul>
        </div>
        <p className="data-note">{s.note} <a className="source inline" href={SOURCE_URL} target="_blank" rel="noopener noreferrer">{s.source}<ExternalLink size={14} aria-hidden /><span className="sr-only"> {t.match.newTab}</span></a></p>
      </div>
    </Reveal>
  )
}
