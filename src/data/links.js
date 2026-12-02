// נתוני דמה (mock data).
// בגרסה אמיתית של האפליקציה, getLinks() תביא את הקישורים משרת
// שקורא אותם ממסד נתונים. שאר הקוד ניגש לקישורים רק דרך getLinks().
// Mock data: in a real application, getLinks() will fetch the links from a
// server that reads them from a database.

export const mockLinks = [
  { title: "MDN Web Docs", url: "https://developer.mozilla.org/", category: "לימוד", description: "תיעוד מקיף ל-HTML, CSS ו-JavaScript." },
  { title: "javascript.info", url: "https://javascript.info/", category: "לימוד", description: "מדריך JavaScript מודרני מההתחלה ועד נושאים מתקדמים." },
  { title: "web.dev", url: "https://web.dev/", category: "לימוד", description: "מדריכים לביצועים, נגישות ושיטות עבודה מומלצות באתרים." },
  { title: "GitHub", url: "https://github.com/", category: "כלים", description: "אחסון קוד, ניהול גרסאות ושיתוף פעולה על פרויקטים." },
  { title: "Can I use", url: "https://caniuse.com/", category: "כלים", description: "בדיקת תמיכה של דפדפנים בתכונות ווב." },
  { title: "Regex101", url: "https://regex101.com/", category: "כלים", description: "בדיקה והסבר של ביטויים רגולריים." },
  { title: "Stack Overflow", url: "https://stackoverflow.com/", category: "קהילה", description: "שאלות ותשובות של מפתחים מכל העולם." },
  { title: "DEV Community", url: "https://dev.to/", category: "קהילה", description: "פוסטים ודיונים של קהילת המפתחים." },
  { title: "Hacker News", url: "https://news.ycombinator.com/", category: "קהילה", description: "חדשות טכנולוגיה ודיונים של הקהילה." },
  { title: "האתר האישי שלי", url: "https://rotemx-10x.github.io/", category: "אישי", description: "האתר שלי ב-GitHub Pages." },
  { title: "הפרופיל שלי ב-GitHub", url: "https://github.com/rotemx-10x", category: "אישי", description: "המאגרים והפרויקטים שלי." },
  { title: "הקוד של הדף הזה", url: "https://github.com/rotemx-10x/my-links-rehearsal", category: "אישי", description: "המאגר של הפרויקט הזה ב-GitHub." },
];

export async function getLinks() {
  return mockLinks;
}
