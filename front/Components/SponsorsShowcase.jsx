'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Award, ArrowLeft, ShieldCheck, Sparkles } from 'lucide-react';
import { sponsorCategories } from '@/utils/data';
import { useTheme } from '@/app/hooks/useThemeHook';

function SponsorLogo({ sponsor, heightClass = 'h-12 md:h-14' }) {
  const { theme } = useTheme();
  const isDarkTheme = theme === 'away' || theme === 'third';

  const logoSrc = sponsor.logoLight
    ? isDarkTheme
      ? sponsor.logoDark || sponsor.logoLight
      : sponsor.logoLight
    : sponsor.logo;

  const extraClass = sponsor.invertOnLight
    ? 'sponsor-invert-on-light'
    : 'sponsor-logo-light-safe';

  // For dark-only badges like 7even or TravX on light theme, wrap in a subtle dark obsidian badge plate
  const needsDarkPlate = !isDarkTheme && sponsor.darkPlatePreferred;
  const needsLightPlate = isDarkTheme && sponsor.lightPlatePreferred;

  return (
    <div
      className={`relative w-full ${heightClass} flex items-center justify-center rounded-xl transition-transform duration-500 group-hover:scale-105 ${
        needsDarkPlate
          ? 'bg-zinc-900/95 px-4 py-2 shadow-inner'
          : needsLightPlate
          ? 'bg-white/95 px-4 py-2 shadow-inner'
          : ''
      }`}
    >
      <div className="relative w-full h-full">
        <Image
          src={logoSrc}
          alt={sponsor.name}
          fill
          sizes="(max-width: 768px) 160px, 220px"
          className={`object-contain ${extraClass}`}
        />
      </div>
      {sponsor.brandBadge && (
        <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-primary text-primary-foreground text-[9px] font-black tracking-widest whitespace-nowrap shadow">
          {sponsor.brandBadge}
        </span>
      )}
    </div>
  );
}

export default function SponsorsShowcase() {
  const mainCategory = sponsorCategories.find((c) => c.id === 'main');
  const kitCategory = sponsorCategories.find((c) => c.id === 'kit');
  const partnerCategories = sponsorCategories.filter(
    (c) => c.id === 'official' || c.id === 'commercial'
  );
  const allPartners = partnerCategories.flatMap((c) => c.items);

  return (
    <section
      className="py-24 bg-background relative overflow-hidden border-t border-border"
      dir="rtl"
      aria-label="رعاة وشركاء نادي الزمالك"
    >
      {/* Subtle Twin-Stripe Architectural Backdrop */}
      <div className="absolute inset-x-0 top-0 h-1.5 zsc-twin-stripes opacity-85" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-primary/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-black">
              <ShieldCheck size={14} />
              <span>منظومة الرعاية والشراكات 2025 / 2026</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black font-heading tracking-tight">
              شركاء <span className="text-primary italic">القلعة البيضاء</span>
            </h2>
            <p className="text-sm md:text-base font-semibold text-muted-foreground max-w-xl">
              نخبة من كبرى العلامات التجارية المحلية والعالمية التي تدعم مسيرة نادي الزمالك في كافة البطولات.
            </p>
          </div>

          <Link
            href="/Pages/Sponsors"
            className="inline-flex items-center gap-2.5 self-start md:self-auto px-6 py-3 rounded-2xl bg-card border border-border hover:border-primary text-foreground font-black text-xs transition-all hover:shadow-lg group"
          >
            <span>استعرض ملف الرعاة الكامل</span>
            <ArrowLeft size={16} className="text-primary group-hover:-translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Tier 1: Main Sponsor & Official Kit Supplier */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {[...(mainCategory?.items || []), ...(kitCategory?.items || [])].map((sponsor, idx) => (
            <motion.div
              key={sponsor.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="group relative bg-card border border-border hover:border-primary/50 rounded-3xl p-8 flex flex-col sm:flex-row items-center gap-6 transition-all duration-300 shadow-sm hover:shadow-xl"
            >
              <div className="w-44 shrink-0 p-4 rounded-2xl bg-background border border-border/80 flex items-center justify-center">
                <SponsorLogo sponsor={sponsor} heightClass="h-14" />
              </div>
              <div className="flex-1 text-center sm:text-right space-y-1.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-black text-primary">
                  <Sparkles size={12} />
                  {sponsor.role}
                </span>
                <h3 className="text-xl font-black font-heading text-foreground">
                  {sponsor.name}
                </h3>
                <p className="text-xs font-medium text-muted-foreground leading-relaxed">
                  {sponsor.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tier 2: Official & Commercial Partners Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {allPartners.map((sponsor, idx) => (
            <motion.div
              key={sponsor.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.04 }}
              className="group bg-card border border-border hover:border-primary/40 rounded-2xl p-5 flex flex-col items-center justify-between gap-4 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="w-full flex items-center justify-center py-2">
                <SponsorLogo sponsor={sponsor} heightClass="h-11" />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-black text-foreground">{sponsor.name}</div>
                <div className="text-[10px] font-semibold text-muted-foreground flex items-center justify-center gap-1">
                  <Award size={10} className="text-primary shrink-0" />
                  <span className="line-clamp-1">{sponsor.sector}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
