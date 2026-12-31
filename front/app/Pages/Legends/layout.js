import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "أساطير القلعة البيضاء",
  description: "تخليد رموز وأساطير نادي الزمالك عبر الأجيال من حمادة إمام وحسن شحاتة إلى شيكابالا.",
  path: "/Pages/Legends",
});

export default function RouteLayout({ children }) {
  return children;
}
