"use client";

import { motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';

export default function Match({ match }) {
  const [timeLeft, setTimeLeft] = useState('');

  const matchDate = useMemo(
    () => new Date(match?.fixture?.date || Date.now()),
    [match?.fixture?.date]
  );
  const shortStatus = match?.fixture?.status?.short || 'NS';
  const isFinished = ['FT', 'AET', 'PEN'].includes(shortStatus);
  const isLive = ['1H', '2H', 'HT', 'ET', 'P'].includes(shortStatus);
  const isUpcoming = !isFinished && !isLive;

  const isHome = useMemo(() => {
    return (
      match?.teams?.home?.id === 1040 ||
      match?.teams?.home?.name?.toLowerCase().includes('zamalek') ||
      match?.teams?.home?.name?.includes('الزمالك')
    );
  }, [match?.teams?.home]);

  useEffect(() => {
    if (!isUpcoming) return;

    const updateCountdown = () => {
      const now = new Date();
      const diff = matchDate.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft('قريباً');
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);

      setTimeLeft(`${days > 0 ? days + ' يوم و ' : ''}${hours}س : ${minutes}د`);
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 60000);
    return () => clearInterval(timer);
  }, [isUpcoming, matchDate]);

  const statusBadge = useMemo(() => {
    if (isLive) {
      return { text: 'مباشر الآن', bg: 'bg-red-500/15 text-red-500 border-red-500/30' };
    }
    if (isFinished) {
      return { text: 'انتهت المباراة', bg: 'bg-muted text-muted-foreground border-border' };
    }
    return { text: 'مباراة قادمة', bg: 'bg-primary/10 text-primary border-primary/25' };
  }, [isLive, isFinished]);

  return (
    <div className="w-full flex flex-col items-center justify-center text-foreground" dir="rtl">
      <div className={`mb-5 rounded-full border px-4 py-1 text-[11px] font-black tracking-wide ${statusBadge.bg}`}>
        {statusBadge.text}
      </div>

      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-5 md:gap-8 w-full max-w-[520px]">
        <TeamDisplay team={match.teams.home} isZamalek={isHome} />

        <div className="flex flex-col items-center justify-center min-w-[90px] text-center">
          {isUpcoming ? (
            <span className="text-2xl font-black font-display text-muted-foreground tracking-widest">
              VS
            </span>
          ) : (
            <div className="flex items-center gap-2 text-3xl font-black font-display tracking-tight" dir="ltr">
              <span className={isHome ? "text-primary" : "text-foreground"}>
                {match.goals?.home ?? 0}
              </span>
              <span className="text-muted-foreground">-</span>
              <span className={!isHome ? "text-primary" : "text-foreground"}>
                {match.goals?.away ?? 0}
              </span>
            </div>
          )}

          <span className="text-[11px] text-muted-foreground mt-2 font-bold">
            {shortStatus === 'HT' ? 'استراحة' : match.fixture.status.long}
          </span>
        </div>

        <TeamDisplay team={match.teams.away} isZamalek={!isHome} />
      </div>

      {isUpcoming && timeLeft && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-5 text-xs text-muted-foreground font-bold bg-background border border-border rounded-full px-4 py-1.5 flex items-center gap-2"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          <span>
            تنطلق خلال: <strong className="text-foreground">{timeLeft}</strong>
          </span>
        </motion.div>
      )}
    </div>
  );
}

const TeamDisplay = ({ team, isZamalek }) => (
  <div className="flex flex-col items-center gap-3 text-center flex-1">
    <div
      className={`relative h-16 w-16 md:h-20 md:w-20 overflow-hidden rounded-2xl bg-white border transition-all duration-300 p-2.5 flex items-center justify-center shadow-sm ${
        isZamalek ? 'border-primary ring-2 ring-primary/15' : 'border-border'
      }`}
    >
      <div className="relative w-full h-full">
        <Image
          src={team?.logo || '/zsc.png'}
          alt={team?.name || 'فريق'}
          fill
          sizes="(max-w-768px) 64px, 80px"
          className="object-contain"
        />
      </div>
    </div>
    <span
      className={`text-xs md:text-sm font-bold leading-tight max-w-[130px] line-clamp-2 ${
        isZamalek ? 'text-primary font-black' : 'text-foreground'
      }`}
    >
      {team?.name}
    </span>
  </div>
);
