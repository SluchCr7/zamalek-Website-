"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, ChevronLeft, Landmark, Shield, Trophy, Users } from "lucide-react";
import { zamalekMatches } from "@/utils/data";

export default function Hero() {
  const nextMatch =
    zamalekMatches.find((m) => m.status === "Upcoming") || zamalekMatches[0];

  return (
    <section
      className="relative min-h-[88vh] pt-36 pb-16 overflow-hidden bg-zinc-950 text-white flex items-center"
      dir="rtl"
    >
      {/* Layered Photography Background */}
      <div className="absolute inset-0">
        <Image
          src="/naserHead.jpg"
          alt="نادي الزمالك — مدرسة الفن والهندسة"
          fill
          priority
          sizes="100vw"
          className="object-cover object-top scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-zinc-950 via-zinc-950/80 to-zinc-950/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/50" />
      </div>

      {/* Signature Zamalek Twin Stripes */}
      <div className="absolute left-0 right-0 top-[40%] h-14 zsc-twin-stripes opacity-20 pointer-events-none -rotate-3 scale-105" />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Editorial Left/Main Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7 space-y-7"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-black backdrop-blur-md">
              <Shield className="w-4 h-4 text-primary" />
              <span>تأسس 5 يناير 1911 • القلعة البيضاء</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black font-heading leading-[1.06] tracking-tight">
                مدرسة <span className="text-primary italic">الفن</span> والهندسة
              </h1>
              <p className="text-lg md:text-2xl font-bold text-white/80">
                نادي الزمالك للألعاب الرياضية — أكثر من 115 عاماً من المجد القاري والمحلي
              </p>
            </div>

            <p className="max-w-2xl text-sm md:text-base leading-loose text-white/75 font-medium border-r-4 border-primary pr-4">
              البيت الرقمي الرسمي لأعرق أندية إفريقيا والشرق الأوسط. تابع أخبار الفريق الأول، جدول المباريات والترتيب، ملفات اللاعبين، واستكشف استاد القاهرة الدولي.
            </p>

            {/* Primary CTAs (Fixed broken routes) */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/Pages/News"
                className="inline-flex items-center gap-2 rounded-2xl bg-primary hover:bg-primary-hover text-primary-foreground px-7 py-4 text-sm font-black transition-all shadow-xl hover:scale-[1.03]"
              >
                <span>آخر أخبار النادي</span>
                <ChevronLeft size={18} />
              </Link>

              <Link
                href="/Pages/Fixtures"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 hover:bg-white/20 backdrop-blur-md px-6 py-4 text-sm font-black text-white transition-all"
              >
                <Calendar size={16} className="text-primary" />
                <span>جدول المباريات</span>
              </Link>

              <Link
                href="/Pages/Stadium"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-black/40 hover:bg-black/70 backdrop-blur-md px-6 py-4 text-sm font-black text-white/90 transition-all"
              >
                <Landmark size={16} className="text-primary" />
                <span>استاد القاهرة</span>
              </Link>
            </div>

            {/* Club Quick Heritage Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-4 max-w-lg">
              <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-3.5">
                <div className="text-2xl md:text-3xl font-black font-display text-primary">14</div>
                <div className="text-[11px] font-bold text-white/70">درع الدوري الممتاز</div>
              </div>
              <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-3.5">
                <div className="text-2xl md:text-3xl font-black font-display text-primary">5</div>
                <div className="text-[11px] font-bold text-white/70">دوري أبطال إفريقيا</div>
              </div>
              <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-3.5">
                <div className="text-2xl md:text-3xl font-black font-display text-primary">29</div>
                <div className="text-[11px] font-bold text-white/70">لقب كأس مصر</div>
              </div>
            </div>
          </motion.div>

          {/* Right Crest & Matchday Feature Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="rounded-[2.25rem] bg-zinc-950/80 backdrop-blur-2xl border border-white/15 p-7 md:p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-1.5 zsc-twin-stripes" />

              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12">
                    <Image src="/zsc.png" alt="Zamalek SC" fill className="object-contain" />
                  </div>
                  <div>
                    <div className="text-[11px] font-black text-primary uppercase tracking-wider">
                      المواجهة القادمة
                    </div>
                    <div className="text-sm font-black text-white">{nextMatch.competition}</div>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-primary/15 border border-primary/30 text-primary text-[11px] font-black">
                  {nextMatch.matchType === "Home" ? "على أرضنا" : "خارج الأرض"}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4 py-5 border-y border-white/10">
                <div className="flex flex-col items-center gap-2 flex-1 text-center">
                  <div className="relative w-16 h-16 rounded-2xl bg-white p-2">
                    <Image src="/teams/zamalek.png" alt="الزمالك" fill className="object-contain p-1.5" />
                  </div>
                  <span className="text-sm font-black">الزمالك</span>
                </div>

                <div className="text-center px-3">
                  <div className="text-2xl font-black font-display text-white/40">VS</div>
                  <div className="text-xs font-bold text-primary mt-1">{nextMatch.time}</div>
                </div>

                <div className="flex flex-col items-center gap-2 flex-1 text-center">
                  <div className="relative w-16 h-16 rounded-2xl bg-white p-2">
                    <Image
                      src={`/teams/${nextMatch.opponentLogo}`}
                      alt={nextMatch.opponent}
                      fill
                      className="object-contain p-1.5"
                    />
                  </div>
                  <span className="text-sm font-black line-clamp-1">{nextMatch.opponent}</span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-white/75 font-medium">
                <span>📅 {nextMatch.date}</span>
                <span>🏟️ {nextMatch.stadium}</span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <Link
                  href="/Pages/LiveCenter"
                  className="py-3 rounded-xl bg-primary hover:bg-primary-hover text-primary-foreground text-xs font-black text-center transition-colors"
                >
                  المركز المباشر
                </Link>
                <Link
                  href="/Pages/Players/Football"
                  className="py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-black text-center flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Users size={14} />
                  <span>قائمة الفريق</span>
                </Link>
              </div>
            </div>

            {/* Stadium Spotlight Mini Pill */}
            <Link
              href="/Pages/Stadium"
              className="group flex items-center justify-between gap-4 p-4 rounded-2xl bg-zinc-950/75 hover:bg-zinc-900 border border-white/15 backdrop-blur-xl transition-all"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-white/15">
                  <Image
                    src="/stadium/cairo-stadium-2019.jpg"
                    alt="استاد القاهرة الدولي"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-black text-primary flex items-center gap-1">
                    <Trophy size={12} />
                    معقل الانتصارات
                  </div>
                  <div className="text-sm font-black text-white truncate">
                    دليل استاد القاهرة الدولي (75,000 مقعد)
                  </div>
                </div>
              </div>
              <ChevronLeft size={18} className="text-white/60 group-hover:text-primary group-hover:-translate-x-1 transition-all shrink-0" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
