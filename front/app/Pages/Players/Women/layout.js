import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "قطاع فرق السيدات",
  description: "بطلات نادي الزمالك في كرة القدم وكرة اليد والكرة الطائرة للسيدات.",
  path: "/Pages/Players/Women",
});

export default function RouteLayout({ children }) {
  return children;
}
