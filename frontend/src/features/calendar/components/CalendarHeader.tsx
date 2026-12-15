import type { WeekStart } from "../types/calendar";

type CalendarHeaderProps = {
  currentMonth: Date;
  weekStart: WeekStart;
  onMoveMonth: (amount: number) => void;
  onToggleWeekStart: () => void;
};

const CalendarHeader = ({
  currentMonth,
  weekStart,
  onMoveMonth,
  onToggleWeekStart,
}: CalendarHeaderProps) => {
  const monthLabel = new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "long",
  }).format(currentMonth);

  return (
    <header className="calendar-header">
      <div className="calendar-navigation">
        <button type="button" aria-label="前月" onClick={() => onMoveMonth(-1)}>
          ‹
        </button>

        <h1>{monthLabel}</h1>

        <button type="button" aria-label="翌月" onClick={() => onMoveMonth(1)}>
          ›
        </button>
      </div>

      <button
        type="button"
        className="week-start-button"
        onClick={onToggleWeekStart}
      >
        {weekStart === 0 ? "日曜始まり" : "月曜始まり"}
        <span> ↔ 切替</span>
      </button>
    </header>
  );
};

export default CalendarHeader;
