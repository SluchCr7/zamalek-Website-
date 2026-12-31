import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "الفرق الرياضية بنادي الزمالك",
  description: "دليل جميع الفرق الرياضية الجماعية والفردية بنادي الزمالك.",
  path: "/Pages/Players",
});

export default function RouteLayout({ children }) {
  return children;
}
