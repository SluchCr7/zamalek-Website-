'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Calendar, ArrowLeft, Newspaper, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useNews } from '@/app/hooks/useNews';
import { useAuth } from '@/app/hooks/useAuth';
import { newsList } from '@/utils/data';

const News = () => {
  const { news: backendNews, deleteNews, loading } = useNews();
  const { user } = useAuth();
  const news = Array.isArray(backendNews) && backendNews.length > 0 ? backendNews : newsList;
  const featuredNews = news[0] || {};
  const regularNews = news.slice(1, 4);

  if (loading && news.length === 0) {
    return (
      <section className="py-24 bg-background" dir="rtl">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl space-y-8">
          <div className="h-[380px] rounded-[2.5rem] bg-card border border-border animate-pulse" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-[320px] rounded-3xl bg-card border border-border animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-background overflow-hidden" aria-label="أخبار القلعة البيضاء">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="flex flex-col items-center text-center mb-14" dir="rtl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary mb-4">
            <Newspaper size={15} />
            <span className="text-xs font-black uppercase tracking-widest">التغطية الحصرية</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black font-heading tracking-tight">
            أخبار <span className="text-primary italic">القلعة البيضاء</span>
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative grid grid-cols-1 lg:grid-cols-2 rounded-[2.5rem] overflow-hidden bg-card border border-border shadow-xl mb-10 group"
          dir="rtl"
        >
          <div className="relative min-h-[280px] lg:min-h-[420px] overflow-hidden">
            <Image
              src={featuredNews.Photo?.url || featuredNews.image?.url || featuredNews.image || '/new.jpg'}
              alt={featuredNews.title || 'أحدث الأخبار'}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
            <div className="absolute top-5 right-5 px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-[11px] font-black shadow">
              {featuredNews.category || 'أخبار الفريق'}
            </div>
            {user?.isAdmin && featuredNews._id && (
              <div className="absolute top-5 left-5 flex gap-2">
                <button
                  type="button"
                  onClick={() => deleteNews(featuredNews._id)}
                  aria-label="حذف الخبر"
                  className="p-2 bg-red-600/90 backdrop-blur-md rounded-full text-white hover:bg-red-700 transition-colors shadow-lg cursor-pointer"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            )}
          </div>

          <div className="p-8 md:p-12 flex flex-col justify-center items-start">
            <div className="inline-flex items-center gap-2 text-primary font-black text-xs mb-3 uppercase tracking-widest">
              <span className="w-6 h-0.5 bg-primary" />
              الخبر الرئيسي
            </div>
            <h3 className="text-2xl md:text-4xl font-black font-heading mb-4 tracking-tight leading-snug text-foreground group-hover:text-primary transition-colors">
              {featuredNews.title || 'الزمالك يواصل استعداداته لمرحلة الحسم'}
            </h3>
            <p className="text-sm md:text-base font-medium text-muted-foreground leading-relaxed mb-8 line-clamp-3">
              {featuredNews.content ||
                featuredNews.description ||
                'خاض الفريق الأول لكرة القدم بنادي الزمالك تدريباً قوياً استعداداً لمباراته المقبلة وسط تركيز كبير من الجهاز الفني واللاعبين.'}
            </p>

            <div className="flex items-center justify-between w-full mt-auto pt-6 border-t border-border">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar size={15} className="text-primary" />
                <span className="text-xs font-bold">
                  {featuredNews.createdAt
                    ? new Date(featuredNews.createdAt).toLocaleDateString('ar-EG', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })
                    : featuredNews.date || 'الأخبار الرسمية'}
                </span>
              </div>

              <Link
                href={`/Pages/News/${featuredNews._id || featuredNews.id || '1'}`}
                className="inline-flex items-center gap-2 text-sm font-black text-primary hover:gap-3 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-2 py-1"
              >
                <span>اقرأ الخبر كاملاً</span>
                <ArrowLeft size={17} />
              </Link>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" dir="rtl">
          {regularNews.map((item, index) => {
            const itemTitle = item.title || 'خبر الزمالك القادم';
            const itemImg = item.Photo?.url || item.image?.url || item.image || '/new.jpg';
            const itemDate = item.createdAt
              ? new Date(item.createdAt).toLocaleDateString('ar-EG')
              : item.date || 'القلعة البيضاء';
            const itemCategory = item.category || 'أخبار النادي';
            const itemId = item._id || item.id || index + 1;

            return (
              <motion.article
                key={itemId}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                viewport={{ once: true }}
                className="group bg-card rounded-3xl border border-border overflow-hidden hover:shadow-xl transition-all duration-300 hover:border-primary/50 flex flex-col"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={itemImg}
                    alt={itemTitle}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                </div>

                <div className="p-6 md:p-7 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-6 h-[2px] bg-primary" />
                    <span className="text-[11px] font-black text-primary">{itemCategory}</span>
                  </div>
                  <h4 className="text-lg font-black font-heading mb-3 line-clamp-2 leading-snug text-foreground group-hover:text-primary transition-colors">
                    {itemTitle}
                  </h4>
                  <p className="text-xs font-medium text-muted-foreground leading-relaxed mb-6 line-clamp-2">
                    {item.summary || item.content || item.description || 'تابع معنا أحدث أخبار الفريق ومواعيد المباريات.'}
                  </p>

                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar size={13} className="text-primary" />
                      <span className="text-[11px] font-bold">{itemDate}</span>
                    </div>
                    <Link
                      href={`/Pages/News/${itemId}`}
                      className="inline-flex items-center gap-1.5 text-xs font-black text-primary hover:underline"
                      aria-label={`اقرأ الخبر: ${itemTitle}`}
                    >
                      <span>التفاصيل</span>
                      <ArrowLeft size={15} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/Pages/News"
            className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-card border border-border font-black text-xs text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all group shadow-sm"
          >
            <span>عرض كافة الأخبار</span>
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default News;
