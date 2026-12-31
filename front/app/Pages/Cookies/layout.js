import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "سياسة ملفات الارتباط",
  description: "تفاصيل استخدام ملفات تعريف الارتباط لتحسين تجربة تصفح موقع نادي الزمالك.",
  path: "/Pages/Cookies",
});

export default function RouteLayout({ children }) {
  return children;
}
