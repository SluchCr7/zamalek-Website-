import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "مركز الإحصائيات التاريخية",
  description: "أرقام نادي الزمالك التاريخية، الهدافون، وأكبر الانتصارات عبر العصور.",
  path: "/Pages/Stats",
});

export default function RouteLayout({ children }) {
  return children;
}
