// لقطة ثابتة من جدول دوري نجوم العراق الرسمي كما ظهر في 15 كانون الأول 2026 — ليست جدولاً حياً
export const SOURCE_URL = 'https://iraqstarsleague.com/standings'
export type Row = { rank: number; ar: string; en: string; p: number; w: number; d: number; l: number; gf: number; ga: number; gd: number; pts: number; us?: boolean }
const r = (rank: number, ar: string, en: string, w: number, d: number, l: number, gf: number, ga: number, gd: number, pts: number): Row =>
  ({ rank, ar, en, p: 17, w, d, l, gf, ga, gd, pts, us: en === 'Al-Karma' })
export const table: Row[] = [
  r(1, 'الكرمة', 'Al-Karma', 11, 3, 3, 29, 16, 13, 36), r(2, 'الزوراء', 'Al-Zawraa', 10, 3, 4, 27, 15, 12, 33), r(3, 'النفط', 'Al-Naft', 8, 5, 4, 18, 13, 5, 29),
  r(4, 'نوروز', 'Newroz', 7, 7, 3, 20, 11, 9, 28), r(5, 'الجولان', 'Al-Jolan', 7, 6, 4, 27, 21, 6, 27), r(6, 'دهوك', 'Duhok', 6, 8, 3, 27, 19, 8, 26),
  r(7, 'الشرطة', 'Al-Shorta', 6, 8, 3, 17, 11, 6, 26), r(8, 'الميناء', 'Al-Mina\'a', 7, 5, 5, 19, 16, 3, 26), r(9, 'أربيل', 'Erbil', 6, 7, 4, 21, 14, 7, 25),
  r(10, 'غاز الشمال', 'Ghaz Al-Shamal', 5, 8, 4, 11, 11, 0, 23), r(11, 'الموصل', 'Mosul', 6, 4, 7, 19, 22, -3, 22), r(12, 'الطلبة', 'Al-Talaba', 4, 9, 4, 18, 21, -3, 21),
  r(13, 'القوة الجوية', 'Al-Quwa Al-Jawiya', 4, 8, 5, 19, 17, 2, 20), r(14, 'ديالى', 'Diyala', 4, 7, 6, 20, 25, -5, 19), r(15, 'زاخو', 'Zakho', 4, 7, 6, 14, 19, -5, 19),
  r(16, 'الكهرباء', 'Al-Kahrabaa', 3, 8, 6, 13, 18, -5, 17), r(17, 'الغراف', 'Al-Gharraf', 3, 7, 7, 13, 22, -9, 16), r(18, 'الكرخ', 'Al-Karkh', 3, 4, 10, 17, 26, -9, 13),
  r(19, 'نفط ميسان', 'Naft Maysan', 1, 8, 8, 10, 25, -15, 11), r(20, 'كربلاء', 'Karbala', 2, 4, 11, 16, 33, -17, 10),
]
// آخر خمس نتائج للكرمة في الدوري (الأحدث أولاً) من المصدر الرسمي؛ النتيجة بترتيب صاحب الأرض أولاً
type N = { ar: string; en: string }
export type Form = { home: N; away: N; hs: number; as: number; res: 'W' | 'D' | 'L' }
const k: N = { ar: 'الكرمة', en: 'Al-Karma' }
export const form: Form[] = [
  { home: k, away: { ar: 'الطلبة', en: 'Al-Talaba' }, hs: 1, as: 0, res: 'W' },
  { home: k, away: { ar: 'الجولان', en: 'Al-Jolan' }, hs: 2, as: 3, res: 'L' },
  { home: { ar: 'غاز الشمال', en: 'Ghaz Al-Shamal' }, away: k, hs: 0, as: 1, res: 'W' },
  { home: { ar: 'نوروز', en: 'Newroz' }, away: k, hs: 3, as: 2, res: 'L' },
  { home: k, away: { ar: 'نفط ميسان', en: 'Naft Maysan' }, hs: 4, as: 1, res: 'W' },
]
