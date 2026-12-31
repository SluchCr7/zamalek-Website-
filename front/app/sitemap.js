import { SITE_URL } from '@/lib/seo';

export default function sitemap() {
  const routes = [
    '',
    '/Pages/News',
    '/Pages/Fixtures',
    '/Pages/Table',
    '/Pages/LiveCenter',
    '/Pages/Stadium',
    '/Pages/Sponsors',
    '/players',
    '/Pages/Players',
    '/Pages/Players/Football',
    '/Pages/Players/Basketball',
    '/Pages/Players/Handball',
    '/Pages/Players/Volleyball',
    '/Pages/Players/Women',
    '/Pages/About',
    '/Pages/Champions',
    '/Pages/Directors',
    '/Pages/Presidents',
    '/Pages/Legends',
    '/Pages/Measum',
    '/Pages/Archive',
    '/Pages/Photos',
    '/Pages/Videos',
    '/Pages/ZamalekTV',
    '/Pages/Store',
    '/Pages/Membership',
    '/Pages/FanZone',
    '/Pages/Branches',
    '/Pages/Stats',
    '/Pages/Transfers',
    '/Pages/CallUs',
    '/Pages/FAQ',
  ];

  const now = new Date();
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === '' || route.includes('News') || route.includes('Fixtures') ? 'daily' : 'weekly',
    priority: route === '' ? 1 : route.includes('Stadium') || route.includes('News') ? 0.9 : 0.75,
  }));
}
