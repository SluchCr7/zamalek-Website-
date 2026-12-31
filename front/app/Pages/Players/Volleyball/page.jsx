'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Users, Star, Shield, ArrowRight, Zap, Target, Bookmark, Download, MapPin, Calendar, Clock, ChevronRight, Activity, HandMetal } from 'lucide-react';
import { zamalekVolleyball2025 } from '@/utils/data';

const achievements = [
    { title: "الدوري المصري للكرة الطائرة", count: 28, years: ["1959", "1960", "1961", "1962", "1963", "1964", "1965", "1966", "1967", "1968", "1969", "1970", "1971", "1972", "1973", "1974", "1975", "1979", "1981", "1984", "1985", "1988", "1989", "1991", "1997", "1998", "2001", "2005", "2008", "2015", "2023"] },
    { title: "كأس مصر للكرة الطائرة", count: 7, years: ["1989", "1991", "1992", "2000", "2009", "2016", "2021", "2022", "2023"] },
    { title: "دوري أبطال أفريقيا للكرة الطائرة", count: 5, years: ["1984", "1987", "2008", "2009", "2012"] },
    { title: "البطولة العربية للأندية", count: 2, years: ["1992", "1993"] },
];

export default function VolleyballPage() {
    const [activeTab, setActiveTab] = useState('Roster');
    const teams = zamalekVolleyball2025.roster;
    const staff = zamalekVolleyball2025.coachingStaff;

    return (
        <div className="min-h-screen w-full bg-background text-foreground" dir="rtl">

            {/* Cinematic Hero */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0 scale-110">
                    <Image
                        src="/squads/vollyzsc.png"
                        alt="الكرة الطائرة نادي الزمالك"
                        fill
                        className="object-cover opacity-30 brightness-75 contrast-125"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                </div>

                <div className="relative z-10 text-center space-y-8 px-4 max-w-6xl">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-500 text-[10px] font-black uppercase tracking-[0.3em] mb-4"
                    >
                        <Star size={14} fill="currentColor" />
                        <span>The Dream Team - Royal Volleyball 25/26</span>
                    </motion.div>

                    <h1 className="text-6xl md:text-9xl font-black font-heading tracking-tighter leading-none italic uppercase">
                        فـريـق <span className="text-blue-500">الأحـلام</span>
                    </h1>

                    <div className="flex flex-wrap justify-center gap-12 pt-12">
                        <div className="text-center">
                            <div className="text-5xl font-black font-heading text-blue-500 italic">28</div>
                            <div className="text-[10px] font-black uppercase tracking-widest opacity-40">League Crowns</div>
                        </div>
                        <div className="w-px h-12 bg-border hidden md:block" />
                        <div className="text-center">
                            <div className="text-5xl font-black font-heading text-blue-500 italic">5</div>
                            <div className="text-[10px] font-black uppercase tracking-widest opacity-40">African Elite</div>
                        </div>
                        <div className="w-px h-12 bg-border hidden md:block" />
                        <div className="text-center">
                            <div className="text-5xl font-black font-heading text-blue-500 italic">7</div>
                            <div className="text-[10px] font-black uppercase tracking-widest opacity-40">Cup Victories</div>
                        </div>
                    </div>
                </div>
            </section>

            <aside className="container mx-auto px-4 pt-6" aria-label="تاريخ بيانات الفريق">
                <div className="mx-auto flex max-w-5xl items-start gap-3 rounded-2xl border border-amber-500/25 bg-amber-500/5 p-4 text-right">
                    <Calendar size={18} className="mt-0.5 shrink-0 text-amber-600" />
                    <div className="space-y-1">
                        <p className="text-sm font-black">بيانات قائمة موسم {zamalekVolleyball2025.season}</p>
                        <p className="text-xs leading-6 text-muted-foreground">
                            آخر تحديث مسجل: {zamalekVolleyball2025.lastTechnicalUpdate}. هذه قائمة ثابتة وليست تحديثاً مباشراً، ولا تتضمن إحصاءات فردية موثقة.
                        </p>
                    </div>
                </div>
            </aside>

            {/* Navigation Filter */}
            <section className="sticky top-20 z-[50] bg-background/80 backdrop-blur-3xl border-b border-border py-6">
                <div className="container mx-auto px-4 flex justify-center gap-6">
                    {['Roster', 'Coaching', 'History'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-blue-500 text-foreground shadow-xl shadow-blue-500/20' : 'hover:bg-muted opacity-40 hover:opacity-100'
                                }`}
                        >
                            {tab === 'Roster' ? 'قائمة الفريق' : tab === 'Coaching' ? 'الجهاز الفني' : 'سجل الألقاب'}
                        </button>
                    ))}
                </div>
            </section>

            <div className="container mx-auto px-4 py-32">
                <AnimatePresence mode="wait">
                    {activeTab === 'Roster' && (
                        <motion.div
                            key="roster"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="space-y-32"
                        >
                            {Object.entries(teams).map(([pos, players], idx) => (
                                <section key={pos} className="space-y-12">
                                    <header className="flex items-end justify-between">
                                        <div className="space-y-4">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-blue-500 italic">Vertical Unit Order {idx + 1}</span>
                                            <h2 className="text-4xl md:text-5xl font-black font-heading italic">{
                                                pos === 'setters' ? 'المعدون (Setters)' :
                                                    pos === 'opposites' ? 'المهاجمون (Opposites)' :
                                                        pos === 'outsideHitters' ? 'ضاربو الجناح (Outside Hitters)' :
                                                            pos === 'middleBlockers' ? 'حائط الصد (Middle Blockers)' : 'الليبرو (Liberos)'
                                            }</h2>
                                        </div>
                                    </header>

                                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                        {players.map((player) => (
                                            <div key={player.name} className="group relative">
                                                <div className="absolute inset-0 bg-blue-500/10 rounded-[3rem] blur-[30px] opacity-0 group-hover:opacity-100 transition-all" />
                                                <div className="relative bg-card border border-border rounded-[3rem] p-10 shadow-2xl space-y-8 hover:border-blue-500 transition-all overflow-hidden">
                                                    <div className="flex justify-between items-start">
                                                        <div className="space-y-3">
                                                            <h3 className="text-2xl font-black font-heading italic">{player.name}</h3>
                                                            <div className="flex gap-4">
                                                                <div className="text-[10px] font-black uppercase tracking-widest text-blue-500">{player.nationality}</div>
                                                                {player.captain && <div className="text-[10px] font-black uppercase tracking-widest text-primary italic">TEAM CAPTAIN</div>}
                                                            </div>
                                                        </div>
                                                        {player.number != null && (
                                                            <div className="w-14 h-14 bg-muted rounded-2xl flex items-center justify-center font-black text-xl text-blue-500/40">#{player.number}</div>
                                                        )}
                                                    </div>
                                                    {player.status && (
                                                        <div className="px-6 py-2 bg-blue-500/10 rounded-full border border-blue-500/20 text-[10px] font-black uppercase tracking-widest text-blue-500 w-fit">
                                                            {player.status}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            ))}
                        </motion.div>
                    )}

                    {activeTab === 'Coaching' && (
                        <motion.div
                            key="coaching"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto"
                        >
                            <div className="md:col-span-2 p-16 bg-card border border-border rounded-[4rem] text-center space-y-8 shadow-2xl relative overflow-hidden group">
                                <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-all" />
                                <div className="w-24 h-24 bg-blue-500 rounded-[2rem] flex items-center justify-center mx-auto shadow-2xl mb-6">
                                    <Shield className="text-foreground" size={32} />
                                </div>
                                <div className="space-y-3">
                                    <div className="text-blue-500 font-black text-xs uppercase tracking-[0.4em]">Head Technical Director</div>
                                    <h2 className="text-4xl font-black font-heading italic">{staff.headCoach}</h2>
                                    <p className="text-sm font-bold opacity-40 font-italic italic">The architect of the Dream Team restoration.</p>
                                </div>
                            </div>

                            <InfoCard label="Assistant Coach" value={staff.assistantCoach} icon={<Users />} color="text-blue-500" />
                            <InfoCard label="Team Manager" value={staff.teamManager} icon={<Target />} color="text-blue-500" />
                        </motion.div>
                    )}

                    {activeTab === 'History' && (
                        <motion.div
                            key="history"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="grid md:grid-cols-2 gap-8"
                        >
                            {achievements.map((ach, idx) => (
                                <div key={idx} className="bg-card border border-border rounded-[4rem] p-16 shadow-2xl space-y-12 group hover:border-blue-500 transition-all relative overflow-hidden">
                                    <div className="absolute -top-12 -left-12 w-40 h-40 bg-blue-500/5 rounded-full group-hover:scale-110 transition-transform" />
                                    <header className="flex justify-between items-start">
                                        <div className="space-y-4">
                                            <h3 className="text-4xl font-black font-heading italic leading-tight max-w-[80%]">{ach.title}</h3>
                                            <div className="h-1.5 w-16 bg-blue-500 rounded-full" />
                                        </div>
                                        <Trophy className="text-blue-500" size={40} />
                                    </header>
                                    <div className="space-y-6">
                                        <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest opacity-40">
                                            <span>سجل التتويج</span>
                                            <span>{ach.count} ألقاب</span>
                                        </div>
                                        <div className="flex flex-wrap gap-2 text-right">
                                            {ach.years.map(y => (
                                                <span key={y} className="px-4 py-2 bg-muted rounded-xl text-xs font-bold border border-border group-hover:bg-blue-500/10 group-hover:border-blue-500 transition-all">{y}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

        </div>
    );
}

function InfoCard({ label, value, icon, color }) {
    return (
        <div className="p-12 bg-card border border-border rounded-[3rem] shadow-xl flex items-center gap-8 group hover:border-blue-500 transition-all">
            <div className={`w-16 h-16 rounded-2xl bg-muted flex items-center justify-center ${color} group-hover:bg-blue-500 group-hover:text-foreground transition-all`}>
                {icon}
            </div>
            <div>
                <div className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-1">{label}</div>
                <div className="text-xl font-black italic">{value}</div>
            </div>
        </div>
    );
}
