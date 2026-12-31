import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "الشروط والأحكام",
  description: "الشروط المنظمة لاستخدام المنصة الرقمية الرسمية لنادي الزمالك.",
  path: "/Pages/Terms",
});

export default function RouteLayout({ children }) {
  return children;
}
