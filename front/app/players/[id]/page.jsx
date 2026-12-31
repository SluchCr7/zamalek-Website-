'use client';

import React from 'react';
import useSWR from 'swr';
import axios from 'axios';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, User, Activity, Calendar, Award } from 'lucide-react';
import { useParams } from 'next/navigation';
import { zamalekPlayersWithId } from '@/utils/data';

const fetcher = (url) => axios.get(url, { timeout: 5000 }).then((res) => res.data);

export default function PlayerDetailsPage() {
  const params = useParams();
  const id = params?.id;
  const apiUrl =
    id && process.env.NEXT_PUBLIC_BACK_URL
      ? `${process.env.NEXT_PUBLIC_BACK_URL}/api/players/${id}?season=2024`
      : null;

  const { data, isLoading } = useSWR(apiUrl, fetcher, {
    shouldRetryOnError: false,
    revalidateOnFocus: false,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const localPlayer = zamalekPlayersWithId.find((p) => String(p.id) === String(id));
  const player = data?.player || (localPlayer && {
    name: localPlayer.name,
    firstname: localPlayer.name,
    lastname: '',
    age: localPlayer.age || '--',
    birth: { date: localPlayer.birthDate || '--' },
    nationality: localPlayer.nationality || 'مصري',
    height: localPlayer.height || '--',
    weight: localPlayer.weight || '--',
    photo: localPlayer.img || '/zsc.png',
  });
  const stats = data?.statistics?.[0] || {
    games: {
      number: localPlayer?.number,
      position: localPlayer?.position,
      appearences: localPlayer?.matches || 0,
      minutes: 0,
    },
    goals: { total: localPlayer?.goals || 0, assists: localPlayer?.assists || 0 },
  };

  if (!player) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 text-center" dir="rtl">
        <h2 className="text-3xl font-black text-primary mb-4">لم يتم العثور على اللاعب</h2>
        <Link
          href="/players"
          className="text-primary-foreground bg-primary px-6 py-3 rounded-2xl font-black text-sm hover:bg-primary-hover transition"
        >
          العودة لقائمة الفريق
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-background text-foreground pb-20 pt-28" dir="rtl">
      <div className="px-4 max-w-7xl mx-auto">
        <Link
          href="/players"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition group bg-card px-4 py-2 rounded-full border border-border text-xs font-black"
        >
          <ArrowRight size={15} />
          <span>العودة لقائمة الفريق</span>
        </Link>
      </div>

      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-4 space-y-6"
          >
            <div className="bg-card rounded-3xl overflow-hidden border border-border relative">
              <div className="relative w-full aspect-[4/5] bg-muted">
                <Image
                  src={player.photo || '/zsc.png'}
                  alt={player.name}
                  fill
                  className="object-cover object-top"
                />
              </div>
              {stats.games?.number && (
                <div className="absolute top-5 left-5 px-4 py-1.5 rounded-2xl bg-black/75 text-white font-display font-black text-2xl">
                  #{stats.games.number}
                </div>
              )}
            </div>

            <div className="bg-card rounded-3xl p-6 border border-border">
              <h3 className="text-lg font-black mb-5 flex items-center gap-2 text-foreground border-b border-border pb-3">
                <User className="text-primary" size={18} /> البيانات الشخصية
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground font-bold">الاسم الكامل</span>
                  <span className="font-black">{player.firstname} {player.lastname}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground font-bold">العمر</span>
                  <span className="font-black">{player.age}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground font-bold">الجنسية</span>
                  <span className="font-black">{player.nationality}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground font-bold">الطول / الوزن</span>
                  <span className="font-black">{player.height} / {player.weight}</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-8 space-y-6"
          >
            <div className="bg-primary text-primary-foreground rounded-3xl p-8 relative overflow-hidden">
              <div className="relative z-10">
                <p className="font-black text-xs mb-2 uppercase tracking-widest opacity-85">
                  {stats.games?.position}
                </p>
                <h1 className="text-4xl sm:text-5xl font-black mb-3">{player.name}</h1>
                <p className="text-sm md:text-base opacity-85 max-w-xl font-medium">
                  إحصائيات وأرقام اللاعب مع نادي الزمالك في البطولات الرسمية.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'المشاركات', value: stats.games?.appearences || 0, icon: <Activity className="text-primary" size={18} /> },
                { label: 'الدقائق', value: stats.games?.minutes || 0, icon: <Calendar className="text-primary" size={18} /> },
                { label: 'الأهداف', value: stats.goals?.total || 0, icon: <Award className="text-primary" size={18} /> },
                { label: 'الصناعة', value: stats.goals?.assists || 0, icon: <User className="text-primary" size={18} /> },
              ].map((stat, idx) => (
                <div key={idx} className="bg-card rounded-3xl p-5 border border-border">
                  <div className="bg-muted w-10 h-10 rounded-xl flex items-center justify-center mb-3">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-black font-display">{stat.value}</div>
                  <div className="text-xs font-bold text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
