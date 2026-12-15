import type { Copy } from '../i18n'
import { footerGroups } from '../nav'
import { Img } from './ui'

export default function Footer({ t }: { t: Copy }) {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <div className="brand">
            <Img src="/images/0.png" alt={t.crestAlt} missing="QJ" className="footer-crest" width={64} height={64} />
            <span className="brand-text"><strong>{t.club}</strong><small>{t.city}</small></span>
          </div>
          <p>{t.footer.line}</p>
        </div>
        <nav aria-label={t.footer.navLabel} className="footer-cols">
          {footerGroups.map((g) => (
            <div key={g.key}><h2>{t.nav[g.key]}</h2><ul>{g.items.map((i) => <li key={i.key}><a href={i.href}>{t.nav[i.key]}</a></li>)}</ul></div>
          ))}
          {/* لا روابط تواصل أو تواصل اجتماعي موثقة في المشروع، لذا حالة محايدة فقط */}
          <div><h2>{t.footer.connect}</h2><p className="soon-note">{t.footer.connectSoon}</p></div>
        </nav>
      </div>
      <p className="wrap disclaimer"><span lang="ar">تصوّر تجريبي غير رسمي</span><span aria-hidden> / </span><span lang="en">Unofficial concept prototype</span></p>
    </footer>
  )
}
