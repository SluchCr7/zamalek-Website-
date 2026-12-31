import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "مكتبة الفيديو والملخصات",
  description: "ملخصات المباريات، الأهداف التاريخية، وكواليس تدريبات نادي الزمالك.",
  path: "/Pages/Videos",
});

export default function RouteLayout({ children }) {
  return children;
}
