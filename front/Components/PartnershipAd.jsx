'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ShoppingBag, Star, Zap, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
const PartnershipAd = () => {
    return (
        <section className="relative w-full min-h-[82vh] flex items-center justify-center overflow-hidden py-24 group bg-zinc-950 text-white">
            {/* Background with Parallax Scale */}
            <motion.div
                initial={{ scale: 1.06 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute inset-0 z-0"
            >
                <Image
                    src="/zamalekNikePartnership.jpg"
                    alt="Zamalek X Nike Partnership"
                    fill
                    className="object-cover brightness-[0.38] group-hover:scale-105 transition-transform duration-[3000ms]"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/45 to-zinc-950/70" />
            </motion.div>

            {/* Decorative Brand Lines */}
            <div className="absolute top-12 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            {/* Main Content Container */}
            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-5xl mx-auto flex flex-col items-center text-center space-y-10">

                    {/* Partnership Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-xl text-white text-[11px] font-black uppercase tracking-[0.35em] shadow-2xl"
                    >
                        <ShieldCheck size={16} className="text-primary" />
                        <span>The Official 2025/26 Era</span>
                    </motion.div>

                    {/* Typography Masterpiece */}
                    <div className="space-y-3">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            viewport={{ once: true }}
                            className="flex items-center justify-center gap-6"
                        >
                            <h2 className="text-5xl md:text-8xl font-black font-display tracking-tighter leading-none italic uppercase text-white">
                                ZAMALEK <span className="text-primary italic">X</span> NIKE
                            </h2>
                        </motion.div>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 0.25 }}
                            viewport={{ once: true }}
                            className="text-base md:text-2xl font-bold text-white/60 tracking-[0.3em] uppercase italic"
                        >
                            Unity • Strength • Heritage
                        </motion.p>
                    </div>

                    {/* Logo Fusion Area */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.85 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.35 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-10 md:gap-20"
                    >
                        <div className="relative w-24 h-24 md:w-28 md:h-28 group-hover:scale-110 transition-transform duration-500">
                            <Image src="/zsc.png" alt="Zamalek" fill className="object-contain" />
                        </div>
                        <div className="h-16 w-px bg-white/20 rotate-[20deg]" />
                        <div className="relative w-32 h-16 md:w-44 md:h-20 group-hover:scale-110 transition-transform duration-500">
                            <Image src="/nikewhite.png" alt="Nike" fill className="object-contain" />
                        </div>
                    </motion.div>

                    {/* Call to Action Grid */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        viewport={{ once: true }}
                        className="flex flex-wrap items-center justify-center gap-8 pt-4"
                    >
                        <Link href="/Pages/Store" className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-primary hover:bg-primary-hover text-primary-foreground font-black text-sm shadow-xl transition-all hover:scale-105">
                            <ShoppingBag size={18} />
                            <span>تسوق المجموعة الرسمية</span>
                        </Link>

                        <Link href="/Pages/Sponsors" className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-black text-sm backdrop-blur-md transition-all">
                            <Zap size={18} className="text-primary" />
                            <span>استكشف جميع الرعاة</span>
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section >
    );
};

export default PartnershipAd;
