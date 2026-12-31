import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "إنشاء حساب جديد",
  description: "انضم إلى عائلة جماهير نادي الزمالك وأنشئ حسابك الشخصي الآن.",
  path: "/Pages/Register",
});

export default function RouteLayout({ children }) {
  return children;
}
