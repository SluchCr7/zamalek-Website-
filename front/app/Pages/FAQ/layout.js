import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "الأسئلة الشائعة",
  description: "إجابات وافية حول العضويات، التذاكر، المتجر الرسمي، والخدمات الرقمية لنادي الزمالك.",
  path: "/Pages/FAQ",
});

export default function RouteLayout({ children }) {
  return children;
}
