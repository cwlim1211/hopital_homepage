"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { X } from "lucide-react";

const STORAGE_KEY = "notice-2026-12-hide-until";
const END_DATE = new Date("2027-01-09T23:59:59+09:00");

export default function NoticePopup() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);

  const close = () => setOpen(false);

  useEffect(() => {
    if (Date.now() > END_DATE.getTime()) return;

    let hideUntil = 0;
    try {
      hideUntil = Number(localStorage.getItem(STORAGE_KEY)) || 0;
    } catch {}

    if (Date.now() < hideUntil) return;

    const id = requestAnimationFrame(() => {
      setOpen(true);
      requestAnimationFrame(() => setVisible(true));
    });
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

  const hideToday = () => {
    const t = new Date();
    t.setHours(23, 59, 59, 999);
    try {
      localStorage.setItem(STORAGE_KEY, String(t.getTime()));
    } catch {}
    close();
  };

  return (
    <div
      aria-hidden={!visible}
      className="pointer-events-none fixed inset-0 z-[100] flex items-start justify-center p-4 pt-24 sm:items-center sm:pt-4"
    >
      <div
        role="dialog"
        aria-label="진료 일정 안내 공지"
        className={`pointer-events-auto w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/5 transition-all duration-300 ${
          visible ? "translate-y-0 scale-100 opacity-100" : "-translate-y-3 scale-95 opacity-0"
        }`}
      >
        <div className="relative">
          <button
            type="button"
            onClick={close}
            aria-label="팝업 닫기"
            className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm transition-colors hover:bg-white"
          >
            <X size={20} aria-hidden="true" />
          </button>

          <Image
            src="/holiday-schedule-2026-12.png"
            alt="진료 일정 안내(2026년 12월 20일~2027년 1월 9일): 12월 25일(금) 크리스마스 휴진, 1월 1일(금) 신정 휴진, 1월 8일(금) 오전 휴진·오후 2시~7시 정상진료"
            width={1254}
            height={1254}
            className="h-auto w-full"
            priority
          />
        </div>

        <p className="m-0 border-t border-[#f1dfcb] bg-[#fdf1e4] px-4 py-[11px] text-center text-[13.5px] font-medium text-[#7a5237]">
          12/25·1/1은 <b className="text-[#b5461f]">휴진</b>, 1/8은{" "}
          <b className="text-[#b5461f]">오후 2시부터 정상 진료</b>합니다.
        </p>

        <div className="flex border-t border-border bg-white">
          <button
            type="button"
            onClick={hideToday}
            className="flex-1 py-3.5 text-[0.875rem] text-ink-soft transition-colors hover:bg-bg-soft"
          >
            오늘 하루 보지 않기
          </button>
          <button
            type="button"
            onClick={close}
            className="flex-1 border-l border-border py-3.5 text-[0.875rem] font-bold text-ink transition-colors hover:bg-bg-soft"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
}
