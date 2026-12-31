import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "فروع ومنشآت النادي",
  description: "المقر التاريخي بميت عقبة والمدينة الرياضية الجديدة في مدينة 6 أكتوبر.",
  path: "/Pages/Branches",
});

export default function RouteLayout({ children }) {
  return children;
}
