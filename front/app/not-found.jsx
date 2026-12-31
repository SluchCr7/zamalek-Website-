'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-4 w-full bg-background text-foreground" dir="rtl">
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Image
          src="/zsc.png"
          alt="شعار نادي الزمالك"
          width={160}
          height={160}
          className="drop-shadow-lg"
        />
      </motion.div>

      <h2 className="mt-6 text-xl md:text-2xl font-black text-primary">
        القلعة البيضاء • مدرسة الفن والهندسة
      </h2>

      <h1 className="mt-4 text-6xl md:text-8xl font-black font-display text-foreground">
        404
      </h1>
      <p className="mt-2 text-base md:text-lg font-medium text-muted-foreground">
        عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها.
      </p>

      <Link
        href="/"
        className="mt-8 inline-block bg-primary hover:bg-primary-hover text-primary-foreground font-black px-8 py-3.5 rounded-full text-sm shadow-lg transition duration-300"
      >
        العودة للصفحة الرئيسية
      </Link>
    </div>
  );
}
