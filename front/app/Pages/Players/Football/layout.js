import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "الفريق الأول لكرة القدم",
  description: "قائمة لاعبي الفريق الأول لكرة القدم بنادي الزمالك والجهاز الفني والطبي.",
  path: "/Pages/Players/Football",
});

export default function RouteLayout({ children }) {
  return children;
}
