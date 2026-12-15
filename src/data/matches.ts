// بيانات ثابتة من المصدر الرسمي (iraqstarsleague.com/teams/al-karma) بتاريخ 15 كانون الأول 2026 — ليست مباشرة وتُراجع قبل الإطلاق
// المباريات بلا توقيت في المصدر الرسمي تُعرض "توقيت المباراة يحدد لاحقاً" دون اختلاق وقت
export type TeamId = 'karma' | 'nasiriya' | 'zawraa' | 'gharraf' | 'kahraba' | 'talaba' | 'jolan' | 'ghaz'
export type CompId = 'isl' | 'cup'
export type DetailId = 'islR16' | 'cupR2'
export type DateId = 'd1127' | 'd1204' | 'd1211' | 'd1219' | 'd1225' | 'd1228' | 'd0101'
export type Match = {
  id: string; done: boolean; home: TeamId; away: TeamId; comp: CompId; detail?: DetailId; date: DateId; iso: string
  hs?: number; as?: number; kickoff?: string; time?: string; url: string
}
const U = 'https://iraqstarsleague.com/match/'
export const matches: Match[] = [
  // كأس العراق: الانطلاق 17:15 بتوقيت العراق (+03:00) — المباراة الوحيدة القادمة ذات التوقيت المؤكد
  { id: 'nasiriya', done: false, home: 'karma', away: 'nasiriya', comp: 'cup', detail: 'cupR2', date: 'd1219', iso: '2026-12-19', kickoff: '2026-12-19T17:15:00+03:00', time: '17:15', url: U + 'الكرمة-ضد-الناصرية-2026-12-19' },
  { id: 'zawraa', done: false, home: 'zawraa', away: 'karma', comp: 'isl', date: 'd1225', iso: '2026-12-25', url: U + 'الزوراء-ضد-الكرمة-2026-12-25' },
  { id: 'gharraf', done: false, home: 'gharraf', away: 'karma', comp: 'isl', date: 'd1228', iso: '2026-12-28', url: U + 'الغراف-ضد-الكرمة-2026-12-28' },
  { id: 'kahraba', done: false, home: 'karma', away: 'kahraba', comp: 'isl', date: 'd0101', iso: '2027-01-01', url: U + 'الكرمة-ضد-الكهرباء-2027-01-01' },
  { id: 'talaba', done: true, home: 'karma', away: 'talaba', hs: 1, as: 0, comp: 'isl', date: 'd1211', iso: '2026-12-11', url: U + 'الكرمة-ضد-الطلبة-2026-12-11' },
  { id: 'jolan', done: true, home: 'karma', away: 'jolan', hs: 2, as: 3, comp: 'isl', detail: 'islR16', date: 'd1204', iso: '2026-12-04', url: U + 'الكرمة-ضد-الجولان-2026-12-04' },
  { id: 'ghaz', done: true, home: 'ghaz', away: 'karma', hs: 0, as: 1, comp: 'isl', date: 'd1127', iso: '2026-11-27', url: U + 'غاز-الشمال-ضد-الكرمة-2026-11-27' },
]
