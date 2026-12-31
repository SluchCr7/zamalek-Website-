import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "الملف الشخصي للعضو",
  description: "إدارة حسابك وتفضيلاتك الشخصية في منصة نادي الزمالك.",
  path: "/Pages/Profile",
});

export default function RouteLayout({ children }) {
  return children;
}
