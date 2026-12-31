export default function manifest() {
  return {
    name: 'نادي الزمالك الرياضي — Zamalek SC',
    short_name: 'Zamalek SC',
    description: 'الموقع الرسمي لنادي الزمالك للألعاب الرياضية — مدرسة الفن والهندسة منذ 1911.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FFFFFF',
    theme_color: '#E31B23',
    dir: 'rtl',
    lang: 'ar',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png',
      },
      {
        src: '/zsc.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
