import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "متحف القمصان التاريخية",
  description: "أرشيف قمصان نادي الزمالك عبر العقود من 1990 وحتى أطقم نايك لموسم 2025/2026.",
  path: "/Pages/Archive",
});

export default function RouteLayout({ children }) {
  return children;
}
