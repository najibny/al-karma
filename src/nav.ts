import type { Copy } from './i18n'
// هيكل التنقل: العنصر بلا href يظهر بحالة "قريباً" ولا يرتبط بأي وجهة وهمية
export type NavKey = keyof Copy['nav']
export type NavLeaf = { key: NavKey; href?: string }
export type NavEntry = NavLeaf & { children?: NavLeaf[] }
export const nav: NavEntry[] = [
  { key: 'home', href: '#home' },
  { key: 'club', children: [{ key: 'club', href: '#club' }, { key: 'academy' }, { key: 'sports' }, { key: 'partners', href: '#partners' }] },
  { key: 'football', children: [{ key: 'team', href: '#team' }, { key: 'matches', href: '#matches' }, { key: 'standings', href: '#standings' }] },
  { key: 'news', href: '#news' },
  { key: 'supporters', href: '#supporters' },
  { key: 'more', children: [{ key: 'tickets' }, { key: 'shop' }, { key: 'media' }, { key: 'contact' }] },
]
// مجموعات التذييل: روابط حقيقية فقط
export const footerGroups: { key: NavKey; items: NavLeaf[] }[] = [
  { key: 'club', items: [{ key: 'home', href: '#home' }, { key: 'club', href: '#club' }, { key: 'supporters', href: '#supporters' }, { key: 'partners', href: '#partners' }] },
  { key: 'football', items: [{ key: 'team', href: '#team' }, { key: 'matches', href: '#matches' }, { key: 'standings', href: '#standings' }, { key: 'news', href: '#news' }] },
]
