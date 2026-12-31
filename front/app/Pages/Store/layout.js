import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "المتجر الرسمي — درع الفرسان",
  description: "تسوق أطقم نادي الزمالك الرسمية 2025/2026 وملابس التدريب والإكسسوارات.",
  path: "/Pages/Store",
});

export default function RouteLayout({ children }) {
  return children;
}
