/**
 * Single source of truth for firm details and site copy.
 * Edit here — every component reads from this file.
 */

export const firm = {
  name: 'יטיב & בן דוד',
  nameFull: 'יטיב & בן דוד — משרד עורכי דין',
  shortDescriptor: 'משרד עורכי דין',
  partner: 'עו״ד ירון יטיב',
  city: 'אשקלון',
  address: {
    line1: 'רחוב היצול 14',
    line2: 'קומה ב׳, אשקלון',
    // Used for the Google Maps link and embed.
    query: 'רחוב היצול 14, אשקלון',
  },
  phone: {
    display: '08-6754545',
    href: 'tel:+97286754545',
  },
  fax: '08-6752245',
  email: 'yativbendavid@gmail.com',
};

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  firm.address.query
)}`;

export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
  firm.address.query
)}&hl=iw&z=16&output=embed`;

export const navLinks = [
  { href: '#top', label: 'בית' },
  { href: '#manifesto', label: 'מי אנחנו' },
  { href: '#services', label: 'תחומי עיסוק' },
  { href: '#process', label: 'התהליך' },
  { href: '#about', label: 'אודות' },
  { href: '#contact', label: 'צור קשר' },
];

/**
 * Hero headline. The first line renders as hollow outline type, the
 * second lands solid beneath it.
 */
export const heroHeadline = {
  outline: 'עורך דין נדל״ן',
  solid: 'באשקלון ובדרום.',
  script: 'אשקלון',
};

/** Words that ride the infinite marquee band between sections. */
export const marqueeWords = [
  'נדל״ן',
  'עסקאות מכר',
  'כינוס נכסים',
  'נוטריון',
  'ליווי אישי',
  'אשקלון',
];

export const manifesto = {
  paragraphs: [
    'לקרוא לנו “משרד עורכי דין” זה לתאר רק את חצי התמונה. אנחנו מתמחים בעולם הנדל״ן — עסקאות מכר ורכישה, כינוס נכסים ורישום זכויות — ומביאים לכל תיק ניסיון של למעלה מעשר שנים בתחום.',
    'בכל עסקה אנחנו בודקים, מנסחים, מייצגים ומלווים — בדיוק, באחריות, ובזמינות מלאה לאורך כל הדרך, מהבדיקה הראשונית ועד לרישום הזכויות בטאבו.',
  ],
  capabilities: [
    'למעלה מעשר שנות ניסיון בעסקאות נדל״ן.',
    'מבדיקת הנכס ועד רישום הזכויות בטאבו.',
    'ייצוג ברכישה מכונסי נכסים ומוסדות.',
    'משרד בוטיק באשקלון ובאזור הדרום.',
  ],
};

/**
 * Practice areas.
 * `titleOutline` / `titleSolid` split each title across the site's
 * two-line display style: hollow outline on top, solid beneath.
 */
export const services = [
  {
    id: 'realestate',
    number: '01',
    tag: '{ נדל״ן. }',
    icon: 'Home',
    title: 'ליווי משפטי בעסקאות נדל״ן',
    titleOutline: 'ליווי עסקאות',
    titleSolid: 'נדל״ן',
    body: 'עו״ד ירון יטיב מתמחה בליווי משפטי בעסקאות נדל״ן זה למעלה מעשר שנים — רכישה ומכירה של דירות, בתים ונכסי מקרקעין, בדיקת מצבו המשפטי והתכנוני של הנכס, ניסוח והתאמת הסכמי מכר, וייצוג מול הצדדים, הבנקים ולשכת רישום המקרקעין עד לרישום הזכויות בפועל. המשרד מעניק גם ליווי משפטי כללי בתחומי המשפט האזרחי והמסחרי.',
  },
  {
    id: 'receivership',
    number: '02',
    tag: '{ כינוס נכסים. }',
    icon: 'Gavel',
    title: 'ייצוג בהליכי כינוס נכסים ומכירות ממוסדות',
    titleOutline: 'כינוס נכסים',
    titleSolid: 'ומכירות ממוסדות',
    body: 'רכישת דירה או נכס מקרקעין מכונס נכסים או ממוסד פיננסי היא הליך ייחודי, הכפוף לכללים ולוחות זמנים נוקשים. המשרד מלווה רוכשים ובעלי עניין בכל שלבי ההליך — מבדיקת מצבו המשפטי והרישומי של הנכס, דרך הגשת הצעות ואישור המכר, ועד להשלמת העסקה ורישום הזכויות. הדגש הוא על בדיקה מוקדמת יסודית ועל עמידה מדויקת בדרישות ההליך ובמועדיו.',
  },
  {
    id: 'notary',
    number: '03',
    tag: '{ נוטריון. }',
    icon: 'Stamp',
    title: 'שירותי נוטריון',
    titleOutline: 'שירותי',
    titleSolid: 'נוטריון',
    body: 'המשרד מעניק שירותי נוטריון בהתאם לחוק הנוטריונים ולתקנותיו — ובכללם אימות חתימה, אישור העתק נאמן למקור, אישור הצהרות וייפויי כוח נוטריוניים, לרבות מסמכים הנדרשים במסגרת עסקאות נדל״ן. השירות ניתן בתיאום מראש במשרדנו באשקלון, לרבות ליווי והסבר על משמעות המסמך טרם החתימה.',
  },
];

/**
 * How a matter is handled at the office. These describe the standard
 * stages of legal work — they are not performance claims or timelines.
 */
export const processSteps = [
  {
    id: 'intake',
    number: '01',
    tag: '{ שלב ראשון. }',
    title: 'פגישת היכרות',
    titleOutline: 'פגישת',
    titleSolid: 'היכרות',
    body: 'נפגשים, מקשיבים ומבינים מה בדיוק עומד על הפרק. בשלב הזה אנחנו אוספים את העובדות והמסמכים, מבררים מה חשוב לכם באמת, ומסבירים בשפה ברורה מהן האפשרויות העומדות בפניכם.',
  },
  {
    id: 'analysis',
    number: '02',
    tag: '{ שלב שני. }',
    title: 'בדיקה וניתוח',
    titleOutline: 'בדיקה',
    titleSolid: 'וניתוח',
    body: 'בוחנים את התיק לעומקו — המצב המשפטי, המסמכים, הרישומים והסיכונים. אנחנו מציגים לכם תמונה כנה ומלאה, כולל מה שפחות נוח לשמוע, כדי שההחלטה שתקבלו תהיה מבוססת.',
  },
  {
    id: 'strategy',
    number: '03',
    tag: '{ שלב שלישי. }',
    title: 'אסטרטגיה וליווי',
    titleOutline: 'אסטרטגיה',
    titleSolid: 'וליווי',
    body: 'מגבשים יחד דרך פעולה ויוצאים לדרך — ניסוח, משא ומתן, הגשות וייצוג. לאורך כל הדרך אתם מעודכנים, יודעים היכן הדברים עומדים, ומקבלים מענה ישיר לשאלות.',
  },
  {
    id: 'closing',
    number: '04',
    tag: '{ שלב רביעי. }',
    title: 'השלמה וסגירה',
    titleOutline: 'השלמה',
    titleSolid: 'וסגירה',
    body: 'דואגים שהתיק ייסגר כמו שצריך — חתימות, אישורים, רישום זכויות וכל מה שנדרש כדי שלא יישארו קצוות פתוחים. גם אחרי הסיום אנחנו זמינים לשאלות המשך.',
  },
];

/**
 * Client testimonials.
 *
 * Intentionally EMPTY — nothing here is invented. The section does not
 * render at all while this array is empty, so the site never shows a
 * hollow "what clients say" strip.
 *
 * To switch it on, collect real quotes from real clients (with their
 * permission to publish) and add them in this shape:
 *
 *   {
 *     id: 'unique-slug',
 *     quote: 'הציטוט המלא של הלקוח.',
 *     name: 'שם הלקוח',
 *     role: 'תפקיד / חברה — או "לקוח פרטי"',
 *   }
 *
 * Note: Israeli Bar advertising rules restrict what a lawyer may publish.
 * Keep quotes factual, avoid success-rate or comparative claims, and get
 * written consent before publishing anyone's name.
 */
export const testimonials = [];

/** Marquee links shown along the edge of the hero. */
export const edgeLinks = [
  { label: 'מי אנחנו', href: '#manifesto' },
  { label: 'תחומי עיסוק', href: '#services' },
  { label: 'התהליך', href: '#process' },
  { label: 'דברו איתנו', href: '#contact' },
];
