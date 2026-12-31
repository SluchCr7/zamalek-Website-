import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "قناة الزمالك الرسمية",
  description: "دليل برامج ومذيعي قناة نادي الزمالك الرسمية وتردد البث.",
  path: "/Pages/ZamalekTV",
});

export default function RouteLayout({ children }) {
  return children;
}
