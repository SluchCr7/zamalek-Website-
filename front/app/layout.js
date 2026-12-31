import { Inter, Barlow, Cairo } from "next/font/google";
import "./globals.css";
import RootLayoutClient from "./layout-client";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-barlow",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "نادي الزمالك الرياضي | Zamalek SC Official Website",
    template: "%s | نادي الزمالك الرياضي",
  },
  description:
    "الموقع الرسمي لنادي الزمالك للألعاب الرياضية — القلعة البيضاء ومدرسة الفن والهندسة منذ 1911. أخبار الفريق، جدول المباريات، الترتيب، استاد القاهرة الدولي، والبطولات.",
  applicationName: SITE_NAME,
  authors: [{ name: "Zamalek Sporting Club" }],
  keywords: [
    "نادي الزمالك",
    "Zamalek SC",
    "القلعة البيضاء",
    "مدرسة الفن والهندسة",
    "استاد القاهرة الدولي",
    "أخبار الزمالك",
    "مباريات الزمالك",
    "الدوري المصري",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "ar_EG",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "نادي الزمالك الرياضي | مدرسة الفن والهندسة منذ 1911",
    description:
      "الموقع الرسمي لنادي الزمالك للألعاب الرياضية: الأخبار الحصرية، المباريات، الترتيب، الفرق الرياضية، استاد القاهرة الدولي، وتاريخ القلعة البيضاء.",
  },
  twitter: {
    card: "summary_large_image",
    title: "نادي الزمالك الرياضي | Zamalek SC",
    description: "القلعة البيضاء ومدرسة الفن والهندسة منذ 1911.",
    site: "@ZSCOfficial",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#070A09" },
  ],
};

const sportsTeamJsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsTeam",
  name: "Zamalek Sporting Club",
  alternateName: "نادي الزمالك للألعاب الرياضية",
  sport: "Football",
  foundingDate: "1911-01-05",
  url: SITE_URL,
  logo: `${SITE_URL}/zsc.png`,
  location: {
    "@type": "Place",
    name: "Mit Okba, Giza & Cairo International Stadium",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Cairo",
      addressCountry: "EG",
    },
  },
};

const kitThemeBootScript = `
(function(){
  try {
    var raw = localStorage.getItem('zsc-kit-theme') || localStorage.getItem('theme') || 'home';
    var t = raw === 'light' ? 'home' : raw === 'dark' ? 'away' : (['home','away','third'].indexOf(raw) !== -1 ? raw : 'home');
    document.documentElement.setAttribute('data-kit-theme', t);
    if (t === 'away' || t === 'third') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      data-kit-theme="home"
      suppressHydrationWarning
      className={`${inter.variable} ${barlow.variable} ${cairo.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: kitThemeBootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(sportsTeamJsonLd) }}
        />
      </head>
      <body className="font-body antialiased w-full bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
        <RootLayoutClient>{children}</RootLayoutClient>
      </body>
    </html>
  );
}
