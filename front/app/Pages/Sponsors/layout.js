import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'الرعاة والشركاء الرسميون',
  description:
    'تعرف على الرعاة الرسميين والشركاء التجاريين لنادي الزمالك الرياضي لموسم 2025/2026: النيل للتطوير العقاري، نايك، رجينا، أونيرو، سفن، كوكاكولا، فيوري، دريم 2000، وترافيكس.',
  path: '/Pages/Sponsors',
  keywords: ['رعاة الزمالك', 'النيل للتطوير العقاري', 'نايك الزمالك', 'دريم 2000', 'فيوري'],
});

export default function SponsorsLayout({ children }) {
  return children;
}
