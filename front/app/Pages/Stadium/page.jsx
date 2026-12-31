'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Users,
  Calendar,
  Compass,
  Trophy,
  Building2,
  Ruler,
  Train,
  ExternalLink,
  Maximize2,
  X,
  Clock,
  Sparkles,
  ChevronLeft,
  Shield,
  Ticket,
} from 'lucide-react';
import CountUp from 'react-countup';
import { cairoStadiumData } from '@/utils/data';

export default function CairoStadiumPage() {
  const [activeEraIndex, setActiveEraIndex] = useState(0);
  const [selectedMatchId, setSelectedMatchId] = useState(
    cairoStadiumData.memorableZamalekMatches[0].id
  );
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  const activeEra = cairoStadiumData.renovations[activeEraIndex];
  const selectedMatch =
    cairoStadiumData.memorableZamalekMatches.find((m) => m.id === selectedMatchId) ||
    cairoStadiumData.memorableZamalekMatches[0];

  const { lat, lng } = cairoStadiumData.coordinates;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${
    lng - 0.014
  }%2C${lat - 0.009}%2C${lng + 0.014}%2C${lat + 0.009}&layer=mapnik&marker=${lat}%2C${lng}`;
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  return (
    <div className="min-h-screen w-full bg-background text-foreground pb-24" dir="rtl">
      {/* 1. Cinematic Stadium Hero */}
      <section className="relative min-h-[88vh] flex items-end overflow-hidden bg-zinc-950 text-white">
        <Image
          src="/stadium/cairo-stadium-panorama.jpg"
          alt="بانوراما استاد القاهرة الدولي"
          fill
          priority
          sizes="100vw"
          className="object-cover scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/65 to-zinc-950/30" />
        <div className="absolute inset-0 bg-gradient-to-l from-zinc-950/85 via-transparent to-transparent" />
        <div className="absolute inset-x-0 top-0 h-2 zsc-twin-stripes z-20" />

        <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10 pt-36 pb-16">
          <div className="max-w-4xl space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-black"
            >
              <MapPin size={14} className="text-primary" />
              <span>مدينة نصر • القاهرة • المقر الرئيسي لمباريات القمة وإفريقيا</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="text-4xl sm:text-6xl lg:text-8xl font-black font-heading tracking-tight leading-[1.03]"
            >
              استاد <span className="text-primary italic">القاهرة</span> الدولي
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
              className="text-base md:text-xl font-semibold text-white/80 max-w-2xl leading-relaxed"
            >
              أيقونة العمارة الرياضية في الشرق الأوسط وإفريقيا منذ عام 1960؛ المسرح الذي احتضن أعظم تتويجات نادي الزمالك القارية والمحلية أمام عشرات الآلاف من جماهير القلعة البيضاء.
            </motion.p>

            {/* Quick CTA Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href="#stadium-map"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-primary hover:bg-primary-hover text-primary-foreground font-black text-sm shadow-xl transition-all hover:scale-105"
              >
                <Compass size={18} />
                <span>الموقع والخريطة التفاعلية</span>
              </a>
              <Link
                href="/Pages/Fixtures"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-black text-sm transition-all"
              >
                <Ticket size={18} />
                <span>المباريات القادمة على الاستاد</span>
              </Link>
            </motion.div>
          </div>

          {/* Stadium KPI Strip */}
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-black/55 backdrop-blur-xl border border-white/15 rounded-2xl p-5">
              <div className="text-[11px] font-bold text-white/60 mb-1 flex items-center gap-1.5">
                <Users size={13} className="text-primary" />
                السعة الحالية (مقاعد مرقمة)
              </div>
              <div className="text-3xl md:text-4xl font-black font-display text-white">
                <CountUp end={75000} duration={2} separator="," />
              </div>
            </div>

            <div className="bg-black/55 backdrop-blur-xl border border-white/15 rounded-2xl p-5">
              <div className="text-[11px] font-bold text-white/60 mb-1 flex items-center gap-1.5">
                <Calendar size={13} className="text-primary" />
                تاريخ الافتتاح الرسمي
              </div>
              <div className="text-2xl md:text-3xl font-black font-heading text-white">
                23 يوليو 1960
              </div>
            </div>

            <div className="bg-black/55 backdrop-blur-xl border border-white/15 rounded-2xl p-5">
              <div className="text-[11px] font-bold text-white/60 mb-1 flex items-center gap-1.5">
                <Building2 size={13} className="text-primary" />
                المصمم المعماري
              </div>
              <div className="text-xl md:text-2xl font-black font-heading text-white">
                فيرنر مارش (ألمانيا)
              </div>
            </div>

            <div className="bg-black/55 backdrop-blur-xl border border-white/15 rounded-2xl p-5">
              <div className="text-[11px] font-bold text-white/60 mb-1 flex items-center gap-1.5">
                <Ruler size={13} className="text-primary" />
                أبعاد الملعب الأوليمبي
              </div>
              <div className="text-2xl md:text-3xl font-black font-display text-white">
                105 × 68 م
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Architectural Blueprint & Facilities */}
      <section className="container mx-auto px-4 md:px-8 max-w-7xl py-24">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-2 text-xs font-black text-primary uppercase tracking-widest">
              <Building2 size={14} />
              الهندسة المعمارية والمرافق
            </span>
            <h2 className="text-3xl md:text-5xl font-black font-heading leading-tight">
              صرح أولمبي صممه مهندس <span className="text-primary italic">برلين 1936</span>
            </h2>
            <p className="text-sm md:text-base font-medium text-muted-foreground leading-relaxed">
              تولى المعماري الألماني الشهير <strong className="text-foreground">فيرنر مارش</strong> تصميم الاستاد بالتعاون مع الاستشاري الهندسي المصري <strong className="text-foreground">ACE محرم باخوم</strong>. افتُتح رسمياً عام 1960 باسم «استاد ناصر» ليكون أول منشأة أولمبية متكاملة بهذا الحجم في الشرق الأوسط وإفريقيا، وقبل التحول إلى المقاعد المرقمة عام 2005 استوعبت مدرجاته الخرسانية أكثر من 100 ألف متفرج في ليالي القمة والنهائيات.
            </p>

            {/* Interactive SVG Architectural Pitch Blueprint */}
            <div className="bg-card border border-border rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between text-xs font-black">
                <span className="text-primary">المخطط الهندسي للملعب والمضمار</span>
                <span className="text-muted-foreground font-mono">105m × 68m</span>
              </div>
              <svg
                viewBox="0 0 360 220"
                className="w-full h-auto"
                role="img"
                aria-label="مخطط أرضية استاد القاهرة الدولي"
              >
                {/* Stadium Bowl Outer Ring */}
                <rect
                  x="8"
                  y="8"
                  width="344"
                  height="204"
                  rx="86"
                  fill="none"
                  stroke="var(--border)"
                  strokeWidth="2"
                />
                {/* Blue Olympic Running Track */}
                <rect
                  x="22"
                  y="22"
                  width="316"
                  height="176"
                  rx="72"
                  fill="rgba(29, 78, 216, 0.14)"
                  stroke="rgba(56, 189, 248, 0.45)"
                  strokeWidth="2"
                />
                {/* Grass Pitch */}
                <rect
                  x="62"
                  y="44"
                  width="236"
                  height="132"
                  rx="4"
                  fill="rgba(16, 185, 129, 0.16)"
                  stroke="var(--primary)"
                  strokeWidth="2"
                />
                {/* Center Line & Circle */}
                <line
                  x1="180"
                  y1="44"
                  x2="180"
                  y2="176"
                  stroke="var(--primary)"
                  strokeWidth="1.5"
                />
                <circle
                  cx="180"
                  cy="110"
                  r="24"
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="1.5"
                />
                <circle cx="180" cy="110" r="3" fill="var(--primary)" />
                {/* Penalty Boxes */}
                <rect
                  x="62"
                  y="74"
                  width="38"
                  height="72"
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="1.5"
                />
                <rect
                  x="260"
                  y="74"
                  width="38"
                  height="72"
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="1.5"
                />
              </svg>
              <div className="flex flex-wrap justify-between gap-2 text-[11px] font-bold text-muted-foreground">
                <span>• المقصورة الرئيسية (غربية)</span>
                <span>• الثالثة يمين & شمال</span>
                <span>• مضمار أولمبي 8 حارات</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {cairoStadiumData.facilities.map((facility, idx) => (
              <motion.div
                key={facility.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="bg-card border border-border hover:border-primary/40 rounded-3xl p-7 space-y-3 transition-all hover:shadow-xl"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-black text-sm">
                  0{idx + 1}
                </div>
                <div className="text-xs font-black text-primary">{facility.value}</div>
                <h3 className="text-xl font-black font-heading text-foreground">
                  {facility.title}
                </h3>
                <p className="text-sm font-medium text-muted-foreground leading-relaxed">
                  {facility.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Stadium History & Renovations Interactive Timeline */}
      <section className="py-20 bg-card/60 border-y border-border">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 text-xs font-black text-primary">
                <Clock size={14} />
                مسيرة أكثر من 65 عاماً
              </span>
              <h2 className="text-3xl md:text-5xl font-black font-heading">
                تاريخ <span className="text-primary italic">التطوير</span> والعمارة
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {cairoStadiumData.renovations.map((era, idx) => (
                <button
                  key={era.year}
                  onClick={() => setActiveEraIndex(idx)}
                  className={`px-5 py-2.5 rounded-2xl text-xs font-black transition-all cursor-pointer ${
                    activeEraIndex === idx
                      ? 'bg-primary text-primary-foreground shadow-lg'
                      : 'bg-background border border-border text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {era.year}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeEra.year}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
              className="grid lg:grid-cols-12 gap-8 items-center bg-background border border-border rounded-[2.5rem] p-6 md:p-10 shadow-xl"
            >
              <div className="lg:col-span-6 relative aspect-[16/10] rounded-3xl overflow-hidden border border-border">
                <Image
                  src={activeEra.image}
                  alt={activeEra.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute top-4 right-4 px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-black shadow">
                  {activeEra.year}
                </div>
              </div>

              <div className="lg:col-span-6 space-y-5">
                <div className="text-xs font-black text-primary uppercase tracking-widest">
                  حقبة تاريخية موثقة
                </div>
                <h3 className="text-2xl md:text-4xl font-black font-heading text-foreground">
                  {activeEra.title}
                </h3>
                <p className="text-base font-medium text-muted-foreground leading-loose">
                  {activeEra.desc}
                </p>
                <div className="pt-4 border-t border-border flex flex-wrap gap-4 text-xs font-bold text-muted-foreground">
                  <span>الاسم الأصلي: {cairoStadiumData.formerNameAr}</span>
                  <span>•</span>
                  <span>فترة الإنشاء الأولى: {cairoStadiumData.constructionYears}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 4. Memorable Zamalek Matches at Cairo International Stadium */}
      <section className="container mx-auto px-4 md:px-8 max-w-7xl py-24 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 text-xs font-black text-primary">
              <Trophy size={14} />
              أمجاد الفارس الأبيض في استاد الرعب
            </span>
            <h2 className="text-3xl md:text-5xl font-black font-heading">
              ليالي <span className="text-primary italic">خالدة</span> للزمالك
            </h2>
          </div>
          <Link
            href="/Pages/Champions"
            className="inline-flex items-center gap-2 text-xs font-black text-primary hover:underline"
          >
            <span>استعرض سجل البطولات الكامل</span>
            <ChevronLeft size={16} />
          </Link>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Match Selector List */}
          <div className="lg:col-span-5 space-y-3">
            {cairoStadiumData.memorableZamalekMatches.map((match) => {
              const isSelected = match.id === selectedMatch.id;
              return (
                <button
                  key={match.id}
                  onClick={() => setSelectedMatchId(match.id)}
                  className={`w-full text-right p-5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'bg-primary text-primary-foreground border-primary shadow-xl'
                      : 'bg-card border-border hover:border-primary/40 text-foreground'
                  }`}
                >
                  <div className="space-y-1 min-w-0">
                    <div
                      className={`text-[11px] font-black ${
                        isSelected ? 'text-primary-foreground/80' : 'text-primary'
                      }`}
                    >
                      {match.date} • {match.competition}
                    </div>
                    <div className="text-base font-black font-heading truncate">
                      الزمالك × {match.opponent}
                    </div>
                  </div>
                  <div
                    className={`px-3 py-1.5 rounded-xl font-display font-black text-sm shrink-0 ${
                      isSelected
                        ? 'bg-black/20 text-primary-foreground'
                        : 'bg-muted text-foreground'
                    }`}
                  >
                    {match.score}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Match Spotlight Detail */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedMatch.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.25 }}
                className="bg-card border border-border rounded-[2.5rem] p-8 md:p-10 space-y-6 relative overflow-hidden shadow-xl"
              >
                <div className="absolute inset-x-0 top-0 h-1.5 zsc-twin-stripes" />

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-black">
                    <Sparkles size={13} />
                    {selectedMatch.competition}
                  </span>
                  <span className="text-xs font-bold text-muted-foreground">
                    {selectedMatch.date}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-6 py-4 border-y border-border">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 relative rounded-2xl bg-white p-2 border border-border">
                      <Image src="/zsc.png" alt="الزمالك" fill className="object-contain p-1.5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-muted-foreground">المواجهة التاريخية</div>
                      <h3 className="text-2xl md:text-3xl font-black font-heading">
                        الزمالك × {selectedMatch.opponent}
                      </h3>
                    </div>
                  </div>
                  <div className="text-3xl md:text-4xl font-black font-display text-primary" dir="ltr">
                    {selectedMatch.score}
                  </div>
                </div>

                <p className="text-base font-medium text-muted-foreground leading-relaxed">
                  {selectedMatch.summary}
                </p>

                <div className="grid sm:grid-cols-3 gap-4 pt-2">
                  <div className="bg-background rounded-2xl p-4 border border-border">
                    <div className="text-[11px] font-bold text-muted-foreground mb-1">صاحب الحسم</div>
                    <div className="text-sm font-black text-foreground">{selectedMatch.scorer}</div>
                  </div>
                  <div className="bg-background rounded-2xl p-4 border border-border">
                    <div className="text-[11px] font-bold text-muted-foreground mb-1">الحضور الجماهيري</div>
                    <div className="text-sm font-black text-foreground">{selectedMatch.attendance}</div>
                  </div>
                  <div className="bg-background rounded-2xl p-4 border border-border">
                    <div className="text-[11px] font-bold text-muted-foreground mb-1">المحصلة</div>
                    <div className="text-sm font-black text-primary">{selectedMatch.aggregate}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 5. Photography Gallery */}
      <section className="container mx-auto px-4 md:px-8 max-w-7xl pb-24 space-y-10">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-2 text-xs font-black text-primary">
            <Shield size={14} />
            صور حقيقية موثقة للاستاد
          </span>
          <h2 className="text-3xl md:text-5xl font-black font-heading">
            معرض <span className="text-primary italic">الاستاد</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cairoStadiumData.gallery.map((photo) => (
            <button
              key={photo.src}
              onClick={() => setLightboxPhoto(photo)}
              className="group relative aspect-[4/3] rounded-3xl overflow-hidden border border-border bg-card text-right cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute top-3 left-3 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 size={15} />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-primary text-primary-foreground text-[10px] font-black mb-1.5">
                  {photo.era}
                </span>
                <div className="text-sm font-black leading-snug">{photo.title}</div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 6. Interactive Location Map & Matchday Access */}
      <section id="stadium-map" className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="bg-card border border-border rounded-[2.5rem] overflow-hidden shadow-2xl grid lg:grid-cols-12">
          <div className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-black text-primary">
                <Compass size={14} />
                <span>الوصول إلى الاستاد</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black font-heading">
                الموقع والخريطة <span className="text-primary italic">التفاعلية</span>
              </h2>
              <p className="text-sm font-medium text-muted-foreground leading-relaxed">
                {cairoStadiumData.locationAr} — يقع الاستاد في قلب مدينة نصر بالقرب من محور صلاح سالم وطريق النصر، ويسهل الوصول إليه عبر الخط الثالث لمترو الأنفاق.
              </p>

              <div className="space-y-3 pt-4">
                {cairoStadiumData.transitGuide.map((item) => (
                  <div
                    key={item.label}
                    className="p-4 rounded-2xl bg-background border border-border flex items-start gap-3"
                  >
                    <Train size={18} className="text-primary shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] font-black text-primary">{item.label}</div>
                      <div className="text-sm font-bold text-foreground">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-primary hover:bg-primary-hover text-primary-foreground font-black text-xs transition-all shadow-lg"
              >
                <ExternalLink size={15} />
                <span>فتح الاتجاهات في خرائط جوجل</span>
              </a>
              <span className="text-xs font-mono text-muted-foreground" dir="ltr">
                {lat}° N, {lng}° E
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 min-h-[420px] relative border-t lg:border-t-0 lg:border-r border-border">
            <iframe
              title="خريطة استاد القاهرة الدولي التفاعلية"
              src={osmEmbedUrl}
              className="w-full h-full min-h-[420px] border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
            role="dialog"
            aria-modal="true"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-card border border-border rounded-3xl overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setLightboxPhoto(null)}
                aria-label="إغلاق الصورة"
                className="absolute top-4 left-4 z-10 w-11 h-11 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-primary transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
              <div className="relative aspect-[16/10] w-full bg-black">
                <Image
                  src={lightboxPhoto.src}
                  alt={lightboxPhoto.title}
                  fill
                  className="object-contain"
                />
              </div>
              <div className="p-6 text-right" dir="rtl">
                <div className="text-xs font-black text-primary mb-1">{lightboxPhoto.era}</div>
                <h3 className="text-xl font-black font-heading text-foreground">
                  {lightboxPhoto.title}
                </h3>
                <p className="text-sm font-medium text-muted-foreground mt-1">
                  {lightboxPhoto.caption}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
