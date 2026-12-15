// عشر بطاقات مؤقتة: لا أسماء ولا أرقام ولا مراكز. عند توفر بيانات معتمدة أضفها هنا فقط وستظهر البطاقة تلقائياً
export type Player = { name?: string; number?: number; position?: string; photo?: string }
export const squad: Player[] = Array.from({ length: 10 }, () => ({}))
