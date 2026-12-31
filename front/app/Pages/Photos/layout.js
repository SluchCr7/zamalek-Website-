import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "معرض الصور والأرشيف",
  description: "لقطات حصرية من المباريات والتدريبات والأرشيف التاريخي لنادي الزمالك.",
  path: "/Pages/Photos",
});

export default function RouteLayout({ children }) {
  return children;
}
