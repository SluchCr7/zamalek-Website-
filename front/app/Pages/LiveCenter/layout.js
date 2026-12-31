import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "المركز المباشر للمباريات",
  description: "تغطية حية لحظة بلحظة لمباريات الزمالك والتشكيل المتوقع والتصويت على رجل المباراة.",
  path: "/Pages/LiveCenter",
});

export default function RouteLayout({ children }) {
  return children;
}
