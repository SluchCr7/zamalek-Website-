import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "مجلس الإدارة",
  description: "تشكيل مجلس إدارة نادي الزمالك للألعاب الرياضية وقيادة القلعة البيضاء.",
  path: "/Pages/Directors",
});

export default function RouteLayout({ children }) {
  return children;
}
