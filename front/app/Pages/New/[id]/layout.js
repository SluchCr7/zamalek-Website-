import { buildPageMetadata } from '@/lib/seo';
import { newsList } from '@/utils/data';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const article = newsList.find((item) => String(item.id) === String(id)) || newsList[0];

  return buildPageMetadata({
    title: article?.title || 'خبر الزمالك',
    description: article?.content?.slice(0, 155) || 'أحدث أخبار القلعة البيضاء.',
    path: `/Pages/New/${id}`,
    image: article?.image || '/new.jpg',
    type: 'article',
  });
}

export default function NewDetailLayout({ children }) {
  return children;
}
