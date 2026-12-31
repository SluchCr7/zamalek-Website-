import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "عضوية نادي الزمالك",
  description: "شروط وباقات الاشتراك وتجديد عضوية نادي الزمالك للألعاب الرياضية.",
  path: "/Pages/Membership",
});

export default function RouteLayout({ children }) {
  return children;
}
