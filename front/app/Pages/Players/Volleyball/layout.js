import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "فريق الكرة الطائرة",
  description: "نجوم وبطولات فريق الكرة الطائرة بنادي الزمالك محلياً وإفريقياً.",
  path: "/Pages/Players/Volleyball",
});

export default function RouteLayout({ children }) {
  return children;
}
