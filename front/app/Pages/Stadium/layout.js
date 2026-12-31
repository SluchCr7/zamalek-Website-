import { buildPageMetadata, SITE_URL } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'استاد القاهرة الدولي — معقل البطولات البيضاء',
  description:
    'الدليل الكامل لاستاد القاهرة الدولي (استاد ناصر سابقاً): السعة الجماهيرية 75,000 متفرج، التصميم المعماري لفيرنر مارش، التاريخ منذ 1960، الخريطة التفاعلية، وأعظم ليالي الزمالك القارية.',
  path: '/Pages/Stadium',
  image: '/stadium/cairo-stadium-panorama.jpg',
  keywords: [
    'استاد القاهرة الدولي',
    'Cairo International Stadium',
    'ملعب الزمالك',
    'مدينة نصر',
    'نهائي الكونفدرالية 2024',
  ],
});

const stadiumJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'StadiumOrArena',
  name: 'Cairo International Stadium',
  alternateName: 'استاد القاهرة الدولي',
  description:
    'Historic multi-purpose Olympic stadium in Nasr City, Cairo, opened in 1960 and designed by Werner March. Home venue for Zamalek SC.',
  maximumAttendeeCapacity: 75000,
  openingDate: '1960-07-23',
  image: `${SITE_URL}/stadium/cairo-stadium-panorama.jpg`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'El Estad El Bahary St, Nasr City',
    addressLocality: 'Cairo',
    addressCountry: 'EG',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 30.0691,
    longitude: 31.3122,
  },
};

export default function StadiumLayout({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(stadiumJsonLd) }}
      />
      {children}
    </>
  );
}
