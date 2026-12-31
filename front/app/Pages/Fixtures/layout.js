import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "جدول المباريات والنتائج",
  description: "مواعيد ونتائج مباريات نادي الزمالك في الدوري المصري الممتاز وكأس مصر والبطولات الإفريقية.",
  path: "/Pages/Fixtures",
});

export default function RouteLayout({ children }) {
  return children;
}
