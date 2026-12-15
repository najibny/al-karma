# نادي الكرمة — تصوّر تجريبي غير رسمي
# Al-Karma Sports Club — Unofficial Concept Prototype

## التشغيل (بالعربية)
1. ثبّت **Node.js** بإصدار LTS (20.19 أو أحدث).
2. `npm install`
3. `npm run dev` ثم افتح الرابط الظاهر (عادةً http://localhost:5173).
4. `npm run build` لإنشاء نسخة الإنتاج في `dist/`، و`npm run preview` لمعاينتها.

## Run (English)
Node.js LTS (20.19+) → `npm install` → `npm run dev` → `npm run build` / `npm run preview`.

## أين المحتوى / Where content lives
- `src/i18n.ts` — كل النصوص بالعربية والإنجليزية / all bilingual copy.
- `src/data/news.ts` — الأخبار (1.jpg, 2.jpg, 3.jpg) وحكايات النادي (5.jpg, 6.jpg, 7.jpg) / news and club stories.
- `src/data/slides.ts` — شرائح البطل الأربع: المقدمة (8.jpg) ثم الأخبار الثلاثة / the four hero slides.
- `src/data/matches.ts`, `src/data/standings.ts` — بيانات ثابتة من المصدر الرسمي iraqstarsleague.com/teams/al-karma (15/12/2026). لا تتحدث تلقائياً وتُراجع قبل الإطلاق / static official data, recheck before launch.
- `src/data/squad.ts` — عشر بطاقات لاعبين مؤقتة بلا أسماء أو أرقام / ten provisional player cards.
- `public/images/` — `0.png` الشعار، `1`–`7.jpg`، و`8.jpg` صورة الفريق الأول / crest, story images, first-team photo.

## بانتظار التأكيد / Awaiting confirmation
تاريخ النادي، بيانات اللاعبين، أي تفاصيل إضافية للأخبار والحكايات، توقيت المباريات التي لم يحدده المصدر الرسمي، الشركاء، روابط التواصل.
Club history, player data, extra story details, kick-off times not set by the official source, partners, social links.

## التصميم والتفاعل / Design & interaction (phase 2)
- هوية برتقالية على فحمي دافئ؛ المتغيرات في أعلى `src/index.css`. Orange identity on warm charcoal; tokens at the top of `src/index.css`.
- `src/components/Carousel.tsx` شريط قابل للسحب (scroll-snap) يُستخدم في مركز المباريات (جوال) وبطاقات اللاعبين. Reusable swipe carousel.
- الحركة تحترم `prefers-reduced-motion`. Motion respects reduced-motion settings.
