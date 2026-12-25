"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { X } from "lucide-react";

export type NoticeCardProps = {
  /** localStorage에 "오늘 하루 보지 않기" 상태를 저장할 고유 키 */
  storageKey: string;
  /** 이 날짜를 지나면 더 이상 뜨지 않음 */
  endDate: Date;
  /** 다이얼로그 aria-label */
  ariaLabel: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  /** 이미지 아래 요약 안내 문구 */
  note: React.ReactNode;
};

export default function NoticeCard({
  storageKey,
  endDate,
  ariaLabel,
  imageSrc,
  imageAlt,
  imageWidth,
  imageHeight,
  note,
}: NoticeCardProps) {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);

  const close = () => setOpen(false);

  useEffect(() => {
    if (Date.now() > endDate.getTime()) return;

    let hideUntil = 0;
    try {
      hideUntil = Number(localStorage.getItem(storageKey)) || 0;
    } catch {}

    if (Date.now() < hideUntil) return;

    const id = requestAnimationFrame(() => {
      setOpen(true);
      requestAnimationFrame(() => setVisible(true));
    });
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
      localStorage.setItem(storageKey, String(t.getTime()));
    } catch {}
    close();
  };

  return (
    <div
      aria-hidden={!visible}
      className={`pointer-events-auto w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/5 transition-all duration-300 ${
        visible ? "translate-y-0 scale-100 opacity-100" : "-translate-y-3 scale-95 opacity-0"
      }`}
    >
      <div role="dialog" aria-label={ariaLabel} className="relative">
        <button
          type="button"
          onClick={close}
          aria-label="팝업 닫기"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm transition-colors hover:bg-white"
        >
          <X size={20} aria-hidden="true" />
        </button>

        <Image
          src={imageSrc}
          alt={imageAlt}
          width={imageWidth}
          height={imageHeight}
          className="h-auto w-full"
          priority
        />
      </div>

      <p className="m-0 border-t border-[#f1dfcb] bg-[#fdf1e4] px-4 py-[11px] text-center text-[13.5px] font-medium text-[#7a5237]">
        {note}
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
  );
}
