import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "رؤساء نادي الزمالك التاريخيون",
  description: "سجل رؤساء نادي الزمالك منذ تأسيسه عام 1911 وحتى الآن.",
  path: "/Pages/Presidents",
});

export default function RouteLayout({ children }) {
  return children;
}
