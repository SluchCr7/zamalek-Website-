'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ChevronLeft, Star } from 'lucide-react';
import useSWR from 'swr';
import axios from 'axios';
import { zamalekPlayersWithId } from '@/utils/data';

const fetcher = (url) => axios.get(url, { timeout: 5000 }).then((res) => res.data);

const FirstTeam = () => {
  const apiUrl = process.env.NEXT_PUBLIC_BACK_URL
    ? `${process.env.NEXT_PUBLIC_BACK_URL}/api/players`
    : null;
  const { data: players, isLoading } = useSWR(apiUrl, fetcher, {
    shouldRetryOnError: false,
    revalidateOnFocus: false,
  });

  const [featuredPlayers, setFeaturedPlayers] = useState(() =>
    zamalekPlayersWithId.slice(0, 3).map((p) => ({
      ...p,
      photo: p.img || '/zsc.png',
      isLocal: true,
    }))
  );

  useEffect(() => {
    if (Array.isArray(players) && players.length >= 3) {
      setFeaturedPlayers(
        players.slice(0, 3).map((p) => ({
          ...p,
          isLocal: false,
        }))
      );
    }
  }, [players]);

  return (
    <section
      className="relative py-24 bg-background overflow-hidden border-b border-border"
      aria-label="نجوم الفريق الأول"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[14rem] md:text-[18rem] font-black text-primary/5 select-none pointer-events-none uppercase font-display">
        ROYALS
      </div>

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        <div className="flex flex-col items-center text-center mb-14" dir="rtl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-black text-xs mb-4">
            <Star size={14} fill="currentColor" />
            <span>نجوم القلعة البيضاء</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black font-heading tracking-tight">
            الفريق <span className="text-primary italic">الأول</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {isLoading && featuredPlayers.length === 0 ? (
            [0, 1, 2].map((i) => (
              <div key={i} className="h-[460px] rounded-3xl bg-card border border-border animate-pulse" />
            ))
          ) : (
            featuredPlayers.map((player, index) => {
              const href = player.isLocal
                ? `/Pages/Player/${player.id}`
                : `/players/${player._id || player.id}`;
              return (
                <motion.div
                  key={player.id || player._id || player.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  viewport={{ once: true }}
                  className="group relative h-[460px] rounded-3xl overflow-hidden bg-zinc-950 border border-border hover:border-primary transition-all shadow-lg"
                >
                  <Link href={href} className="block w-full h-full focus-visible:outline-none">
                    <div className="absolute right-4 top-2 text-[9rem] font-black text-white/10 group-hover:text-primary/25 transition-colors duration-500 italic select-none font-display leading-none z-10">
                      {player.number ?? '00'}
                    </div>

                    <div className="absolute inset-0">
                      <Image
                        src={player.photo || player.img || '/zsc.png'}
                        alt={player.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/35 to-transparent" />
                    </div>

                    <div
                      className="absolute inset-x-0 bottom-0 p-7 flex flex-col items-start z-10 text-white"
                      dir="rtl"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-7 h-[2px] bg-primary" />
                        <span className="text-primary font-black text-xs uppercase">
                          {player.position}
                        </span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-black mb-4 leading-none">
                        {player.name}
                      </h3>

                      <div className="grid grid-cols-2 gap-3 w-full">
                        <div className="bg-black/55 backdrop-blur-md rounded-xl p-2.5 border border-white/15">
                          <div className="text-[10px] text-white/60 font-bold">الرقم</div>
                          <div className="text-base font-black font-display">
                            #{player.number ?? '--'}
                          </div>
                        </div>
                        <div className="bg-black/55 backdrop-blur-md rounded-xl p-2.5 border border-white/15">
                          <div className="text-[10px] text-white/60 font-bold">الجنسية</div>
                          <div className="text-sm font-black truncate">
                            {player.nationality || 'مصري'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })
          )}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/Pages/Players/Football"
            className="inline-flex items-center gap-3 bg-primary hover:bg-primary-hover text-primary-foreground font-black px-9 py-4 rounded-full shadow-xl transition-all hover:scale-105 group text-sm"
          >
            <span>عرض قائمة الفريق بالكامل</span>
            <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FirstTeam;
