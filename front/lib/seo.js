export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://zamalek.sc';
export const SITE_NAME = 'نادي الزمالك الرياضي | Zamalek SC';
export const SITE_SHORT = 'Zamalek SC';

/**
 * Builds consistent Next.js page metadata with Open Graph, Twitter/X cards, and canonical URLs.
 */
export function buildPageMetadata({
  title,
  description,
  path = '/',
  image = '/naserHead.jpg',
  keywords = [],
  type = 'website',
}) {
  const canonicalUrl = new URL(path, SITE_URL).toString();
  const imageUrl = image.startsWith('http') ? image : new URL(image, SITE_URL).toString();

  return {
    title,
    description,
    keywords: [
      'نادي الزمالك',
      'Zamalek SC',
      'القلعة البيضاء',
      'مدرسة الفن والهندسة',
      'الدوري المصري',
      ...keywords,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type,
      locale: 'ar_EG',
      url: canonicalUrl,
      siteName: SITE_NAME,
      title,
      description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
      creator: '@ZSCOfficial',
      site: '@ZSCOfficial',
    },
  };
}
