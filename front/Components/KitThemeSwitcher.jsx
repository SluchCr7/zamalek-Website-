'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shirt, Check, ChevronDown } from 'lucide-react';
import { useTheme } from '@/app/hooks/useThemeHook';

export default function KitThemeSwitcher({ variant = 'dropdown' }) {
  const { theme, themes, themeOrder, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const currentMeta = themes[theme] || themes.home;

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  if (variant === 'inline') {
    return (
      <div className="grid grid-cols-3 gap-2 w-full" dir="rtl" role="radiogroup" aria-label="اختر طقم الموقع">
        {themeOrder.map((key) => {
          const item = themes[key];
          const active = theme === key;
          return (
            <button
              key={key}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setTheme(key)}
              className={`flex flex-col items-center gap-1.5 p-2.5 rounded-2xl border text-center transition-all cursor-pointer ${
                active
                  ? 'border-primary bg-primary/10 text-foreground shadow-sm'
                  : 'border-border bg-card/60 text-muted-foreground hover:text-foreground'
              }`}
            >
              <div className="flex items-center gap-1">
                <span
                  className="w-4 h-4 rounded-full border border-black/15 shadow-inner"
                  style={{ backgroundColor: item.baseSwatch }}
                />
                <span
                  className="w-4 h-4 rounded-full border border-black/15 shadow-inner -mr-1.5"
                  style={{ backgroundColor: item.primarySwatch }}
                />
              </div>
              <span className="text-[11px] font-black leading-none">{item.label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="تبديل ثيم القميص"
        className="flex items-center gap-2 px-3 py-2 rounded-full bg-card border border-border hover:border-primary/50 text-foreground text-xs font-black transition-all cursor-pointer shadow-sm"
      >
        <span className="flex items-center">
          <span
            className="w-3.5 h-3.5 rounded-full border border-black/20"
            style={{ backgroundColor: currentMeta.baseSwatch }}
          />
          <span
            className="w-3.5 h-3.5 rounded-full border border-black/20 -mr-1.5"
            style={{ backgroundColor: currentMeta.primarySwatch }}
          />
        </span>
        <span className="hidden xl:inline">{currentMeta.label}</span>
        <ChevronDown
          size={13}
          className={`text-muted-foreground transition-transform duration-200 ${
            open ? 'rotate-180 text-primary' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            role="listbox"
            aria-label="ثيمات أطقم الزمالك"
            className="absolute left-0 mt-2.5 w-64 rounded-2xl bg-popover border border-border shadow-2xl p-2 z-[120]"
            dir="rtl"
          >
            <div className="px-3 py-2 flex items-center gap-2 border-b border-border mb-1.5">
              <Shirt size={14} className="text-primary" />
              <span className="text-[11px] font-black text-muted-foreground">
                هوية أطقم الزمالك
              </span>
            </div>

            <div className="space-y-1">
              {themeOrder.map((key) => {
                const item = themes[key];
                const isSelected = theme === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      setTheme(key);
                      setOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-right transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-primary/12 text-foreground border border-primary/30'
                        : 'hover:bg-muted text-foreground border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-xl border border-black/15 flex items-center justify-center relative overflow-hidden shrink-0 shadow-sm"
                        style={{ backgroundColor: item.baseSwatch }}
                      >
                        <span
                          className="absolute inset-x-0 top-[36%] h-[3px]"
                          style={{ backgroundColor: item.primarySwatch }}
                        />
                        <span
                          className="absolute inset-x-0 top-[56%] h-[3px]"
                          style={{ backgroundColor: item.accentSwatch }}
                        />
                      </div>
                      <div>
                        <div className="text-xs font-black leading-tight">{item.label}</div>
                        <div className="text-[10px] font-semibold text-muted-foreground mt-0.5">
                          {item.subtitle}
                        </div>
                      </div>
                    </div>
                    {isSelected && <Check size={15} className="text-primary shrink-0" />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
