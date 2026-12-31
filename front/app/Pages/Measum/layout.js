import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "المتحف الملكي الرقمي",
  description: "جولة افتراضية في مقتنيات وكؤوس ووثائق نادي الزمالك التاريخية.",
  path: "/Pages/Measum",
});

export default function RouteLayout({ children }) {
  return children;
}
