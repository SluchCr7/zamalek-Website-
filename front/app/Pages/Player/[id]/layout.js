import { buildPageMetadata } from '@/lib/seo';
import { zamalekPlayersWithId } from '@/utils/data';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const player = zamalekPlayersWithId.find((p) => String(p.id) === String(id));

  if (!player) {
    return buildPageMetadata({
      title: 'ملف اللاعب | الفريق الأول',
      description: 'الإحصائيات والبيانات الرسمية للاعب نادي الزمالك.',
      path: `/Pages/Player/${id}`,
    });
  }

  return buildPageMetadata({
    title: `${player.name} (#${player.number ?? '--'}) — ${player.position}`,
    description: `الملف الشخصي والإحصائيات الرسمية للاعب ${player.name} (${player.position}) في صفوف نادي الزمالك الرياضي.`,
    path: `/Pages/Player/${id}`,
    image: player.img || '/zsc.png',
    keywords: [player.name, player.position, 'لاعبي الزمالك'],
    type: 'profile',
  });
}

export default function PlayerDetailLayout({ children }) {
  return children;
}
