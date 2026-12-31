import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "منطقة الجماهير",
  description: "مساحة تفاعلية لجماهير نادي الزمالك: خلفيات، استطلاعات، ومحتوى خاص بالمشجعين.",
  path: "/Pages/FanZone",
});

export default function RouteLayout({ children }) {
  return children;
}
