'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { sponsorCategories, socialLinks } from '@/utils/data';
import Link from 'next/link';
import { Send, Copyright, Star, ShieldAlert, Hexagon, ChevronLeft, CheckCircle2 } from 'lucide-react';
import { useTheme } from '@/app/hooks/useThemeHook';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { theme } = useTheme();
  const isDarkTheme = theme === 'away' || theme === 'third';

  const allSponsors = sponsorCategories.flatMap((c) => c.items);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4500);
  };

  return (
    <footer
      className="relative bg-background text-foreground overflow-hidden w-full border-t border-border"
      dir="rtl"
      aria-label="تذييل الصفحة"
    >
      {/* Signature Zamalek Twin Stripes Top Accent */}
      <div className="w-full h-2 zsc-twin-stripes" />

      {/* Newsletter Banner */}
      <div className="relative z-10 container mx-auto px-4 md:px-8 max-w-7xl pt-16 pb-12">
        <div className="bg-card border border-border rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden shadow-xl">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
            <div className="flex-1 space-y-3">
              <div className="inline-flex items-center gap-2 text-primary font-black text-xs">
                <ShieldAlert size={14} />
                <span>البيت الملكي • النشرة الإخبارية</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-black font-heading tracking-tight">
                اشترك في النشرة <span className="text-primary italic">البيضاء</span>
              </h2>
              <p className="text-sm font-medium text-muted-foreground max-w-lg leading-relaxed">
                كن أول من يعلم بصفقات نادي الزمالك، مواعيد المباريات، الأخبار الرسمية، ومنتجات المتجر الحصرية.
              </p>
            </div>

            <div className="w-full lg:w-[440px]">
              {subscribed ? (
                <div className="flex items-center gap-3 p-5 rounded-2xl bg-primary/10 border border-primary/30 text-primary font-black text-sm">
                  <CheckCircle2 size={20} />
                  <span>تم تسجيل بريدك بنجاح في النشرة الرسمية لنادي الزمالك!</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex bg-background border border-border p-1.5 rounded-2xl focus-within:border-primary transition-all shadow-sm"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="أدخل بريدك الإلكتروني"
                    aria-label="البريد الإلكتروني للنشرة الإخبارية"
                    required
                    className="flex-1 bg-transparent border-none py-3 px-4 outline-none text-sm text-foreground font-bold placeholder:text-muted-foreground"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 bg-primary hover:bg-primary-hover rounded-xl text-primary-foreground font-black text-xs transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <span>اشترك</span>
                    <Send size={14} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 py-12 border-t border-border">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link
              href="/"
              className="inline-flex items-center gap-4 group focus-visible:outline-none"
              aria-label="الصفحة الرئيسية لنادي الزمالك"
            >
              <div className="relative w-16 h-16 bg-card rounded-2xl p-2 border border-border shadow-md transition-transform duration-300 group-hover:scale-105">
                <Image src="/zsc.png" alt="Zamalek SC شعار" fill className="object-contain p-2" />
              </div>
              <div>
                <h3 className="text-2xl font-black font-display tracking-tight leading-none">
                  ZAMALEK <span className="text-primary">SC</span>
                </h3>
                <p className="text-[11px] font-bold text-muted-foreground mt-1">
                  White Knights • Est. 1911
                </p>
              </div>
            </Link>

            <p className="text-sm font-medium text-muted-foreground leading-relaxed max-w-sm border-r-2 border-primary/50 pr-4">
              «الزمالك ليس مجرد نادٍ، بل مدرسة الفن والهندسة.. تاريخ مرصع بالبطولات وهوية تتناقلها الأجيال.»
            </p>

            <div className="flex flex-wrap items-center gap-3">
              {socialLinks.map((social, idx) => (
                <Link
                  key={idx}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="تابعنا على منصات التواصل الاجتماعي"
                  className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center text-muted-foreground hover:bg-primary hover:border-primary hover:text-primary-foreground transition-all"
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>

          {/* Links Columns (All Verified Routes) */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            <FooterNavGroup
              title="النادي والمنشآت"
              links={[
                { name: 'عن الزمالك (1911)', href: '/Pages/About' },
                { name: 'استاد القاهرة الدولي', href: '/Pages/Stadium' },
                { name: 'مجلس الإدارة', href: '/Pages/Directors' },
                { name: 'فروع النادي', href: '/Pages/Branches' },
                { name: 'عضوية النادي', href: '/Pages/Membership' },
              ]}
            />
            <FooterNavGroup
              title="الفرق الرياضية"
              links={[
                { name: 'كرة القدم رجال', href: '/Pages/Players/Football' },
                { name: 'كرة السلة', href: '/Pages/Players/Basketball' },
                { name: 'كرة اليد', href: '/Pages/Players/Handball' },
                { name: 'الكرة الطائرة', href: '/Pages/Players/Volleyball' },
                { name: 'الفرق النسائية', href: '/Pages/Players/Women' },
              ]}
            />
            <FooterNavGroup
              title="المركز الإعلامي"
              links={[
                { name: 'أحدث الأخبار', href: '/Pages/News' },
                { name: 'معرض الصور', href: '/Pages/Photos' },
                { name: 'قناة الزمالك', href: '/Pages/ZamalekTV' },
                { name: 'متحف البطولات', href: '/Pages/Measum' },
                { name: 'منطقة الجماهير', href: '/Pages/FanZone' },
              ]}
            />
            <FooterNavGroup
              title="الشركاء والخدمات"
              links={[
                { name: 'الرعاة الرسميون', href: '/Pages/Sponsors' },
                { name: 'المتجر الرسمي', href: '/Pages/Store' },
                { name: 'جدول المباريات', href: '/Pages/Fixtures' },
                { name: 'الأسئلة الشائعة', href: '/Pages/FAQ' },
                { name: 'تواصل معنا', href: '/Pages/CallUs' },
              ]}
            />
          </div>
        </div>

        {/* Verified Global Partners Strip */}
        <div className="py-10 border-y border-border">
          <div className="flex flex-col items-center gap-6">
            <Link
              href="/Pages/Sponsors"
              className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-muted-foreground hover:text-primary bg-card px-5 py-2 rounded-full border border-border transition-colors"
            >
              <Hexagon size={12} className="text-primary" />
              <span>الشركاء والرعاة الرسميون لنادي الزمالك</span>
            </Link>

            <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10 w-full">
              {allSponsors
                .filter((s) => !s.brandBadge)
                .map((sponsor) => {
                  const src = sponsor.logoLight
                    ? isDarkTheme
                      ? sponsor.logoDark || sponsor.logoLight
                      : sponsor.logoLight
                    : sponsor.logo;
                  const needsDarkPlate = !isDarkTheme && sponsor.darkPlatePreferred;
                  const needsLightPlate = isDarkTheme && sponsor.lightPlatePreferred;
                  return (
                    <Link
                      key={sponsor.id}
                      href="/Pages/Sponsors"
                      title={sponsor.name}
                      className={`group relative w-28 h-12 flex items-center justify-center rounded-xl transition-all hover:scale-105 ${
                        needsDarkPlate
                          ? 'bg-zinc-900 px-3 py-1.5'
                          : needsLightPlate
                          ? 'bg-white px-3 py-1.5'
                          : ''
                      }`}
                    >
                      <div className="relative w-full h-full">
                        <Image
                          src={src}
                          alt={sponsor.name}
                          fill
                          sizes="120px"
                          className={`object-contain opacity-80 group-hover:opacity-100 transition-opacity ${
                            sponsor.invertOnLight ? 'sponsor-invert-on-light' : ''
                          }`}
                        />
                      </div>
                    </Link>
                  );
                })}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2 font-bold">
            <Copyright size={14} className="text-primary" />
            <span>{new Date().getFullYear()} نادي الزمالك للألعاب الرياضية. جميع الحقوق محفوظة.</span>
          </div>

          <div className="flex gap-5 text-xs font-bold">
            <Link href="/Pages/Privacy" className="hover:text-primary transition-colors">
              سياسة الخصوصية
            </Link>
            <Link href="/Pages/Terms" className="hover:text-primary transition-colors">
              الشروط والأحكام
            </Link>
            <Link href="/Pages/Cookies" className="hover:text-primary transition-colors">
              ملفات الارتباط
            </Link>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-black">
            <Star size={12} className="text-primary" />
            <span className="font-display">ZAMALEK SC DIGITAL</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

const FooterNavGroup = ({ title, links }) => (
  <div className="space-y-4">
    <h4 className="text-xs font-black text-primary flex items-center gap-2">
      <span className="w-2 h-2 bg-primary rounded-full" />
      {title}
    </h4>
    <nav className="flex flex-col gap-2.5">
      {links.map((link) => (
        <Link
          key={link.name}
          href={link.href}
          className="text-xs font-bold text-muted-foreground hover:text-foreground transition-all flex items-center justify-between group py-0.5"
        >
          <span>{link.name}</span>
          <ChevronLeft
            size={14}
            className="opacity-0 group-hover:opacity-100 text-primary transition-opacity"
          />
        </Link>
      ))}
    </nav>
  </div>
);

export default Footer;
