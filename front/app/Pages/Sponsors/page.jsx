'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Award,
  Layers,
  Shirt,
  Building2,
  Mail,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { sponsorCategories } from '@/utils/data';
import { useTheme } from '@/app/hooks/useThemeHook';

function PartnerLogoDisplay({ sponsor }) {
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

  const needsDarkPlate = !isDarkTheme && sponsor.darkPlatePreferred;
  const needsLightPlate = isDarkTheme && sponsor.lightPlatePreferred;

  return (
    <div
      className={`relative w-full h-24 rounded-2xl flex items-center justify-center p-4 transition-transform duration-500 group-hover:scale-105 ${
        needsDarkPlate
          ? 'bg-zinc-900 border border-zinc-800'
          : needsLightPlate
          ? 'bg-white border border-zinc-200'
          : 'bg-background/80 border border-border/80'
      }`}
    >
      <div className="relative w-full h-full">
        <Image
          src={logoSrc}
          alt={sponsor.name}
          fill
          sizes="(max-width: 768px) 220px, 280px"
          className={`object-contain ${extraClass}`}
        />
      </div>
      {sponsor.brandBadge && (
        <span className="absolute -bottom-3 px-3 py-0.5 rounded-full bg-primary text-primary-foreground text-[10px] font-black tracking-widest shadow-md">
          {sponsor.brandBadge}
        </span>
      )}
    </div>
  );
}

export default function SponsorsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filterTabs = [
    { id: 'all', label: 'جميع الشركاء' },
    ...sponsorCategories.map((c) => ({ id: c.id, label: c.title })),
  ];

  const visibleCategories =
    selectedCategory === 'all'
      ? sponsorCategories
      : sponsorCategories.filter((c) => c.id === selectedCategory);

  const totalSponsors = sponsorCategories.reduce((acc, c) => acc + c.items.length, 0);

  return (
    <div className="min-h-screen w-full bg-background text-foreground pb-24" dir="rtl">
      {/* Hero Banner */}
      <section className="relative pt-32 pb-20 border-b border-border overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-2 zsc-twin-stripes" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />

        <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
          <div className="max-w-3xl space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-black"
            >
              <ShieldCheck size={14} />
              <span>الشراكات التجارية الرسمية • {totalSponsors} علامات كبرى</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl lg:text-7xl font-black font-heading tracking-tight leading-[1.08]"
            >
              رعاة وشركاء <span className="text-primary italic">نادي الزمالك</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-base md:text-xl font-semibold text-muted-foreground leading-relaxed"
            >
              منظومة تجارية متكاملة تجمع بين أعرق نادٍ جماهيري في إفريقيا والشرق الأوسط وكبرى الشركات الرائدة في التطوير العقاري، الملابس الرياضية، الصناعات الغذائية، التكنولوجيا، والسياحة.
            </motion.p>
          </div>

          {/* Filter Pills */}
          <div className="mt-10 flex flex-wrap gap-2">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-5 py-2.5 rounded-2xl text-xs font-black transition-all cursor-pointer ${
                  selectedCategory === tab.id
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                    : 'bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/40'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Categorized Sponsors Sections */}
      <section className="container mx-auto px-4 md:px-8 max-w-7xl py-16 space-y-16">
        {visibleCategories.map((category) => (
          <div key={category.id} className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-5">
              <div className="space-y-1.5">
                <span className="text-[11px] font-black uppercase tracking-widest text-primary">
                  {category.titleEn}
                </span>
                <h2 className="text-2xl md:text-3xl font-black font-heading text-foreground">
                  {category.title}
                </h2>
                <p className="text-sm font-medium text-muted-foreground">
                  {category.subtitle}
                </p>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-card border border-border text-xs font-black text-foreground">
                <Layers size={14} className="text-primary" />
                <span>{category.items.length} شركاء</span>
              </div>
            </div>

            <div
              className={`grid gap-6 ${
                category.items.length === 1
                  ? 'grid-cols-1 lg:grid-cols-2'
                  : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {category.items.map((sponsor, idx) => (
                <motion.article
                  key={sponsor.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="group bg-card border border-border hover:border-primary/50 rounded-3xl p-7 flex flex-col justify-between gap-6 transition-all duration-300 hover:shadow-xl"
                >
                  <div className="space-y-5">
                    <PartnerLogoDisplay sponsor={sponsor} />

                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-black text-primary">
                          <Sparkles size={12} />
                          {sponsor.role}
                        </span>
                        <span className="text-[11px] font-bold text-muted-foreground">
                          {sponsor.nameEn}
                        </span>
                      </div>

                      <h3 className="text-2xl font-black font-heading text-foreground">
                        {sponsor.name}
                      </h3>

                      <p className="text-sm font-medium text-muted-foreground leading-relaxed">
                        {sponsor.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border grid grid-cols-2 gap-3 text-xs">
                    <div className="bg-background/70 rounded-xl p-3 border border-border/60">
                      <div className="text-[10px] font-bold text-muted-foreground flex items-center gap-1 mb-0.5">
                        <Building2 size={11} className="text-primary" />
                        القطاع
                      </div>
                      <div className="font-black text-foreground truncate">{sponsor.sector}</div>
                    </div>
                    <div className="bg-background/70 rounded-xl p-3 border border-border/60">
                      <div className="text-[10px] font-bold text-muted-foreground flex items-center gap-1 mb-0.5">
                        <Shirt size={11} className="text-primary" />
                        الظهور
                      </div>
                      <div className="font-black text-foreground truncate">{sponsor.placement}</div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Commercial Partnership CTA */}
      <section className="container mx-auto px-4 md:px-8 max-w-7xl pt-6">
        <div className="bg-card border border-border rounded-[2.5rem] p-8 md:p-14 flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="absolute inset-y-0 right-0 w-2 zsc-twin-stripes" />
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-black text-primary">
              <CheckCircle2 size={15} />
              <span>فرص الرعاية والاستثمار الرياضي</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black font-heading">
              انضم إلى قائمة شركاء النجاح مع القلعة البيضاء
            </h2>
            <p className="text-sm md:text-base font-semibold text-muted-foreground leading-relaxed">
              تواصل مع إدارة التسويق والاستثمار التجاري بنادي الزمالك لاستكشاف باقات الرعاية على قمصان الفرق الرياضية، شاشات الاستاد، والمنصات الرقمية.
            </p>
          </div>
          <Link
            href="/Pages/CallUs"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-primary hover:bg-primary-hover text-primary-foreground font-black text-sm shadow-xl shadow-primary/20 transition-all hover:scale-105 shrink-0"
          >
            <Mail size={18} />
            <span>تواصل مع الإدارة التجارية</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
