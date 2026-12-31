'use client';

import React, { useMemo, useState } from 'react';
import useSWR from 'swr';
import axios from 'axios';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Users } from 'lucide-react';
import { zamalekPlayersWithId } from '@/utils/data';

const fetcher = (url) => axios.get(url, { timeout: 5000 }).then((res) => res.data);

export default function PlayersPage() {
  const apiUrl = process.env.NEXT_PUBLIC_BACK_URL
    ? `${process.env.NEXT_PUBLIC_BACK_URL}/api/players?team=1040&season=2024`
    : null;
  const { data: apiPlayers, isLoading } = useSWR(apiUrl, fetcher, {
    shouldRetryOnError: false,
    revalidateOnFocus: false,
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPosition, setFilterPosition] = useState('الكل');

  const players = useMemo(() => {
    if (Array.isArray(apiPlayers) && apiPlayers.length > 0) {
      return apiPlayers.map((p) => ({ ...p, isLocal: false }));
    }
    return zamalekPlayersWithId.map((p) => ({
      id: p.id,
      name: p.name,
      position: p.mainPosition || p.position,
      nationality: p.nationality || 'مصري',
      age: p.age || '--',
      photo: p.img || '/zsc.png',
      goals: p.goals ?? 0,
      assists: p.assists ?? 0,
      number: p.number,
      isLocal: true,
    }));
  }, [apiPlayers]);

  const positions = useMemo(
    () => ['الكل', ...new Set(players.map((p) => p.position).filter(Boolean))],
    [players]
  );

  const filteredPlayers = useMemo(() => {
    return players.filter((player) => {
      const matchesSearch = player.name?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPosition = filterPosition === 'الكل' || player.position === filterPosition;
      return matchesSearch && matchesPosition;
    });
  }, [players, searchTerm, filterPosition]);

  return (
    <div className="min-h-screen w-full bg-background text-foreground overflow-hidden pb-20" dir="rtl">
      {/* Hero Section */}
      <div className="relative pt-32 w-full pb-16 px-4 flex flex-col items-center justify-center border-b border-border overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-1.5 zsc-twin-stripes" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/10 blur-[140px] rounded-full pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="z-10 text-center space-y-4 max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-black">
            <Users size={14} />
            <span>قائمة الفريق الأول لكرة القدم</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black font-heading tracking-tight">
            كتيبة <span className="text-primary italic">الفرسان البيضاء</span>
          </h1>
          <p className="text-muted-foreground text-base md:text-lg font-medium max-w-2xl mx-auto">
            تعرّف على نجوم الفريق الأول لكرة القدم بنادي الزمالك وإحصائياتهم خلال الموسم.
          </p>
        </motion.div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-10">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-card p-4 rounded-3xl border border-border shadow-lg">
          <div className="w-full md:w-1/3 relative">
            <Search size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="ابحث عن لاعب..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-background text-foreground border border-border rounded-2xl pr-10 pl-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-primary transition-all"
            />
          </div>
          <div className="w-full md:w-auto flex flex-wrap gap-2">
            {positions.map((pos) => (
              <button
                key={pos}
                type="button"
                onClick={() => setFilterPosition(pos)}
                className={`whitespace-nowrap px-5 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  filterPosition === pos
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'bg-background border border-border text-muted-foreground hover:text-foreground'
                }`}
              >
                {pos}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content Display */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {isLoading && players.length === 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse bg-card rounded-3xl h-96 border border-border" />
            ))}
          </div>
        ) : filteredPlayers.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground bg-card rounded-3xl border border-border">
            <h2 className="text-2xl font-black mb-2 text-foreground">لا توجد نتائج مطابقة</h2>
            <p className="text-sm font-medium">جرّب تعديل كلمات البحث أو تصفية المراكز.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredPlayers.map((player) => {
              const href = player.isLocal ? `/Pages/Player/${player.id}` : `/players/${player.id}`;
              return (
                <Link key={player.id} href={href} className="group block">
                  <div className="bg-card rounded-3xl overflow-hidden border border-border hover:border-primary transition-all duration-300 h-full flex flex-col justify-between shadow-sm hover:shadow-xl">
                    <div className="relative h-64 overflow-hidden bg-muted">
                      <Image
                        src={player.photo || '/zsc.png'}
                        alt={player.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 25vw"
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                      {player.number && (
                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/70 text-white font-display font-black text-xs">
                          #{player.number}
                        </span>
                      )}
                    </div>

                    <div className="p-6 relative bg-card">
                      <div className="inline-block bg-primary text-primary-foreground text-[11px] font-black px-3 py-1 rounded-full mb-3">
                        {player.position}
                      </div>
                      <h3 className="text-lg font-black mb-1 truncate text-foreground group-hover:text-primary transition-colors">
                        {player.name}
                      </h3>
                      <p className="text-xs font-bold text-muted-foreground mb-4">
                        {player.nationality} • {player.age !== '--' ? `${player.age} سنة` : 'الفريق الأول'}
                      </p>

                      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-border text-xs">
                        <div>
                          <p className="text-muted-foreground font-bold">الأهداف</p>
                          <p className="font-black text-base text-foreground">{player.goals ?? 0}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground font-bold">الصناعة</p>
                          <p className="font-black text-base text-foreground">{player.assists ?? 0}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
