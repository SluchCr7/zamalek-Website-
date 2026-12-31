'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  ArrowLeft,
  Award,
  BarChart3,
  Crown,
  Flame,
  Globe,
  Goal,
  History,
  Medal,
  Shield,
  Shirt,
  Timer,
  Trophy,
  TrendingUp,
  Users,
  Zap,
  CalendarDays,
} from 'lucide-react';
import {
  zamalekCoachingStaff,
  zamalekHistory,
  zamalekPlayersWithId,
  zamalekStats,
  zamalekTitles,
} from '@/utils/data';

const tabs = [
  { id: 'Roster', label: 'قائمة اللاعبين', icon: Users },
  { id: 'Statistics', label: 'الإحصائيات', icon: BarChart3 },
  { id: 'Coaching', label: 'الجهاز الفني', icon: Shield },
  { id: 'History', label: 'سجل البطولات', icon: Trophy },
];

const positionLabels = {
  Goalkeeper: 'حارس مرمى',
  Defender: 'مدافع',
  Midfielder: 'خط وسط',
  Forward: 'مهاجم',
};

const titleLabels = {
  'Egyptian Premier League': 'الدوري المصري الممتاز',
  'Egypt Cup': 'كأس مصر',
  'Egyptian Super Cup': 'كأس السوبر المصري',
  'CAF Champions League': 'دوري أبطال أفريقيا',
  'CAF Confederation Cup': 'كأس الكونفيدرالية الأفريقية',
  'CAF Super Cup': 'كأس السوبر الأفريقي',
  "African Cup Winners' Cup": 'كأس الكؤوس الأفريقية',
  'Afro-Asian Club Championship': 'الكأس الأفروآسيوية للأندية',
  'Arab Champions Cup': 'البطولة العربية للأندية',
  'Sultan Hussein Cup': 'كأس السلطان حسين',
};

const featuredTrophies = [
  { title: 'Egyptian Premier League', label: 'لقب الدوري المصري' },
  { title: 'Egypt Cup', label: 'لقب كأس مصر' },
  { title: 'CAF Champions League', label: 'لقب دوري أبطال أفريقيا' },
  { title: 'CAF Confederation Cup', label: 'لقب الكونفدرالية' },
].map(({ title, label }) => ({
  label,
  value: zamalekTitles.find((item) => item.Title === title)?.num ?? 0,
}));

const historyMilestoneCopy = {
  'الميلاد والتأسيس (قصر النيل)': {
    title: 'تأسيس نادي قصر النيل',
    description:
      'في 5 يناير 1911 تأسس نادي قصر النيل، النواة الأولى لنادي الزمالك. ارتبطت البدايات بالمستشار البلجيكي جورج مرزباخ، ثم أخذ النادي يتطور بوصفه مؤسسة رياضية وثقافية في القاهرة.',
  },
  'عصر المختلط والتمصير': {
    title: 'انتقال الاسم والمقر وبدايات الهوية المصرية',
    description:
      'انتقل النادي إلى وسط القاهرة وحمل اسم نادي المختلط. وفي عام 1917 تولى الدكتور محمد بدر رئاسة النادي، وهي محطة بارزة في مسار تطور هويته وإدارته.',
  },
  'أول لقب رسمي وكسر الاحتكار': {
    title: 'كأس السلطان حسين عام 1921',
    description:
      'أحرز الزمالك كأس السلطان حسين عام 1921، وهي من أقدم البطولات التي يوثقها سجل النادي. مثّلت البطولة بداية مبكرة لمسيرة تنافسية امتدت إلى البطولات المصرية والقارية.',
  },
  'نادي فاروق والرعاية الملكية': {
    title: 'حقبة نادي فاروق الأول',
    description:
      'حمل النادي اسم نادي فاروق الأول من 1941 إلى 1952. وترافق هذا التحول مع استمرار مشاركته في البطولات المحلية وحضوره في المشهد الرياضي المصري.',
  },
  'الاستقرار في ميت عقبة': {
    title: 'الانتقال إلى مقر ميت عقبة',
    description:
      'انتقل الزمالك إلى مقره في ميت عقبة عام 1959. مثّل المقر الجديد مرحلة مهمة في توسع منشآت النادي ونمو نشاطه الرياضي.',
  },
  'أول دوري عام في التاريخ': {
    title: 'أول لقب للدوري المصري',
    description:
      'توج الزمالك بلقب الدوري المصري للمرة الأولى في موسم 1959–1960. وثّق هذا اللقب انتقال الفريق إلى مرحلة جديدة من المنافسة على البطولة المحلية.',
  },
  'غزو القارة السمراء': {
    title: 'أول تتويج بدوري أبطال أفريقيا',
    description:
      'فاز الزمالك بدوري أبطال أفريقيا للمرة الأولى عام 1984 بعد نهائي أمام شوتينغ ستارز النيجيري. وكانت هذه البداية لسجل ممتد من المشاركات والتتويجات القارية.',
  },
  'نادي القرن الإفريقي (الواقع الرقمي)': {
    title: 'تراكم الألقاب القارية',
    description:
      'واصل الزمالك حضوره في المسابقات الأفريقية خلال العقود التالية. يسجل أرشيف الموقع ألقاب دوري أبطال أفريقيا في 1986 و1993 و1996 و2002، إلى جانب تتويجات قارية أخرى مفصلة أدناه.',
  },
  'المئوية التاريخية': {
    title: 'مئوية النادي',
    description:
      'أكمل الزمالك مئة عام على تأسيسه عام 2011. مثّلت المناسبة فرصة لاستحضار محطات النادي ورموزه عبر أجيال مختلفة.',
  },
  'ثنائية 2015 والعودة للمنصات': {
    title: 'ثنائية الدوري والكأس',
    description:
      'جمع الزمالك بين الدوري المصري وكأس مصر في موسم 2014–2015، في محطة بارزة من عودة الفريق إلى منصات التتويج المحلية.',
  },
  'درع الدوري لموسمين متتاليين': {
    title: 'الدوري لموسمين متتاليين',
    description:
      'احتفظ الزمالك بلقب الدوري المصري في موسمي 2020–2021 و2021–2022، مسجلاً لقبين متتاليين في سجل البطولة.',
  },
  'السوبر الإفريقي 2024 (الرياض)': {
    title: 'كأس السوبر الأفريقي في الرياض',
    description:
      'حصد الزمالك كأس السوبر الأفريقي 2024 للمرة الخامسة وفق سجل بطولاته، عقب مواجهة الأهلي في الرياض. وأضاف اللقب محطة جديدة إلى رصيد الفريق القاري.',
  },
};

const historyImageOverrides = {
  'السوبر الإفريقي 2024 (الرياض)': '/history/سوبر_افريقي2024.webp',
};

const titleCategoryInfo = [
  {
    key: 'local',
    label: 'البطولات المحلية',
    description: 'سجل الألقاب في مسابقات الكرة المصرية.',
  },
  {
    key: 'continental',
    label: 'البطولات الأفريقية',
    description: 'محطات الزمالك في مسابقات الأندية الأفريقية.',
  },
  {
    key: 'regional',
    label: 'البطولات الإقليمية',
    description: 'ألقاب عربية وأفروآسيوية مسجلة في أرشيف النادي.',
  },
];

function getNationalityLabel(nationality) {
  const labels = {
    Egypt: 'مصر',
    Morocco: 'المغرب',
    Angola: 'أنغولا',
    Palestine: 'فلسطين',
    Brazil: 'البرازيل',
    Tunisia: 'تونس',
  };

  return labels[nationality] || nationality;
}

function getPlayerAge(birthDate) {
  if (!birthDate) return null;

  const date = new Date(birthDate);
  if (Number.isNaN(date.getTime())) return null;

  const today = new Date();
  const hadBirthday =
    today.getMonth() > date.getMonth() ||
    (today.getMonth() === date.getMonth() &&
      today.getDate() >= date.getDate());

  return today.getFullYear() - date.getFullYear() - (hadBirthday ? 0 : 1);
}

export default function FootballPlayersPage() {
  const [activeTab, setActiveTab] = useState('Roster');
  const rosterGroups = useMemo(
    () => [
      {
        key: 'gk',
        title: 'حراس المرمى',
        position: 'Goalkeeper',
        players: zamalekPlayersWithId.filter(
          (player) => player.mainPosition === 'Goalkeeper',
        ),
      },
      {
        key: 'df',
        title: 'خط الدفاع',
        position: 'Defender',
        players: zamalekPlayersWithId.filter(
          (player) => player.mainPosition === 'Defender',
        ),
      },
      {
        key: 'mf',
        title: 'خط الوسط',
        position: 'Midfielder',
        players: zamalekPlayersWithId.filter(
          (player) => player.mainPosition === 'Midfielder',
        ),
      },
      {
        key: 'fw',
        title: 'خط الهجوم',
        position: 'Forward',
        players: zamalekPlayersWithId.filter(
          (player) => player.mainPosition === 'Forward',
        ),
      },
    ],
    [],
  );

  return (
    <main
      className="min-h-screen w-full bg-background text-foreground"
      dir="rtl"
      style={{
        '--primary': '#dc2626',
        '--primary-hover': '#b91c1c',
        '--primary-foreground': '#ffffff',
        '--primary-rgb': '220, 38, 38',
        '--ring': '#dc2626',
      }}
    >
      <section className="relative flex min-h-[620px] items-center justify-center overflow-hidden bg-background md:min-h-[80vh]">
        <Image
          src="/squads/football-min.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-25 saturate-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/65 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(220,38,38,0.12)_0%,_transparent_62%)]" />
        <div className="absolute inset-0 opacity-15 [background-image:linear-gradient(to_right,rgba(127,29,29,.13)_1px,transparent_1px),linear-gradient(to_bottom,rgba(127,29,29,.13)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />

        <div className="container relative z-10 mx-auto w-full max-w-6xl px-4 py-16 text-center sm:py-20">
          <div className="mx-auto max-w-5xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-600/20 bg-red-600/5 px-5 py-2.5 text-[10px] font-black uppercase tracking-[0.24em] text-red-700"
            >
              <Trophy size={14} />
              <span>Zamalek Football · The White Knights</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.55 }}
              className="text-6xl font-black italic leading-[1.05] tracking-tighter sm:text-7xl md:text-9xl"
            >
              فرسان <span className="text-primary">الكرة</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16, duration: 0.5 }}
              className="mx-auto mt-5 max-w-2xl text-sm font-semibold leading-7 text-muted-foreground sm:text-base"
            >
              قائمة الفريق الأول، أبطاله، وأرقامه التي صنعت تاريخ القلعة البيضاء.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.55 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-5 border-t border-border/70 pt-8 sm:gap-x-10"
            >
              {featuredTrophies.map(({ label, value }, index) => (
                <div key={label} className="flex items-center gap-x-7 sm:gap-x-10">
                  {index > 0 && (
                    <span className="hidden h-12 w-px bg-border md:block" />
                  )}
                  <div className="min-w-[115px] text-center">
                    <div className="font-heading text-4xl font-black italic tabular-nums text-primary sm:text-5xl">
                      {value}
                    </div>
                    <div className="mt-1 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                      {label}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <nav
        aria-label="أقسام الفريق"
        className="sticky top-20 z-40 border-b border-border bg-background/95 py-3 shadow-sm backdrop-blur-xl"
      >
        <div
          role="tablist"
          aria-label="محتوى صفحة الفريق"
          className="container mx-auto flex gap-2 overflow-x-auto px-4"
        >
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              id={`football-tab-${id}`}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              aria-controls={`football-panel-${id}`}
              onClick={() => setActiveTab(id)}
              className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl px-4 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                activeTab === id
                  ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <Icon size={17} />
              {label}
            </button>
          ))}
        </div>
      </nav>

      <div
        id="football-content"
        className="container mx-auto min-h-[420px] scroll-mt-28 px-4 py-12 md:py-16"
      >
        <AnimatePresence mode="wait">
          {activeTab === 'Roster' && (
            <motion.div
              key="roster"
              id="football-panel-Roster"
              role="tabpanel"
              aria-labelledby="football-tab-Roster"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="space-y-14 md:space-y-16"
            >
              {rosterGroups.map((group, groupIndex) => (
                <section key={group.key} aria-labelledby={`group-${group.key}`}>
                  <header className="mb-6 flex items-end justify-between gap-4 border-b border-border pb-4">
                    <div>
                      <div className="mb-2 text-xs font-extrabold text-primary">
                        التشكيلة الأساسية · 0{groupIndex + 1}
                      </div>
                      <h2
                        id={`group-${group.key}`}
                        className="text-2xl font-black sm:text-3xl"
                      >
                        {group.title}
                      </h2>
                    </div>
                    <span className="rounded-full bg-muted px-3 py-1.5 text-xs font-bold text-muted-foreground">
                      {group.players.length} لاعبين
                    </span>
                  </header>

                  {group.players.length > 0 ? (
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                      {group.players.map((player, index) => (
                        <PlayerCard
                          key={player.id}
                          player={player}
                          position={group.position}
                          index={index}
                        />
                      ))}
                    </div>
                  ) : (
                    <p className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                      لا توجد بيانات لاعبين لهذا المركز حالياً.
                    </p>
                  )}
                </section>
              ))}
            </motion.div>
          )}

          {activeTab === 'Statistics' && (
            <motion.section
              key="statistics"
              id="football-panel-Statistics"
              role="tabpanel"
              aria-labelledby="football-tab-Statistics"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              <StatisticsPanel rosterGroups={rosterGroups} />
            </motion.section>
          )}

          {activeTab === 'Coaching' && (
            <motion.section
              key="coaching"
              id="football-panel-Coaching"
              role="tabpanel"
              aria-labelledby="football-tab-Coaching"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              <SectionHeading
                eyebrow="الفريق الأول"
                title="الجهاز الفني"
                description="الطاقم الفني المسؤول عن إعداد الفريق وقيادته."
              />
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {zamalekCoachingStaff.map((staff) => (
                  <article
                    key={`${staff.name}-${staff.role}`}
                    className="group overflow-hidden rounded-2xl border border-border bg-card transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                      <Image
                        src={staff.img || '/no_img.jpg'}
                        alt={staff.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover object-top transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 to-transparent" />
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-black">{staff.name}</h3>
                      <p className="mt-1 text-sm font-semibold text-primary">
                        {staff.role}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </motion.section>
          )}

          {activeTab === 'History' && (
            <motion.section
              key="history"
              id="football-panel-History"
              role="tabpanel"
              aria-labelledby="football-tab-History"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              <HistoryPanel />
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <header className="max-w-2xl">
      <p className="text-xs font-extrabold text-primary">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-black sm:text-4xl">{title}</h2>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        {description}
      </p>
    </header>
  );
}

function HistoryPanel() {
  const domesticCompetitions = zamalekTitles.filter(
    (title) => title.category === 'local',
  ).length;
  const continentalCompetitions = zamalekTitles.filter(
    (title) => title.category === 'continental',
  ).length;

  return (
    <div className="space-y-14">
      <SectionHeading
        eyebrow="منذ 1911"
        title="حكاية القلعة البيضاء"
        description="رحلة الزمالك من البدايات في قصر النيل إلى محطاته المحلية والقارية، في خط زمني يضم أبرز التحولات وسجل البطولات."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <OverviewMetric icon={CalendarDays} label="عام التأسيس" value="1911" />
        <OverviewMetric
          icon={History}
          label="محطة تاريخية"
          value={zamalekHistory.length}
        />
        <OverviewMetric
          icon={Trophy}
          label="مسابقة محلية في السجل"
          value={domesticCompetitions}
        />
        <OverviewMetric
          icon={Globe}
          label="مسابقة أفريقية في السجل"
          value={continentalCompetitions}
        />
      </div>

      <div
        role="note"
        className="rounded-2xl border border-primary/20 bg-primary/5 p-4 text-sm leading-6 text-muted-foreground"
      >
        يستند الخط الزمني وسجل الألقاب إلى البيانات التاريخية المحفوظة في
        الموقع؛ وتُعرض مواسم التتويج كما وردت في الأرشيف.
      </div>

      <section aria-labelledby="football-history-timeline">
        <header className="mb-7">
          <p className="text-xs font-extrabold text-primary">محطات مفصلية</p>
          <h3
            id="football-history-timeline"
            className="mt-2 text-2xl font-black sm:text-3xl"
          >
            من التأسيس إلى الإنجازات الحديثة
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            تسلسل زمني يجمع تاريخ التأسيس وتطور النادي وأبرز ألقابه عبر
            الأجيال.
          </p>
        </header>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute bottom-8 right-[7px] top-8 w-px bg-border"
          />
          <ol className="space-y-5">
            {zamalekHistory.map((milestone, index) => {
              const copy = historyMilestoneCopy[milestone.title] || {
                title: milestone.title,
                description: milestone.description,
              };
              const eventYears = milestone.year.match(/\d{4}/g) || [];
              const relatedTitles = zamalekTitles.filter((title) =>
                title.years.some((season) =>
                  eventYears.some((year) => season.includes(year)),
                ),
              );

              return (
                <li
                  key={`${milestone.year}-${milestone.title}`}
                  className="relative pr-10 sm:pr-14"
                >
                  <span
                    aria-hidden="true"
                    className="absolute right-0 top-7 flex h-4 w-4 items-center justify-center rounded-full border-4 border-background bg-primary ring-2 ring-primary/20"
                  />
                  <article className="grid overflow-hidden rounded-3xl border border-border bg-card transition hover:border-primary/40 hover:shadow-xl lg:grid-cols-2">
                    <div className="p-5 sm:p-7">
                      <div className="mb-4 flex flex-wrap items-center gap-2">
                        <span
                          className="rounded-full bg-primary/10 px-3 py-1 text-xs font-black text-primary"
                          dir="ltr"
                        >
                          {milestone.year}
                        </span>
                        <span className="text-xs font-semibold text-muted-foreground">
                          محطة {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <h4 className="text-xl font-black sm:text-2xl">
                        {copy.title}
                      </h4>
                      <p className="mt-3 text-sm leading-7 text-muted-foreground">
                        {copy.description}
                      </p>
                      {relatedTitles.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {relatedTitles.slice(0, 3).map((title) => (
                            <span
                              key={title.Title}
                              className="rounded-lg border border-border bg-muted/70 px-2.5 py-1.5 text-[11px] font-bold"
                            >
                              {titleLabels[title.Title] || title.Title}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="relative min-h-56 bg-muted sm:min-h-72">
                      <Image
                        src={
                          historyImageOverrides[milestone.title] ||
                          milestone.img ||
                          '/no_img.jpg'
                        }
                        alt={copy.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section aria-labelledby="football-trophy-archive">
        <header className="mb-7">
          <p className="text-xs font-extrabold text-primary">أرشيف الألقاب</p>
          <h3
            id="football-trophy-archive"
            className="mt-2 text-2xl font-black sm:text-3xl"
          >
            البطولات وسنوات التتويج
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            استعرض البطولات حسب نطاقها، وافتح كل سجل للاطلاع على مواسم الفوز
            بالتفصيل.
          </p>
        </header>

        <div className="space-y-10">
          {titleCategoryInfo.map((category) => {
            const categoryTitles = zamalekTitles.filter(
              (title) => title.category === category.key,
            );

            if (categoryTitles.length === 0) return null;

            return (
              <section key={category.key}>
                <header className="mb-4 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <h4 className="text-xl font-black">{category.label}</h4>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {category.description}
                    </p>
                  </div>
                  <span className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-bold text-muted-foreground">
                    {categoryTitles.length} مسابقات
                  </span>
                </header>
                <div className="grid gap-4 md:grid-cols-2">
                  {categoryTitles.map((title) => (
                    <TrophyHistoryCard key={title.Title} title={title} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function TrophyHistoryCard({ title }) {
  const years = [...title.years].sort(
    (left, right) => Number(left.slice(0, 4)) - Number(right.slice(0, 4)),
  );

  return (
    <article className="rounded-2xl border border-border bg-card p-5 transition hover:border-primary/40 hover:shadow-lg sm:p-6">
      <header className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h5 className="text-lg font-black">
            {titleLabels[title.Title] || title.Title}
          </h5>
          <p className="mt-1 text-sm text-muted-foreground">
            {title.num} لقباً مسجلاً
          </p>
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Trophy size={20} />
        </span>
      </header>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-muted/70 p-3">
          <p className="text-[11px] font-semibold text-muted-foreground">
            أقدم تتويج في السجل
          </p>
          <p className="mt-1 font-black tabular-nums" dir="ltr">
            {years[0]}
          </p>
        </div>
        <div className="rounded-xl bg-muted/70 p-3">
          <p className="text-[11px] font-semibold text-muted-foreground">
            أحدث تتويج في السجل
          </p>
          <p className="mt-1 font-black tabular-nums" dir="ltr">
            {years[years.length - 1]}
          </p>
        </div>
      </div>

      <details className="group mt-4 border-t border-border pt-4">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <span>عرض مواسم التتويج ({years.length})</span>
          <CalendarDays
            size={16}
            className="transition-transform group-open:rotate-180"
          />
        </summary>
        <div
          className="mt-3 flex flex-wrap gap-2"
          aria-label={`سنوات التتويج في ${titleLabels[title.Title] || title.Title}`}
          dir="ltr"
        >
          {years.map((year) => (
            <span
              key={year}
              className="rounded-lg border border-border bg-muted px-2.5 py-1.5 text-xs font-bold tabular-nums"
            >
              {year}
            </span>
          ))}
        </div>
      </details>
    </article>
  );
}

function StatisticsPanel({ rosterGroups }) {
  const rosterSize = rosterGroups.reduce(
    (total, group) => total + group.players.length,
    0,
  );
  const nationalityCount = new Set(
    zamalekPlayersWithId.map((player) => player.nationality).filter(Boolean),
  ).size;

  const headlineRecords = [
    {
      label: 'أكبر انتصار',
      value: zamalekStats.highWin.score,
      detail: `على ${zamalekStats.highWin.team} · ${zamalekStats.highWin.competition} ${zamalekStats.highWin.year}`,
      icon: Goal,
    },
    {
      label: 'أكبر فوز في الديربي',
      value: zamalekStats.derbyRecord.largestWinVsAhly,
      detail: `على الأهلي · ${zamalekStats.derbyRecord.years.join(' و ')}`,
      icon: Flame,
    },
    {
      label: 'أسرع هدف',
      value: zamalekStats.fastestGoal.time,
      detail: `${zamalekStats.fastestGoal.player} أمام ${zamalekStats.fastestGoal.opponent} · ${zamalekStats.fastestGoal.year}`,
      icon: Timer,
    },
    {
      label: 'أول ثلاثية مسجلة',
      value: zamalekStats.firstHatrick.player,
      detail: `أمام ${zamalekStats.firstHatrick.opponent} · ${zamalekStats.firstHatrick.year}`,
      icon: Trophy,
    },
    {
      label: 'أكثر لاعب تسجيلاً للثلاثيات',
      value: zamalekStats.mostHatrickScore.num,
      detail: `${zamalekStats.mostHatrickScore.player} · ثلاثيات`,
      icon: Flame,
    },
    {
      label: 'أكثر لاعب تسجيلاً للسوبر هاتريك',
      value: zamalekStats.mostSuperHatrickScore.num,
      detail: `${zamalekStats.mostSuperHatrickScore.player} · سوبر هاتريك`,
      icon: Crown,
    },
  ];

  return (
    <div className="space-y-10">
      <SectionHeading
        eyebrow="أرقام القلعة البيضاء"
        title="إحصائيات الفريق"
        description="ملخص القائمة وسجلات الزمالك الفردية والجماعية."
      />

      <div
        role="note"
        className="flex items-start gap-3 rounded-2xl border border-primary/20 bg-primary/5 p-4 text-sm leading-6"
      >
        <Activity size={18} className="mt-1 shrink-0 text-primary" />
        <p className="text-muted-foreground">
          بيانات الأداء أدناه تاريخية كما هي مسجلة في قاعدة الموقع. لا يتوفر
          حالياً مصدر موثوق لإحصاءات مباريات الموسم الجاري، لذلك لا تُعرض كأرقام
          مباشرة.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <OverviewMetric
          icon={Users}
          label="لاعباً في القائمة"
          value={rosterSize}
        />
        <OverviewMetric
          icon={Shirt}
          label="مراكز اللعب"
          value={rosterGroups.length}
        />
        <OverviewMetric
          icon={Globe}
          label="جنسيات في القائمة"
          value={nationalityCount}
        />
        <OverviewMetric
          icon={Award}
          label="مسابقات في سجل البطولات"
          value={zamalekTitles.length}
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <LeaderList
          title="الهدافون التاريخيون"
          icon={Goal}
          items={zamalekStats.topScorersAllTime}
          getName={(item) => item.player}
          getValue={(item) => item.goals}
          unit="هدفاً"
          getDetail={(item) => `${item.matches} مباراة`}
        />
        <LeaderList
          title="الأكثر مشاركة"
          icon={Activity}
          items={zamalekStats.topPlayMatches}
          getName={(item) => item.name}
          getValue={(item) => item.num}
          unit="مباراة"
        />
        <LeaderList
          title="صناع الأهداف التاريخيون"
          icon={Zap}
          items={zamalekStats.topAssistPlayer}
          getName={(item) => item.name}
          getValue={(item) => item.num}
          unit="تمريرة"
        />
        <LeaderList
          title="أبرز حراس المرمى"
          icon={Shield}
          items={zamalekStats.allTimeGreatGoalkeepers}
          getName={(item) => item.name}
          getValue={(item) => item.cleanSheets}
          unit="شباك نظيفة"
          getDetail={(item) => `${item.matches} مباراة · ${item.titles} لقباً`}
        />
        <LeaderList
          title="أكثر اللاعبين تتويجاً"
          icon={Crown}
          items={zamalekStats.mostTrophiesWon}
          getName={(item) => item.name}
          getValue={(item) => item.trophies}
          unit="لقباً"
        />
        <LeaderList
          title="أهداف المحترفين حسب الجنسية"
          icon={Globe}
          items={zamalekStats.mostCountriesPlayInZamalek}
          getName={(item) => item.country}
          getValue={(item) => item.totalGoals}
          unit="هدفاً"
          getDetail={(item) => `${item.num} لاعباً`}
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <section className="rounded-2xl border border-border bg-card p-5 sm:p-7">
          <header className="mb-5 flex items-center gap-3">
            <TrendingUp size={20} className="text-primary" />
            <h3 className="text-lg font-black">هدافو المواسم المسجلون</h3>
          </header>
          <div className="divide-y divide-border">
            {zamalekStats.topScorerSeason.map((record) => (
              <div
                key={`${record.season}-${record.player}`}
                className="flex items-center justify-between gap-4 py-3"
              >
                <div className="min-w-0">
                  <p className="truncate font-bold">{record.player}</p>
                  <p className="mt-1 text-xs text-muted-foreground" dir="ltr">
                    {record.season}
                  </p>
                </div>
                <span className="shrink-0 rounded-xl bg-primary/10 px-3 py-2 text-sm font-black text-primary">
                  {record.goals} هدفاً
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-card p-5 sm:p-7">
          <header className="mb-5 flex items-center gap-3">
            <Medal size={20} className="text-primary" />
            <h3 className="text-lg font-black">أصغر الهدافين</h3>
          </header>
          <div className="grid gap-3 sm:grid-cols-2">
            {zamalekStats.mostYoungPlayersScore.map((player) => (
              <div
                key={player.name}
                className="rounded-xl bg-muted/70 p-4"
              >
                <p className="font-bold">{player.name}</p>
                <p className="mt-1 text-sm font-semibold text-primary">
                  {player.age} و{player.months}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section>
        <header className="mb-5 flex items-center gap-3">
          <Trophy size={20} className="text-primary" />
          <h3 className="text-xl font-black">أرقام قياسية ومباريات بارزة</h3>
        </header>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {headlineRecords.map((record) => (
            <RecordCard key={record.label} {...record} />
          ))}
          {zamalekStats.derbyRecord.notableResults.map((record) => (
            <RecordCard
              key={`${record.year}-${record.score}`}
              label={`نتيجة بارزة أمام الأهلي · ${record.year}`}
              value={record.score}
              detail={record.context}
              icon={Trophy}
            />
          ))}
          {zamalekStats.mostMatchesAttendance.map((record) => (
            <RecordCard
              key={`${record.year}-${record.against}`}
              label="أعلى حضور مسجل"
              value={record.num}
              detail={`${record.against} · ${record.stadium} · ${record.year}`}
              icon={Users}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

function OverviewMetric({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon size={20} />
      </span>
      <div>
        <p className="text-2xl font-black tabular-nums">{value}</p>
        <p className="mt-1 text-xs font-semibold text-muted-foreground">
          {label}
        </p>
      </div>
    </div>
  );
}

function LeaderList({
  title,
  icon: Icon,
  items,
  getName,
  getValue,
  unit,
  getDetail,
}) {
  const maxValue = Math.max(...items.map((item) => getValue(item)), 1);

  return (
    <section className="rounded-2xl border border-border bg-card p-5 sm:p-7">
      <header className="mb-6 flex items-center gap-3">
        <Icon size={20} className="text-primary" />
        <h3 className="text-lg font-black">{title}</h3>
      </header>
      <ol className="space-y-4">
        {items.map((item, index) => {
          const value = getValue(item);
          return (
            <li key={`${title}-${getName(item)}`}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="text-xs font-black text-primary/70">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="truncate text-sm font-bold">
                    {getName(item)}
                  </span>
                </div>
                <span className="shrink-0 text-sm font-black tabular-nums">
                  {value} <span className="text-xs text-muted-foreground">{unit}</span>
                </span>
              </div>
              <div
                className="h-1.5 overflow-hidden rounded-full bg-muted"
                aria-hidden="true"
              >
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${(value / maxValue) * 100}%` }}
                />
              </div>
              {getDetail && (
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {getDetail(item)}
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function RecordCard({ label, value, detail, icon: Icon }) {
  return (
    <article className="rounded-2xl border border-border bg-card p-5 transition hover:border-primary/40 hover:shadow-lg">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold text-muted-foreground">{label}</p>
          <p className="mt-2 text-2xl font-black tabular-nums text-primary">
            {value}
          </p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {detail}
          </p>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon size={19} />
        </span>
      </div>
    </article>
  );
}

function PlayerCard({ player, position, index }) {
  const age = getPlayerAge(player.birthDate);

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index, 6) * 0.04 }}
      className="group overflow-hidden rounded-2xl border border-border bg-card transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl"
    >
      <Link
        href={`/Pages/Player/${player.id}`}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
      >
        <div className="relative aspect-[4/4.5] overflow-hidden bg-muted">
          <Image
            src={player.img || '/no_img.jpg'}
            alt={player.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-top transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/5 to-black/10" />
          {player.number != null && (
            <span
              aria-label={`رقم القميص ${player.number}`}
              className="absolute left-4 top-3 text-6xl font-black italic leading-none text-white/35"
              dir="ltr"
            >
              {player.number}
            </span>
          )}
          <div className="absolute inset-x-4 bottom-4 text-white">
            <span className="mb-2 inline-flex rounded-full bg-primary px-3 py-1 text-[11px] font-extrabold text-primary-foreground">
              {positionLabels[position] || position}
            </span>
            <h3 className="text-xl font-black leading-snug sm:text-2xl">
              {player.name}
            </h3>
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 p-4">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            <CalendarDays size={15} className="text-primary" />
            {age != null ? `${age} سنة` : 'الفريق الأول'}
          </span>
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            {getNationalityLabel(player.nationality)}
            <ArrowLeft size={15} className="text-primary transition-transform group-hover:-translate-x-1" />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
