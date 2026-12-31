import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "فريق كرة السلة — ملوك الصالات",
  description: "تشكيلة وإنجازات فريق كرة السلة بنادي الزمالك أبطال إفريقيا BAL.",
  path: "/Pages/Players/Basketball",
});

export default function RouteLayout({ children }) {
  return children;
}
