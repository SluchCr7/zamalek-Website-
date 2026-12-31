import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "تاريخ القلعة البيضاء (منذ 1911)",
  description: "مسيرة نادي الزمالك منذ التأسيس عام 1911 تحت اسم قصر النيل وحتى المئوية والأمجاد الحديثة.",
  path: "/Pages/About",
});

export default function RouteLayout({ children }) {
  return children;
}
