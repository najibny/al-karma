// الأخبار المقدَّمة فقط: لا نتائج أو تواريخ أو هدّافين غير واردة في النص. العنوان قصير مشتق من الملخص ولا يضيف وقائع
export type L = { ar: string; en: string }
export type Item = { id: string; src: string; width: number; height: number; kind: 'u17' | 'first'; tag: L; title: L; text: L; alt: L }
export const news: Item[] = [
  { id: 'u17', src: '/images/1.jpg', width: 1000, height: 1143, kind: 'u17',
    tag: { ar: 'الفئات العمرية · U17', en: 'AGE GROUPS · U17' },
    title: { ar: 'الكرمة تحت 17 عاماً يتغلب على الطلبة', en: 'Al-Karma U17 Beat Al-Talaba' },
    text: { ar: 'واصل فريق الكرمة تحت 17 عاماً عروضه القوية، بفوزه على الطلبة بهدفين دون رد في الجولة الثالثة من منافسات الدوري العراقي للفئات العمرية.',
      en: 'Al-Karma’s U17 side continued their strong performances, beating Al-Talaba 2–0 in round 3 of the Iraqi age-group league.' },
    alt: { ar: 'لاعبان من الكرمة تحت 17 عاماً يرفعان أيديهما في تصميم نهاية المباراة أمام الطلبة', en: 'Two Al-Karma U17 players raise their hands in the full-time graphic for the match against Al-Talaba' } },
  { id: 'jolan', src: '/images/2.jpg', width: 337, height: 425, kind: 'first',
    tag: { ar: 'الفريق الأول · دوري نجوم العراق', en: 'FIRST TEAM · IRAQ STARS LEAGUE' },
    title: { ar: 'ديربي الأنبار: الكرمة والجولان', en: 'The Anbar Derby: Al-Karma vs Al-Jolan' },
    text: { ar: 'شهد ملعب الجولان مواجهة مثيرة جمعت الكرمة بجاره الجولان في ديربي الأنبار، ضمن الجولة السادسة عشرة من دوري نجوم العراق.',
      en: 'Al-Jolan Stadium hosted an exciting meeting between Al-Karma and their neighbours Al-Jolan in the Anbar derby, in round 16 of the Iraq Stars League.' },
    alt: { ar: 'لاعب الكرمة بالزي البرتقالي بجانب لاعب بالزي الأبيض والأخضر خلال مباراة', en: 'An Al-Karma player in orange beside a player in white and green during a match' } },
  { id: 'talaba', src: '/images/3.jpg', width: 516, height: 386, kind: 'first',
    tag: { ar: 'الفريق الأول', en: 'FIRST TEAM' },
    title: { ar: 'الكرمة يستعيد نغمة الانتصارات', en: 'Al-Karma Return to Winning Ways' },
    text: { ar: 'استعاد الكرمة نغمة الانتصارات بفوز ثمين على ضيفه الطلبة بهدف دون رد.', en: 'Al-Karma returned to winning ways with a valuable 1–0 victory over their visitors Al-Talaba.' },
    alt: { ar: 'لاعب الكرمة بالزي البرتقالي يستحوذ على الكرة بين لاعبين بالزي الأبيض والأزرق', en: 'An Al-Karma player in orange shields the ball between two players in white and blue' } },
]
export const stories: (Item & { pending?: boolean })[] = [
  { id: 's1', src: '/images/5.jpg', width: 496, height: 396, kind: 'first', tag: { ar: 'هوية النادي', en: 'CLUB IDENTITY' },
    title: { ar: 'صقور الغربية.. حكاية الشعار واللون البرتقالي', en: 'Falcons of the West: The Story of the Crest and the Orange' },
    text: { ar: 'تعرّف على شعار الكرمة وألوانه، وما تمثله من هوية للنادي ومحافظة الأنبار.', en: 'Learn about Al-Karma’s crest and colours, and the identity they represent for the club and Anbar province.' },
    alt: { ar: 'قميص برتقالي بخطوط بيضاء عليه شعار الكرمة', en: 'An orange shirt with white stripes and the Al-Karma crest' } },
  { id: 's2', src: '/images/6.jpg', width: 494, height: 396, kind: 'first', tag: { ar: 'الجمهور', en: 'SUPPORTERS' },
    title: { ar: 'المدرج البرتقالي.. حين يتحول الجمهور إلى لاعبٍ إضافي', en: 'The Orange Stand: When Supporters Become an Extra Player' },
    text: { ar: 'حكاية جمهور يساند الكرمة ويمنح حضوره المدرجات طابعاً مميزاً.', en: 'The story of supporters who back Al-Karma and give the stands a distinctive character.' },
    alt: { ar: 'مدرجات مليئة بالمشجعين بالبرتقالي مع دخان أحمر', en: 'Stands full of supporters in orange with red smoke' } },
  { id: 's3', src: '/images/7.jpg', width: 500, height: 396, kind: 'first', pending: true, tag: { ar: 'مسيرة النادي', en: 'CLUB JOURNEY' },
    title: { ar: '3 صعودات في 4 سنوات.. معجزة الكرمة الكروية', en: '3 Promotions in 4 Years: Al-Karma’s Football Miracle' },
    text: { ar: 'محطات صعود الكرمة في كرة القدم العراقية وصولاً إلى دوري نجوم العراق.', en: 'Al-Karma’s milestones in Iraqi football on the way to the Iraq Stars League.' },
    alt: { ar: 'مشجعون بالبرتقالي يحتفلون', en: 'Supporters in orange celebrating' } },
]
