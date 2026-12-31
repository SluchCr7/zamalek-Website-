'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useSWR from 'swr';
import axios from 'axios';
import { ChevronLeft, ChevronRight, Calendar, MapPin, Award } from 'lucide-react';
import Link from 'next/link';
import Match from './Match';
import { zamalekMatches } from '@/utils/data';

const fetcher = (url) => axios.get(url, { timeout: 5000 }).then((res) => res.data);

const AVAILABLE_TEAM_LOGOS = new Set([
  'al-ahly.png',
  'al-masry.png',
  'bank.png',
  'ceramica.png',
  'enppi.png',
  'future.png',
  'ghazl.png',
  'gouna.png',
  'harras.png',
  'ismaily.png',
  'ittiha.png',
  'kahraba.png',
  'mokawloon.png',
  'petrojet.png',
  'pharco.png',
  'pyramids.png',
  'smouha.png',
  'talaea.png',
  'wadi degla.png',
  'zamalek.png',
  'zed.png',
]);

function resolveTeamLogo(logoFile) {
  if (!logoFile) return '/zsc.png';
  if (logoFile.startsWith('http') || logoFile.startsWith('/')) return logoFile;
  if (AVAILABLE_TEAM_LOGOS.has(logoFile.toLowerCase())) return `/teams/${logoFile}`;
  return '/zsc.png';
}

export function normalizeFallbackMatches() {
  return zamalekMatches.map((m, idx) => {
    const isHome = m.matchType === 'Home';
    const isFinished = m.status === 'Finished';
    let homeGoals = null;
    let awayGoals = null;
    if (m.result && m.result.includes('-')) {
      const cleanScore = m.result.split('(')[0].trim();
      const [g1, g2] = cleanScore.split('-').map((n) => parseInt(n.trim(), 10));
      if (!Number.isNaN(g1) && !Number.isNaN(g2)) {
        homeGoals = isHome ? g1 : g2;
        awayGoals = isHome ? g2 : g1;
      }
    }

    const zamalekTeam = { id: 1040, name: 'الزمالك', logo: '/teams/zamalek.png' };
    const opponentTeam = {
      id: 9000 + idx,
      name: m.opponent,
      logo: resolveTeamLogo(m.opponentLogo),
    };

    return {
      fixture: {
        id: idx + 1,
        date: `${m.date}T${m.time || '19:00'}:00`,
        status: {
          short: isFinished ? 'FT' : 'NS',
          long: isFinished ? 'نهاية المباراة' : 'لم تبدأ بعد',
        },
        venue: { name: m.stadium, city: m.city },
      },
      league: { name: m.competition },
      teams: {
        home: isHome ? zamalekTeam : opponentTeam,
        away: isHome ? opponentTeam : zamalekTeam,
      },
      goals: { home: homeGoals, away: awayGoals },
    };
  });
}

export default function MatchesSlider() {
  const apiUrl = process.env.NEXT_PUBLIC_BACK_URL
    ? `${process.env.NEXT_PUBLIC_BACK_URL}/api/fixtures`
    : null;
  const { data: fixtures, isLoading } = useSWR(apiUrl, fetcher, {
    shouldRetryOnError: false,
    revalidateOnFocus: false,
  });
  const [current, setCurrent] = useState(0);

  const fallbackFixtures = useMemo(() => normalizeFallbackMatches(), []);

  const displayFixtures = useMemo(() => {
    const source = Array.isArray(fixtures) && fixtures.length > 0 ? fixtures : fallbackFixtures;
    return source.slice(0, 8);
  }, [fixtures, fallbackFixtures]);

  const total = displayFixtures.length;
  const safeIndex = current >= total ? 0 : current;
  const activeMatch = displayFixtures[safeIndex];

  const nextSlide = () => {
    if (!total) return;
    setCurrent((prev) => (prev + 1) % total);
  };

  const prevSlide = () => {
    if (!total) return;
    setCurrent((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  if (isLoading && !total) {
    return (
      <section className="py-16 bg-card/50 border-y border-border" dir="rtl">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="h-[340px] rounded-3xl bg-card border border-border animate-pulse" />
        </div>
      </section>
    );
  }

  const matchDate = activeMatch
    ? new Date(activeMatch.fixture.date).toLocaleDateString('ar-EG', {
        weekday: 'long',
        day: 'numeric',
        month: 'short',
      })
    : '';
  const matchTime = activeMatch
    ? new Date(activeMatch.fixture.date).toLocaleTimeString('ar-EG', {
        hour: '2-digit',
        minute: '2-digit',
      })
    : '';

  return (
    <section
      className="py-16 bg-card/50 text-foreground border-y border-border overflow-hidden relative"
      dir="rtl"
      aria-label="مباريات نادي الزمالك"
    >
      <div className="container mx-auto px-4 max-w-4xl relative">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-border pb-5">
          <div>
            <h2 className="text-2xl md:text-3xl font-black font-heading tracking-tight flex items-center gap-2.5">
              <span className="w-2 h-6 bg-primary rounded-full inline-block" />
              مباريات <span className="text-primary italic">الزمالك</span>
            </h2>
            <p className="text-xs font-medium text-muted-foreground mt-1">
              تابع مواعيد ونتائج مواجهات الفارس الأبيض في جميع المسابقات
            </p>
          </div>

          <div className="flex items-center gap-4 self-end sm:self-auto">
            <span className="text-xs font-mono text-muted-foreground">
              <strong className="text-foreground text-sm">{safeIndex + 1}</strong> / {total}
            </span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={prevSlide}
                className="w-9 h-9 flex items-center justify-center rounded-xl border border-border bg-card hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
                aria-label="المباراة السابقة"
              >
                <ChevronRight size={18} />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                className="w-9 h-9 flex items-center justify-center rounded-xl border border-border bg-card hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
                aria-label="المباراة التالية"
              >
                <ChevronLeft size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="relative min-h-[340px] flex flex-col justify-between gap-6 bg-card border border-border rounded-3xl p-6 md:p-8 shadow-xl">
          <AnimatePresence mode="wait">
            {activeMatch && (
              <motion.div
                key={safeIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="flex flex-col gap-6 w-full"
              >
                <div className="flex justify-center py-2">
                  <div className="w-full max-w-[520px]">
                    <Match match={activeMatch} />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-border text-xs text-muted-foreground font-bold">
                  <div className="flex items-center gap-2 bg-background p-3 rounded-xl border border-border">
                    <Calendar size={15} className="text-primary shrink-0" />
                    <span className="truncate">{matchDate} - {matchTime}</span>
                  </div>

                  <div className="flex items-center gap-2 bg-background p-3 rounded-xl border border-border">
                    <MapPin size={15} className="text-primary shrink-0" />
                    <span className="truncate">{activeMatch?.fixture?.venue?.name || 'استاد القاهرة الدولي'}</span>
                  </div>

                  <div className="flex items-center gap-2 bg-background p-3 rounded-xl border border-border">
                    <Award size={15} className="text-primary shrink-0" />
                    <span className="truncate">{activeMatch?.league?.name || 'بطولة رسمية'}</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/Pages/Fixtures"
            className="inline-flex items-center justify-center gap-2 text-xs font-black text-foreground hover:text-primary-foreground bg-card hover:bg-primary border border-border hover:border-primary rounded-full px-7 py-3 transition-all duration-200 shadow-sm"
          >
            <span>عرض جدول المباريات بالكامل</span>
            <ChevronLeft size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
