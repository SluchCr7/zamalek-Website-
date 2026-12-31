import { buildPageMetadata } from '@/lib/seo';
import { zamalekPlayersWithId } from '@/utils/data';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const localPlayer = zamalekPlayersWithId.find((p) => String(p.id) === String(id));

  if (localPlayer) {
    return buildPageMetadata({
      title: `${localPlayer.name} — ملف اللاعب`,
      description: `أرقام وإحصائيات ${localPlayer.name} (${localPlayer.position}) مع نادي الزمالك.`,
      path: `/players/${id}`,
      image: localPlayer.img || '/zsc.png',
      type: 'profile',
    });
  }

  return buildPageMetadata({
    title: `ملف اللاعب #${id}`,
    description: 'إحصائيات وبيانات لاعب الفريق الأول بنادي الزمالك.',
    path: `/players/${id}`,
    type: 'profile',
  });
}

export default function PlayersIdLayout({ children }) {
  return children;
}
