"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  zamalekTable,
  zamalekAfrica,
  zamalekTopGoalsLiveSeasson,
  zamalekAssistsLiveSeasson,
} from "@/utils/data";
import Image from "next/image";
import { Trophy, ArrowUpRight, Zap, Target, Star, Users } from "lucide-react";
import Link from "next/link";
import useSWR from "swr";
import axios from "axios";

const fetcher = (url) => axios.get(url, { timeout: 5000 }).then((res) => res.data);

export function normalizeStandingRows(rows = []) {
  return rows.map((row, idx) => {
    if (row.team && typeof row.team === "object" && row.all) {
      return row;
    }
    const teamName = row.team || "فريق";
    const isZamalek =
      teamName.toLowerCase().includes("zamalek") || teamName.includes("الزمالك");
    const logoPath = row.Logo
      ? `/teams/${row.Logo}`
      : isZamalek
      ? "/teams/zamalek.png"
      : "/zsc.png";

    return {
      rank: row.rank || idx + 1,
      team: {
        id: isZamalek ? 1040 : 7000 + idx,
        name: teamName,
        logo: logoPath,
      },
      all: {
        played: row.played ?? 0,
        win: row.won ?? 0,
        draw: row.drawn ?? 0,
        lose: row.lost ?? 0,
      },
      goalsDiff: row.goal_difference ?? 0,
      points: row.points ?? 0,
    };
  });
}

const Table = () => {
  const apiUrl = process.env.NEXT_PUBLIC_BACK_URL
    ? `${process.env.NEXT_PUBLIC_BACK_URL}/api/standings`
    : null;
  const { data: standings, isLoading } = useSWR(apiUrl, fetcher, {
    shouldRetryOnError: false,
    revalidateOnFocus: false,
  });
  const [activeTab, setActiveTab] = useState("league");

  const tabs = [
    { id: "league", label: "الدوري المصري", icon: <Trophy size={14} /> },
    { id: "africa", label: "البطولة الإفريقية", icon: <Star size={14} /> },
    { id: "stats", label: "أرقام اللاعبين", icon: <Target size={14} /> },
  ];

  const topFiveLeague = useMemo(() => {
    const source =
      Array.isArray(standings) && standings.length > 0
        ? normalizeStandingRows(standings)
        : normalizeStandingRows(zamalekTable);
    return [...source].sort((a, b) => b.points - a.points).slice(0, 5);
  }, [standings]);

  const africaRows = useMemo(() => normalizeStandingRows(zamalekAfrica), []);

  return (
    <section
      className="py-24 relative overflow-hidden bg-background"
      aria-label="ترتيب الدوري وإحصائيات الفريق"
    >
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12" dir="rtl">
          <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full border border-primary/25 bg-primary/10 text-primary text-[11px] font-black uppercase tracking-widest mb-4">
            <Zap size={13} fill="currentColor" />
            <span>إحصائيات الموسم</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black font-heading tracking-tight mb-7 leading-none">
            الترتيب <span className="text-primary italic">&amp;</span> الأرقام
          </h2>

          {/* Tabs Navigation */}
          <div
            className="flex flex-wrap items-center justify-center gap-2 p-2 bg-card border border-border rounded-3xl shadow-lg"
            role="tablist"
            aria-label="قائمة الإحصائيات"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls={`panel-${tab.id}`}
                id={`tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 px-6 py-3 rounded-2xl text-xs font-black transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            id={`panel-${activeTab}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeTab}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="bg-card border border-border rounded-[2.5rem] overflow-hidden shadow-xl relative flex flex-col"
          >
            {isLoading && activeTab === "league" && topFiveLeague.length === 0 ? (
              <div className="p-8 space-y-4">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-14 rounded-2xl bg-muted animate-pulse" />
                ))}
              </div>
            ) : (
              <>
                {activeTab === "league" && <CompetitionTable data={topFiveLeague} />}
                {activeTab === "africa" && <CompetitionTable data={africaRows} />}
                {activeTab === "stats" && (
                  <PlayerStatsSection
                    goals={zamalekTopGoalsLiveSeasson}
                    assists={zamalekAssistsLiveSeasson}
                  />
                )}
              </>
            )}

            <Link
              href="/Pages/Table"
              className="flex items-center justify-center gap-3 p-6 bg-muted/50 hover:bg-primary hover:text-primary-foreground transition-all group border-t border-border mt-auto font-black text-xs"
            >
              <span>انتقل إلى المركز الإحصائي الكامل</span>
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

const CompetitionTable = ({ data }) => (
  <div className="overflow-x-auto">
    <table className="w-full text-right" dir="rtl" aria-label="جدول ترتيب المسابقة">
      <thead className="bg-muted/60 text-[11px] font-black text-muted-foreground">
        <tr>
          <th className="px-6 py-4">المركز</th>
          <th className="px-6 py-4">الفريق</th>
          <th className="px-4 py-4 text-center">لعب</th>
          <th className="px-4 py-4 text-center">فوز</th>
          <th className="px-4 py-4 text-center">تعادل</th>
          <th className="px-4 py-4 text-center">فارق</th>
          <th className="px-6 py-4 text-center">نقاط</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-border">
        {data.map((team, idx) => {
          const isZamalek =
            team.team.id === 1040 ||
            team.team.name?.toLowerCase().includes("zamalek") ||
            team.team.name?.includes("الزمالك");
          const rank = team.rank || idx + 1;
          return (
            <tr
              key={`${team.team.id}-${idx}`}
              className={`transition-colors hover:bg-primary/[0.04] ${
                isZamalek ? "bg-primary/[0.07]" : ""
              }`}
            >
              <td className="px-6 py-4">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center font-black font-display text-sm ${
                    rank === 1
                      ? "bg-amber-500 text-zinc-950"
                      : isZamalek
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {rank}
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-3.5">
                  <div className="relative w-10 h-10 rounded-xl bg-white border border-border p-1.5 shrink-0">
                    <Image
                      src={team.team.logo || "/zsc.png"}
                      alt={team.team.name}
                      fill
                      sizes="40px"
                      className="object-contain p-1"
                    />
                  </div>
                  <span
                    className={`text-base md:text-lg font-black font-heading ${
                      isZamalek ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {team.team.name}
                  </span>
                </div>
              </td>
              <td className="px-4 py-4 text-center font-bold text-muted-foreground">
                {team.all.played}
              </td>
              <td className="px-4 py-4 text-center font-bold text-muted-foreground">
                {team.all.win}
              </td>
              <td className="px-4 py-4 text-center font-bold text-muted-foreground">
                {team.all.draw}
              </td>
              <td className="px-4 py-4 text-center font-black text-foreground" dir="ltr">
                {team.goalsDiff > 0 ? `+${team.goalsDiff}` : team.goalsDiff}
              </td>
              <td className="px-6 py-4 text-center">
                <div
                  className={`inline-flex items-center justify-center w-12 h-10 rounded-xl font-black font-display text-lg ${
                    isZamalek
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "bg-muted border border-border text-foreground"
                  }`}
                >
                  {team.points}
                </div>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);

const PlayerStatsSection = ({ goals, assists }) => {
  const maxGoals = useMemo(
    () => Math.max(...goals.slice(0, 4).map((p) => p.goals || 1)),
    [goals]
  );
  const maxAssists = useMemo(
    () => Math.max(...assists.slice(0, 4).map((p) => p.assets || 1)),
    [assists]
  );

  return (
    <div
      className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-border"
      dir="rtl"
    >
      <div className="p-8 md:p-10 space-y-6">
        <div className="flex items-center gap-3 border-b border-border pb-4">
          <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <Target size={20} />
          </div>
          <h3 className="text-xl font-black font-heading">
            هدافو <span className="text-primary italic">الفريق</span>
          </h3>
        </div>
        <div className="space-y-5">
          {goals.slice(0, 4).map((player, idx) => (
            <PlayerStatRow
              key={idx}
              player={player}
              statKey="goals"
              unit="أهداف"
              index={idx}
              maxStat={maxGoals}
            />
          ))}
        </div>
      </div>

      <div className="p-8 md:p-10 space-y-6">
        <div className="flex items-center gap-3 border-b border-border pb-4">
          <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <Users size={20} />
          </div>
          <h3 className="text-xl font-black font-heading">
            صنّاع <span className="text-primary italic">اللعب</span>
          </h3>
        </div>
        <div className="space-y-5">
          {assists.slice(0, 4).map((player, idx) => (
            <PlayerStatRow
              key={idx}
              player={player}
              statKey="assets"
              unit="أسيست"
              index={idx}
              maxStat={maxAssists}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const PlayerStatRow = ({ player, statKey, unit, index, maxStat }) => {
  const percentage = Math.max(8, ((player[statKey] || 0) / maxStat) * 100);

  return (
    <div className="flex items-center gap-4 group">
      <div className="relative shrink-0">
        <div
          className={`absolute -top-1 -right-1 w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-black z-10 shadow ${
            index === 0
              ? "bg-amber-500 text-zinc-950"
              : "bg-primary text-primary-foreground"
          }`}
        >
          {index + 1}
        </div>
        <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-border bg-muted">
          <Image src={player.img || "/zsc.png"} alt={player.name} fill className="object-cover" />
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-base font-black font-heading truncate mb-1.5">{player.name}</h4>
        <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${percentage}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="bg-primary h-full rounded-full"
          />
        </div>
      </div>
      <div className="text-left shrink-0">
        <div className="text-xl font-black font-display text-primary leading-none mb-1">
          {player[statKey]}
        </div>
        <div className="text-[10px] font-black text-muted-foreground">{unit}</div>
      </div>
    </div>
  );
};

export default Table;
