import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "تواصل معنا",
  description: "قنوات التواصل الرسمية مع إدارة نادي الزمالك لخدمة الأعضاء والجماهير والشركاء.",
  path: "/Pages/CallUs",
});

export default function RouteLayout({ children }) {
  return children;
}
