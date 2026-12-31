import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "سوق الانتقالات الملكي",
  description: "متابعة صفقات الزمالك الجديدة والراحلين والقيم السوقية للفريق.",
  path: "/Pages/Transfers",
});

export default function RouteLayout({ children }) {
  return children;
}
