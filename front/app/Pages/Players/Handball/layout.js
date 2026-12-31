import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "فريق كرة اليد — الكوماندوز",
  description: "قائمة وبطولات فريق كرة اليد بنادي الزمالك ملوك القارة الإفريقية.",
  path: "/Pages/Players/Handball",
});

export default function RouteLayout({ children }) {
  return children;
}
