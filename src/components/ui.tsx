import { useState, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { ImageOff } from 'lucide-react'

// صورة مع بديل أنيق بالـ CSS إذا تعذّر تحميل الملف — بلا أي صورة خارجية
type ImgProps = { src: string; alt: string; missing: string; className?: string; width?: number; height?: number; srcSet?: string; sizes?: string; eager?: boolean }
export function Img({ src, alt, missing, className = '', width, height, srcSet, sizes, eager }: ImgProps) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div className={`img-fallback ${className}`} role="img" aria-label={alt}><ImageOff aria-hidden size={28} /><span>{missing}</span></div>
  return <img src={src} srcSet={srcSet} sizes={sizes} width={width} height={height} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" onError={() => setFailed(true)} />
}

// ظهور خفيف عند التمرير: النص يبقى مرئياً منذ البداية (الشفافية لا تبدأ من الصفر)
export function Reveal({ children, className = '', id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <motion.section id={id} className={className} initial={{ opacity: 0.4, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.section>
  )
}

// أزرار تنقل داخلية حقيقية؛ السهم ينعكس تلقائياً في اتجاه RTL عبر CSS
export function Btn({ href, children, variant = 'primary', icon }: { href: string; children: ReactNode; variant?: 'primary' | 'ghost'; icon?: ReactNode }) {
  return <a href={href} className={`btn btn-${variant}`}>{children}{icon && <span className="btn-icon" aria-hidden>{icon}</span>}</a>
}
