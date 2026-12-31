import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "سياسة الخصوصية",
  description: "كيف يحمي الموقع الرسمي لنادي الزمالك بيانات المستخدمين وخصوصيتهم.",
  path: "/Pages/Privacy",
});

export default function RouteLayout({ children }) {
  return children;
}
