'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Menu, X, ChevronDown, Search, User, ShoppingBag,
  Calendar, Trophy, Users, Building2, History, TvMinimal, Award,
  Dumbbell, Volleyball, Target, Sparkles, Activity, ArrowLeftRight,
  Ticket, Radio, ChevronLeft, Flame, Landmark, ShieldCheck
} from 'lucide-react';
import { CiBasketball } from "react-icons/ci";
import { AnimatePresence, motion } from 'framer-motion';
import { MdEdit } from "react-icons/md";
import { useAuth } from '@/app/hooks/useAuth';
import { useNews } from '@/app/hooks/useNews';
import KitThemeSwitcher from './KitThemeSwitcher';
import {
  zamalekPlayersWithId,
  zamalekTitles,
  zamalekLegends,
  newsList,
} from '@/utils/data';

const LINKS = [
  { id: 1, title: 'الرئيسية', url: '/', icon: Sparkles },
  { id: 2, title: 'الأخبار', url: '/Pages/News', icon: Award },
  {
    id: 3,
    title: 'الفرق الرياضية',
    url: '#',
    icon: Users,
    sublinks: [
      { id: 31, title: 'الفريق الأول لكرة القدم', url: '/Pages/Players/Football', icon: Dumbbell, desc: "أبطال القارة والفارس الأبيض الأول." },
      { id: 32, title: 'فريق كرة السلة', url: '/Pages/Players/Basketball', icon: CiBasketball, desc: "عمالقة السلة وملوك الصالات." },
      { id: 33, title: 'فريق الكرة الطائرة', url: '/Pages/Players/Volleyball', icon: Volleyball, desc: "أسياد الشبكة محلياً وقارياً." },
      { id: 34, title: 'فريق كرة اليد', url: '/Pages/Players/Handball', icon: Target, desc: "الكوماندوز ملوك إفريقيا." },
      { id: 35, title: 'قطاع فرق السيدات', url: '/Pages/Players/Women', icon: Users, desc: "بطلات الزمالك في كافة الألعاب." },
    ],
    featured: {
      title: "قائمة الفرسان البيضاء",
      desc: "استعرض نجوم وتشكيلة نادي الزمالك للموسم الحالي.",
      url: "/Pages/Players/Football",
      tag: "تشكيلة 2026"
    }
  },
  {
    id: 4,
    title: 'النادي والتراث',
    url: '#',
    icon: Building2,
    sublinks: [
      { id: 41, title: 'استاد القاهرة الدولي', url: '/Pages/Stadium', icon: Landmark, desc: "معقل البطولات البيضاء بسعة 75,000 متفرج." },
      { id: 42, title: 'الرعاة والشركاء الرسميون', url: '/Pages/Sponsors', icon: ShieldCheck, desc: "منظومة الشركاء التجاريين 2025/2026." },
      { id: 43, title: 'تاريخ القلعة البيضاء', url: '/Pages/About', icon: History, desc: "مسيرة عريقة بدأت منذ 5 يناير 1911." },
      { id: 44, title: 'سجل البطولات الذهبي', url: '/Pages/Champions', icon: Trophy, desc: "خزينة الألقاب الكروية والقارية." },
      { id: 45, title: 'مجلس الإدارة والرؤساء', url: '/Pages/Directors', icon: Building2, desc: "قيادة نادي الزمالك للألعاب الرياضية." },
      { id: 46, title: 'المتحف الملكي وقاعة الأساطير', url: '/Pages/Measum', icon: Award, desc: "معرض الكؤوس والمقتنيات التاريخية." },
    ],
    featured: {
      title: "استاد القاهرة الدولي",
      desc: "اكتشف تاريخ وعمارة وأعظم ليالي الزمالك في الاستاد العريق.",
      url: "/Pages/Stadium",
      tag: "Home Venue"
    }
  },
  { id: 5, title: 'المباريات', url: '/Pages/Fixtures', icon: Calendar },
  { id: 6, title: 'الترتيب', url: '/Pages/Table', icon: Trophy },
  { id: 7, title: 'الاستاد', url: '/Pages/Stadium', icon: Landmark },
  { id: 8, title: 'المركز المباشر', url: '/Pages/LiveCenter', icon: Activity, isLive: true },
  { id: 9, title: 'الانتقالات', url: '/Pages/Transfers', icon: ArrowLeftRight },
];

const QUICK_ROUTES = [
  { title: 'استاد القاهرة الدولي', subtitle: 'الموقع، السعة، والتاريخ', url: '/Pages/Stadium', badge: 'الاستاد' },
  { title: 'الرعاة والشركاء الرسميون', subtitle: 'النيل، نايك، رجينا، أونيرو، دريم 2000', url: '/Pages/Sponsors', badge: 'شركاء' },
  { title: 'جدول المباريات والنتائج', subtitle: 'مباريات الدوري والكأس وإفريقيا', url: '/Pages/Fixtures', badge: 'مباريات' },
  { title: 'سجل البطولات الذهبي', subtitle: 'خزينة بطولات القلعة البيضاء', url: '/Pages/Champions', badge: 'بطولات' },
  { title: 'قناة الزمالك الرسمية', subtitle: 'البث والبرامج الرسمية', url: '/Pages/ZamalekTV', badge: 'إعلام' },
  { title: 'المتجر الرسمي', subtitle: 'أطقم نايك 2025/2026', url: '/Pages/Store', badge: 'المتجر' },
];

const SEARCH_TAGS = [
  'استاد القاهرة', 'عبد الله السعيد', 'الدوري المصري', 'الجزيري', 'نايك', 'شيكابالا', 'بطولات'
];

export default function Nav({ openModalAll, setOpenModalAll }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const { user } = useAuth();
  const { news: backendNews } = useNews();
  const searchInputRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const nextScrolled = window.scrollY > 40;
      setScrolled((current) =>
        current === nextScrolled ? current : nextScrolled,
      );
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setIsOpen(false);
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 80);
    }
  }, [searchOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen || searchOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen, searchOpen]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];

    const matches = [];

    QUICK_ROUTES.forEach((route) => {
      if (route.title.toLowerCase().includes(q) || route.subtitle.toLowerCase().includes(q)) {
        matches.push({ ...route, type: 'صفحة' });
      }
    });

    zamalekPlayersWithId.forEach((p) => {
      if (p.name?.toLowerCase().includes(q) || p.position?.toLowerCase().includes(q)) {
        matches.push({
          title: p.name,
          subtitle: `${p.position} • #${p.number ?? '--'}`,
          url: `/Pages/Player/${p.id}`,
          badge: 'لاعب',
          type: 'لاعب',
        });
      }
    });

    const activeNews = backendNews?.length > 0 ? backendNews : newsList;
    activeNews.forEach((n) => {
      if (n.title?.toLowerCase().includes(q)) {
        matches.push({
          title: n.title,
          subtitle: n.category || 'أخبار القلعة البيضاء',
          url: `/Pages/News/${n._id || n.id || ''}`,
          badge: 'خبر',
          type: 'خبر',
        });
      }
    });

    zamalekTitles.forEach((t) => {
      if (t.Title?.toLowerCase().includes(q)) {
        matches.push({
          title: t.Title,
          subtitle: `${t.num} لقب رسمي`,
          url: '/Pages/Champions',
          badge: 'بطولة',
          type: 'بطولة',
        });
      }
    });

    zamalekLegends.forEach((l) => {
      if (l.name?.toLowerCase().includes(q)) {
        matches.push({
          title: l.name,
          subtitle: l.role || 'أسطورة القلعة البيضاء',
          url: '/Pages/Legends',
          badge: 'أسطورة',
          type: 'أسطورة',
        });
      }
    });

    return matches.slice(0, 8);
  }, [searchQuery, backendNews]);

  return (
    <>
      {/* Top Announcement Bar */}
      <div
        dir="rtl"
        className={`relative z-[101] w-full bg-zinc-950 text-white text-xs py-2 px-4 border-b border-white/10 transition-transform duration-300 font-heading h-9 ${
          scrolled ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="container mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 overflow-hidden">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary text-primary-foreground text-[10px] font-black shrink-0">
              <Flame size={11} />
              القلعة البيضاء
            </span>
            <Link
              href="/Pages/Stadium"
              className="truncate font-semibold text-white/85 hover:text-white text-[11px] sm:text-xs transition-colors"
            >
              معقل البطولات: <span className="font-black underline decoration-primary/70">استاد القاهرة الدولي</span> • اكتشف التاريخ والخريطة التفاعلية
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-4 text-white/75 font-medium text-[11px] shrink-0">
            <Link href="/Pages/ZamalekTV" className="hover:text-white transition-colors flex items-center gap-1">
              <Radio size={12} className="text-primary" />
              <span>قناة الزمالك</span>
            </Link>
            <span className="w-1 h-1 rounded-full bg-white/25" />
            <a
              href="https://tazkarti.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              <Ticket size={12} className="text-amber-400" />
              <span>حجز التذاكر</span>
            </a>
            <span className="w-1 h-1 rounded-full bg-white/25" />
            <Link href="/Pages/Sponsors" className="hover:text-white transition-colors flex items-center gap-1">
              <ShieldCheck size={12} className="text-emerald-400" />
              <span>الرعاة</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <nav
        dir="rtl"
        aria-label="الملاحة الرئيسية"
        className={`sticky top-0 w-full z-[100] transition-all duration-300 font-heading ${
          scrolled
            ? 'py-2.5 bg-background/95 backdrop-blur-xl border-b border-border shadow-lg'
            : 'py-3 bg-background/85 backdrop-blur-md border-b border-border/60'
        }`}
      >
        {/* Signature Zamalek Twin Stripes */}
        <div className="absolute top-0 left-0 right-0 h-[4px] zsc-twin-stripes pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 max-w-8xl">
          <div className="flex items-center justify-between w-full gap-4">
            {/* Brand Logo */}
            <Link
              href="/"
              className="flex items-center gap-3 group relative z-10 shrink-0 focus-visible:outline-none"
              aria-label="الصفحة الرئيسية لنادي الزمالك"
            >
              <div className="relative w-11 h-11 md:w-12 md:h-12 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/zsc.png"
                  alt="شعار نادي الزمالك"
                  fill
                  sizes="(max-width: 768px) 44px, 48px"
                  className="object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col justify-center">
                <div className="flex items-center gap-2">
                  <span className="text-base md:text-lg font-black leading-none tracking-tight text-foreground group-hover:text-primary transition-colors font-display">
                    ZAMALEK SC
                  </span>
                  <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-primary/10 border border-primary/20 text-[10px] font-black text-primary">
                    1911
                  </span>
                </div>
                <span className="text-[10px] font-extrabold text-muted-foreground mt-0.5">
                  مدرسة الفن والهندسة
                </span>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-0.5" role="menubar">
              {LINKS.map((link) => {
                const isHovered = activeDropdown === link.id;
                return (
                  <div
                    key={link.id}
                    className="relative py-1"
                    role="none"
                    onMouseEnter={() => setActiveDropdown(link.id)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <Link
                      href={link.url}
                      role="menuitem"
                      aria-haspopup={link.sublinks ? 'true' : 'false'}
                      aria-expanded={isHovered}
                      onClick={(e) => {
                        if (link.url === '#') e.preventDefault();
                      }}
                      className={`px-2.5 xl:px-3 py-2 rounded-full text-xs font-extrabold flex items-center gap-1.5 transition-all relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap ${
                        isHovered ? 'text-primary' : 'text-foreground/85 hover:text-foreground'
                      }`}
                    >
                      {isHovered && (
                        <motion.div
                          layoutId="navHoverPill"
                          className="absolute inset-0 bg-primary/10 border border-primary/20 rounded-full"
                          transition={{ type: "spring", bounce: 0.15, duration: 0.4 }}
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-1.5">
                        {link.title}
                        {link.isLive && (
                          <span className="flex h-2 w-2 relative">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600" />
                          </span>
                        )}
                      </span>
                      {link.sublinks && (
                        <ChevronDown
                          size={12}
                          className={`relative z-10 transition-transform duration-200 ${
                            isHovered ? 'rotate-180 text-primary' : 'text-muted-foreground'
                          }`}
                        />
                      )}
                    </Link>

                    {/* Mega Menu */}
                    <AnimatePresence>
                      {link.sublinks && isHovered && (
                        <motion.div
                          initial={{ opacity: 0, y: 12, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.98 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full right-1/2 translate-x-1/2 mt-2 w-[640px] bg-popover/98 backdrop-blur-2xl border border-border rounded-3xl shadow-2xl overflow-hidden z-[110]"
                          role="menu"
                        >
                          <div className="h-1 w-full zsc-twin-stripes" />
                          <div className="p-5 grid grid-cols-12 gap-5">
                            <div className="col-span-7 grid grid-cols-1 gap-1">
                              {link.sublinks.map((sublink) => {
                                const SubIcon = sublink.icon;
                                return (
                                  <Link
                                    key={sublink.id}
                                    href={sublink.url}
                                    role="menuitem"
                                    onClick={() => setActiveDropdown(null)}
                                    className="flex items-start gap-3 p-2.5 rounded-2xl hover:bg-primary/10 border border-transparent hover:border-primary/20 transition-all group/item"
                                  >
                                    <div className="w-9 h-9 shrink-0 rounded-xl bg-muted flex items-center justify-center group-hover/item:bg-primary group-hover/item:text-primary-foreground transition-all text-muted-foreground">
                                      {SubIcon && <SubIcon size={17} />}
                                    </div>
                                    <div className="flex flex-col">
                                      <span className="text-xs font-black text-foreground group-hover/item:text-primary transition-colors">
                                        {sublink.title}
                                      </span>
                                      <span className="text-[11px] text-muted-foreground font-medium leading-snug">
                                        {sublink.desc}
                                      </span>
                                    </div>
                                  </Link>
                                );
                              })}
                            </div>

                            {link.featured && (
                              <div className="col-span-5 flex flex-col justify-between p-5 rounded-2xl bg-card border border-border relative overflow-hidden group/feat">
                                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/15 rounded-full blur-2xl" />
                                <div className="relative z-10">
                                  <span className="inline-block px-2.5 py-1 rounded-full bg-primary text-primary-foreground text-[10px] font-black uppercase mb-3">
                                    {link.featured.tag}
                                  </span>
                                  <h4 className="text-sm font-black text-foreground mb-1.5">
                                    {link.featured.title}
                                  </h4>
                                  <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                                    {link.featured.desc}
                                  </p>
                                </div>
                                <Link
                                  href={link.featured.url}
                                  onClick={() => setActiveDropdown(null)}
                                  className="relative z-10 mt-4 inline-flex items-center gap-1.5 text-xs font-black text-primary hover:underline"
                                >
                                  <span>استكشف الآن</span>
                                  <ChevronLeft size={14} />
                                </Link>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2 z-10 shrink-0">
              <Link
                href="/Pages/Store"
                className="hidden xl:flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground text-xs font-black transition-all shadow-md"
              >
                <ShoppingBag size={14} />
                <span>المتجر</span>
              </Link>

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="بحث في الموقع"
                className="flex items-center gap-2 px-3 py-2 rounded-full bg-card border border-border hover:border-primary/40 text-foreground text-xs font-bold cursor-pointer transition-colors"
              >
                <Search size={14} />
                <span className="hidden md:inline text-muted-foreground">بحث...</span>
                <kbd className="hidden xl:inline-block px-1.5 py-0.5 rounded text-[9px] font-mono bg-muted text-muted-foreground">
                  Ctrl+K
                </kbd>
              </button>

              {/* Kit Theme Switcher */}
              <div className="hidden sm:block">
                <KitThemeSwitcher variant="dropdown" />
              </div>

              {/* User Avatar */}
              {user ? (
                <div className="flex items-center gap-1.5">
                  <Link
                    href="/Pages/Profile"
                    className="relative block rounded-full p-0.5 border-2 border-primary/50 hover:border-primary transition-all"
                  >
                    <Image
                      src={user?.profilePhoto?.url || '/zsc.png'}
                      alt="الملف الشخصي"
                      width={32}
                      height={32}
                      className="rounded-full object-cover aspect-square"
                    />
                  </Link>
                  {user?.isAdmin && (
                    <button
                      type="button"
                      onClick={() => setOpenModalAll(true)}
                      aria-label="إضافة محتوى"
                      className="p-2 text-primary bg-primary/10 hover:bg-primary hover:text-primary-foreground rounded-full transition-all cursor-pointer"
                    >
                      <MdEdit size={14} />
                    </button>
                  )}
                </div>
              ) : (
                <Link
                  href="/Pages/Login"
                  aria-label="تسجيل الدخول"
                  className="p-2 rounded-full bg-card hover:border-primary/40 border border-border text-foreground transition-colors"
                >
                  <User size={15} />
                </Link>
              )}

              {/* Mobile Menu Toggle */}
              <button
                type="button"
                aria-label="فتح القائمة"
                className="lg:hidden p-2 rounded-full bg-primary text-primary-foreground shadow-md cursor-pointer"
                onClick={() => setIsOpen(true)}
              >
                <Menu size={18} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-[105] bg-black/70 backdrop-blur-md lg:hidden"
            />
            <motion.div
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              className="fixed inset-y-0 right-0 z-[110] w-full max-w-[88%] sm:max-w-md bg-background border-l border-border shadow-2xl lg:hidden flex flex-col"
              dir="rtl"
            >
              <div className="p-5 flex items-center justify-between border-b border-border bg-card">
                <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center gap-3">
                  <div className="relative w-9 h-9">
                    <Image
                      src="/zsc.png"
                      alt="ZSC شعار"
                      fill
                      sizes="36px"
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <div className="text-base font-black text-foreground font-display">ZAMALEK SC</div>
                    <div className="text-[10px] font-bold text-primary">القلعة البيضاء • 1911</div>
                  </div>
                </Link>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="إغلاق القائمة"
                  className="p-2 rounded-full bg-muted text-foreground hover:bg-primary hover:text-primary-foreground transition-all cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Kit Theme Switcher inside Drawer */}
              <div className="p-4 border-b border-border bg-card/50 space-y-2">
                <div className="text-[11px] font-black text-muted-foreground">
                  اختر طقم الهوية البصرية:
                </div>
                <KitThemeSwitcher variant="inline" />
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-2">
                {LINKS.map((link) => {
                  const isExpanded = mobileExpanded === link.id;
                  return (
                    <div key={link.id} className="rounded-2xl border border-border bg-card/60 overflow-hidden">
                      <div className="flex items-center justify-between p-3">
                        <Link
                          href={link.url}
                          onClick={(e) => {
                            if (link.sublinks) {
                              e.preventDefault();
                              setMobileExpanded(isExpanded ? null : link.id);
                            } else {
                              setIsOpen(false);
                            }
                          }}
                          className="flex items-center gap-2.5 text-foreground font-black text-xs hover:text-primary transition-colors flex-1"
                        >
                          {link.icon && <link.icon size={16} className="text-primary" />}
                          <span>{link.title}</span>
                          {link.isLive && (
                            <span className="flex h-2 w-2 relative">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600" />
                            </span>
                          )}
                        </Link>
                        {link.sublinks && (
                          <button
                            type="button"
                            onClick={() => setMobileExpanded(isExpanded ? null : link.id)}
                            className="p-1.5 text-muted-foreground rounded-lg cursor-pointer"
                            aria-label={`فتح قائمة ${link.title}`}
                          >
                            <ChevronDown
                              size={16}
                              className={`transition-transform duration-200 ${
                                isExpanded ? 'rotate-180 text-primary' : ''
                              }`}
                            />
                          </button>
                        )}
                      </div>

                      {link.sublinks && isExpanded && (
                        <div className="px-3 pb-3 pt-1 border-t border-border/60 space-y-1.5 bg-background/60">
                          {link.sublinks.map((sub) => (
                            <Link
                              key={sub.id}
                              href={sub.url}
                              onClick={() => setIsOpen(false)}
                              className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-card transition-all"
                            >
                              <div className="w-7 h-7 shrink-0 flex items-center justify-center rounded-lg bg-primary/10 text-primary mt-0.5">
                                {sub.icon && <sub.icon size={14} />}
                              </div>
                              <div>
                                <div className="font-bold text-xs text-foreground">{sub.title}</div>
                                <p className="text-[10px] text-muted-foreground leading-tight mt-0.5">
                                  {sub.desc}
                                </p>
                              </div>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="p-4 border-t border-border bg-card space-y-2">
                <Link
                  href="/Pages/Stadium"
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center gap-2 justify-center py-2.5 rounded-xl bg-muted text-foreground font-black text-xs border border-border"
                >
                  <Landmark size={14} className="text-primary" /> استاد القاهرة الدولي
                </Link>
                <Link
                  href="/Pages/Store"
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center gap-2 justify-center py-2.5 rounded-xl bg-primary text-primary-foreground font-black text-xs shadow-md"
                >
                  <ShoppingBag size={14} /> زيارة المتجر الرسمي
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Functional Global Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSearchOpen(false)}
              className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, y: -24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.97 }}
              transition={{ type: "spring", damping: 25, stiffness: 320 }}
              className="fixed top-20 left-1/2 -translate-x-1/2 z-[125] w-full max-w-2xl px-4"
              dir="rtl"
            >
              <div className="bg-popover border border-border rounded-3xl shadow-2xl p-5 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 zsc-twin-stripes" />
                <div className="flex items-center gap-3 pb-3 border-b border-border">
                  <Search size={18} className="text-primary shrink-0" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="ابحث عن لاعبين، أخبار، بطولات، استاد القاهرة، رعاة..."
                    className="flex-1 bg-transparent text-sm font-bold text-foreground outline-none placeholder:text-muted-foreground"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="text-xs text-muted-foreground hover:text-foreground px-2 cursor-pointer"
                    >
                      مسح
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    aria-label="إغلاق البحث"
                    className="p-1.5 text-muted-foreground hover:text-foreground rounded-full bg-muted cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Live Results or Quick Tags */}
                {searchQuery.trim() ? (
                  <div className="mt-4 max-h-80 overflow-y-auto space-y-1.5">
                    {searchResults.length > 0 ? (
                      searchResults.map((res, idx) => (
                        <Link
                          key={`${res.url}-${idx}`}
                          href={res.url}
                          onClick={() => setSearchOpen(false)}
                          className="flex items-center justify-between gap-3 p-3 rounded-2xl hover:bg-primary/10 border border-transparent hover:border-primary/20 transition-all"
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-black text-foreground truncate">
                              {res.title}
                            </div>
                            <div className="text-xs font-medium text-muted-foreground truncate">
                              {res.subtitle}
                            </div>
                          </div>
                          <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black shrink-0">
                            {res.badge}
                          </span>
                        </Link>
                      ))
                    ) : (
                      <div className="py-10 text-center text-sm font-bold text-muted-foreground">
                        لم يتم العثور على نتائج مطابقة لـ «{searchQuery}»
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="mt-4 space-y-4">
                    <div>
                      <p className="text-[11px] font-extrabold text-muted-foreground mb-2">
                        الكلمات الأكثر بحثاً:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {SEARCH_TAGS.map((tag, index) => (
                          <button
                            key={index}
                            type="button"
                            onClick={() => setSearchQuery(tag)}
                            className="px-3 py-1.5 rounded-full bg-muted hover:bg-primary/15 hover:text-primary text-xs font-bold text-foreground transition-all cursor-pointer"
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-border grid sm:grid-cols-2 gap-2">
                      {QUICK_ROUTES.slice(0, 4).map((item) => (
                        <Link
                          key={item.url}
                          href={item.url}
                          onClick={() => setSearchOpen(false)}
                          className="p-2.5 rounded-xl bg-card border border-border hover:border-primary/40 flex items-center justify-between transition-all"
                        >
                          <span className="text-xs font-black text-foreground truncate">
                            {item.title}
                          </span>
                          <ChevronLeft size={14} className="text-primary shrink-0" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
