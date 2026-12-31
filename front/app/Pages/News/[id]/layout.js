import { buildPageMetadata } from '@/lib/seo';
import { newsList } from '@/utils/data';

export async function generateMetadata({ params }) {
  const { id } = await params;
  let article = newsList.find((item) => String(item.id) === String(id));

  if (!article && process.env.NEXT_PUBLIC_BACK_URL && String(id).length > 8) {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACK_URL}/api/news/${id}`, {
        next: { revalidate: 300 },
      });
      if (res.ok) article = await res.json();
    } catch {
      // Fallback safely
    }
  }

  const title = article?.title || 'تفاصيل الخبر | المركز الإعلامي';
  const description =
    article?.content?.slice(0, 155) ||
    'التغطية الرسمية والحصرية لأخبار نادي الزمالك الرياضي من قلب الحدث.';
  const image = article?.Photo?.url || article?.image?.url || article?.image || '/new.jpg';

  return buildPageMetadata({
    title,
    description,
    path: `/Pages/News/${id}`,
    image,
    type: 'article',
    keywords: ['أخبار الزمالك', article?.category || 'نادي الزمالك'],
  });
}

export default function NewsDetailLayout({ children }) {
  return children;
}
