'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import axios from 'axios';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Calendar, Tag, Share2, Newspaper, Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { newsList } from '@/utils/data';

const NewsDetail = () => {
  const { id } = useParams();
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNewsDetail = async () => {
      try {
        if (process.env.NEXT_PUBLIC_BACK_URL && id && String(id).length > 8) {
          const res = await axios.get(`${process.env.NEXT_PUBLIC_BACK_URL}/api/news/${id}`, {
            timeout: 5000,
          });
          if (res.data) {
            setNews(res.data);
            return;
          }
        }
      } catch (err) {
        // Fallback to local news data below
      } finally {
        setLoading(false);
      }

      const localMatch =
        newsList.find((item) => String(item.id) === String(id)) || newsList[0];
      if (localMatch) {
        setNews({
          ...localMatch,
          content:
            localMatch.content ||
            'يواصل الفريق الأول لكرة القدم بنادي الزمالك تدريباته المكثفة استعداداً للاستحقاقات المحلية والقارية المقبلة، وسط روح معنوية عالية ودعم جماهيري كبير من أنصار القلعة البيضاء.',
          category: localMatch.category || 'أخبار الفريق',
          createdAt: localMatch.createdAt || new Date().toISOString(),
        });
      }
    };

    if (id) fetchNewsDetail();
  }, [id]);

  if (loading && !news) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-muted-foreground font-bold">جاري تحميل الخبر...</p>
        </div>
      </div>
    );
  }

  if (!news) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-center px-4">
        <div className="space-y-4">
          <h2 className="text-3xl font-black text-primary">عذراً، الخبر غير موجود</h2>
          <Link href="/Pages/News" className="inline-block text-primary hover:underline font-bold">
            العودة لجميع الأخبار
          </Link>
        </div>
      </div>
    );
  }

  const formattedDate = news.createdAt
    ? new Date(news.createdAt).toLocaleDateString('ar-EG', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : 'أخبار النادي';

  return (
    <main className="min-h-screen w-full bg-background text-foreground pb-20">
      {/* Hero Section */}
      <section className="relative h-[58vh] md:h-[68vh] w-full overflow-hidden bg-zinc-950 text-white">
        <Image
          src={news.Photo?.url || news.image?.url || news.image || '/new.jpg'}
          alt={news.title}
          fill
          className="object-cover opacity-70"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-zinc-950/60 to-zinc-950/30" />

        <div className="absolute bottom-0 left-0 w-full p-6 md:p-16">
          <div className="container mx-auto max-w-6xl" dir="rtl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl space-y-5"
            >
              <Link
                href="/Pages/News"
                className="inline-flex items-center gap-2 text-xs font-black text-white/80 hover:text-primary transition-colors"
              >
                <ArrowRight size={14} />
                <span>العودة إلى مركز الأخبار</span>
              </Link>

              <div className="flex items-center gap-4">
                <span className="px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-[11px] font-black">
                  {news.category || 'أخبار الفريق'}
                </span>
                <div className="flex items-center gap-2 text-white/80 text-xs font-bold">
                  <Calendar size={14} className="text-primary" />
                  {formattedDate}
                </div>
              </div>

              <h1 className="text-3xl md:text-5xl lg:text-6xl font-black font-heading leading-tight drop-shadow-lg">
                {news.title}
              </h1>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12 md:py-20 container mx-auto px-4 md:px-8 max-w-6xl" dir="rtl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-8">
            <div className="flex items-center gap-4 p-5 rounded-3xl bg-card border border-border">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-primary shrink-0">
                <Image
                  src={news.author?.profilePhoto?.url || '/zsc.png'}
                  alt={news.author?.name || 'المركز الإعلامي'}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-bold">بواسطة</p>
                <p className="text-sm font-black">{news.author?.name || 'المكتب الإعلامي لنادي الزمالك'}</p>
              </div>
              <button
                type="button"
                aria-label="مشاركة الخبر"
                onClick={() => {
                  if (navigator?.clipboard) navigator.clipboard.writeText(window.location.href);
                }}
                className="mr-auto p-3 rounded-2xl bg-muted hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
              >
                <Share2 size={18} />
              </button>
            </div>

            <div className="text-lg md:text-xl leading-loose text-foreground/90 font-semibold whitespace-pre-wrap">
              {news.content}
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-8">
            <div className="bg-card border border-border rounded-3xl p-7 space-y-6">
              <h3 className="text-lg font-black flex items-center gap-2">
                <span className="w-2 h-6 bg-primary rounded-full" />
                معلومات الخبر
              </h3>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center text-primary">
                    <Tag size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-bold">التصنيف</p>
                    <p className="text-sm font-black">{news.category || 'أخبار الفريق'}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center text-primary">
                    <Clock size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-bold">تاريخ النشر</p>
                    <p className="text-sm font-black">{formattedDate}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative rounded-3xl overflow-hidden bg-primary p-8 text-primary-foreground">
              <div className="relative z-10 space-y-3">
                <h3 className="text-2xl font-black">تابع أخبار القلعة البيضاء</h3>
                <p className="text-sm font-semibold opacity-90">
                  تغطية شاملة لمباريات وأخبار فرق نادي الزمالك على مدار الساعة.
                </p>
                <Link
                  href="/Pages/News"
                  className="inline-block bg-background text-foreground px-5 py-2.5 rounded-xl font-black text-xs hover:scale-105 transition-transform"
                >
                  تصفح كافة الأخبار
                </Link>
              </div>
              <Newspaper size={110} className="absolute -bottom-6 -left-6 opacity-10 -rotate-12" />
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
};

export default NewsDetail;
