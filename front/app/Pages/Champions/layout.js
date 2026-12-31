import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "سجل البطولات الذهبي",
  description: "خزينة بطولات نادي الزمالك الرسمية محلياً وقارياً وإقليمياً عبر التاريخ.",
  path: "/Pages/Champions",
});

export default function RouteLayout({ children }) {
  return children;
}
