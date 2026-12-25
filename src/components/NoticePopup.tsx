import NoticeCard from "./notices/NoticeCard";

export default function NoticePopup() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-start gap-4 overflow-y-auto p-4 pb-4 pt-24 sm:items-start sm:justify-center sm:pt-4 lg:flex-row lg:items-start lg:justify-center">
      <NoticeCard
        storageKey="notice-2026-12-hide-until"
        endDate={new Date("2027-01-09T23:59:59+09:00")}
        ariaLabel="진료 일정 안내 공지"
        imageSrc="/holiday-schedule-2026-12.png"
        imageAlt="진료 일정 안내(2026년 12월 20일~2027년 1월 9일): 12월 25일(금) 크리스마스 휴진, 1월 1일(금) 신정 휴진, 1월 8일(금) 오전 휴진·오후 2시~7시 정상진료"
        imageWidth={1254}
        imageHeight={1254}
        note={
          <>
            12/25·1/1은 <b className="text-[#b5461f]">휴진</b>, 1/8은{" "}
            <b className="text-[#b5461f]">오후 2시부터 정상 진료</b>합니다.
          </>
        }
      />

      <NoticeCard
        storageKey="notice-2027-01-hours-change-hide-until"
        endDate={new Date("2027-01-23T23:59:59+09:00")}
        ariaLabel="진료시간 변경 안내 공지"
        imageSrc="/hours-change-2027-01.png"
        imageAlt="진료시간 변경 안내: 2027년 1월 23일(토)부터 목요일 09:00~19:00, 토요일 09:00~13:00로 변경(그 외 요일 변경 없음)"
        imageWidth={1448}
        imageHeight={1086}
        note={
          <>
            1/23(토)부터 <b className="text-[#b5461f]">목요일 09:00~19:00</b>,{" "}
            <b className="text-[#b5461f]">토요일 09:00~13:00</b>로 진료시간이 변경됩니다.
          </>
        }
      />
    </div>
  );
}
