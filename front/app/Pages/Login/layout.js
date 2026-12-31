import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "تسجيل الدخول",
  description: "بوابة تسجيل الدخول لحسابك الرسمي في منصة جماهير نادي الزمالك.",
  path: "/Pages/Login",
});

export default function RouteLayout({ children }) {
  return children;
}
