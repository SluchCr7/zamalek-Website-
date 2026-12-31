'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, ArrowUpRight, Crown, ShieldAlert, Landmark } from 'lucide-react';

const AdsComponent = () => {
  return (
    <section
      className="py-24 bg-background relative overflow-hidden border-y border-border"
      dir="rtl"
      aria-label="إعلانات النادي الرسمية"
    >
      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        {/* Header Ribbon */}
        <div className="flex items-center gap-4 text-primary font-black uppercase tracking-[0.2em] text-xs mb-10 w-full justify-center">
          <div className="h-px w-16 bg-border" />
          <ShieldAlert size={15} />
          <span>خدمات وبوابات النادي الرسمية</span>
          <div className="h-px w-16 bg-border" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1: Official Store */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/Pages/Store"
              className="group relative block w-full h-[440px] md:h-[520px] rounded-[2.5rem] overflow-hidden bg-zinc-950 border border-border hover:border-primary transition-all duration-500 shadow-xl"
            >
              <Image
                src="/ads/ad_store.jpg"
                alt="متجر نادي الزمالك الرسمي"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-75"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent" />

              <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-between z-10 text-white">
                <div className="self-end px-4 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-xs font-black flex items-center gap-2">
                  <ShoppingBag size={14} className="text-primary" />
                  <span>ZSC STORE</span>
                </div>

                <div className="space-y-3">
                  <h3 className="text-4xl md:text-5xl font-black font-heading italic">
                    قميص <span className="text-primary">البطل</span>
                  </h3>
                  <p className="text-white/80 font-medium text-sm md:text-base max-w-sm border-r-2 border-primary pr-3">
                    اكتشف التشكيلة الرسمية الجديدة من أطقم المباريات وملابس التدريب.
                  </p>
                  <div className="inline-flex items-center gap-2 pt-2 text-primary font-black text-sm group-hover:gap-3 transition-all">
                    <span>تسوق الآن</span>
                    <ArrowUpRight size={17} />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Card 2: Cairo International Stadium & VIP Membership */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Link
              href="/Pages/Stadium"
              className="group relative block w-full h-[440px] md:h-[520px] rounded-[2.5rem] overflow-hidden bg-zinc-950 border border-border hover:border-primary transition-all duration-500 shadow-xl"
            >
              <Image
                src="/stadium/cairo-stadium-2019.jpg"
                alt="استاد القاهرة الدولي — معقل الزمالك"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-75"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent" />

              <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-between z-10 text-white">
                <div className="self-end px-4 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-xs font-black flex items-center gap-2">
                  <Landmark size={14} className="text-primary" />
                  <span>CAIRO STADIUM</span>
                </div>

                <div className="space-y-3">
                  <h3 className="text-4xl md:text-5xl font-black font-heading italic">
                    استاد <span className="text-primary">القاهرة الدولي</span>
                  </h3>
                  <p className="text-white/80 font-medium text-sm md:text-base max-w-sm border-r-2 border-primary pr-3">
                    معقل البطولات القارية بسعة 75,000 متفرج؛ استكشف التاريخ والموقع وأعظم المباريات.
                  </p>
                  <div className="inline-flex items-center gap-2 pt-2 text-primary font-black text-sm group-hover:gap-3 transition-all">
                    <span>جولة الاستاد الكاملة</span>
                    <ArrowUpRight size={17} />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AdsComponent;
