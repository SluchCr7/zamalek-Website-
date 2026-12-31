import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "جدول ترتيب الدوري المصري",
  description: "ترتيب الدوري المصري الممتاز محدثاً وإحصائيات هدافي وصناع لعب الزمالك.",
  path: "/Pages/Table",
});

export default function RouteLayout({ children }) {
  return children;
}
