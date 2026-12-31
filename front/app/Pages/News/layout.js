import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "أخبار نادي الزمالك",
  description: "أحدث الأخبار الرسمية والتقارير الحصرية من داخل القلعة البيضاء.",
  path: "/Pages/News",
});

export default function RouteLayout({ children }) {
  return children;
}
