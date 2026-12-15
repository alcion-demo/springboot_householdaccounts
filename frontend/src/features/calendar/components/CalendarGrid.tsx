import type { CalendarDay, WeekStart } from "../types/calendar";

type CalendarGridProps = {
  days: CalendarDay[];
  weekStart: WeekStart;
  selectedDate: string | null;
  receiptDates: Set<string>;
  onSelectDate: (date: string) => void;
};

const CalendarGrid = ({
  days,
  weekStart,
  selectedDate,
  receiptDates,
  onSelectDate,
}: CalendarGridProps) => {
  const weekdays =
    weekStart === 0
      ? ["日", "月", "火", "水", "木", "金", "土"]
      : ["月", "火", "水", "木", "金", "土", "日"];

  return (
    <div className="calendar-grid">
      {weekdays.map((weekday, index) => {
        const isSunday = weekStart === 0 ? index === 0 : index === 6;
        const isSaturday = weekStart === 0 ? index === 6 : index === 5;

        return (
          <div
            key={weekday}
            className={`weekday ${
              isSunday ? "sunday" : ""
            } ${isSaturday ? "saturday" : ""}`}
          >
            {weekday}
          </div>
        );
      })}

      {days.map((day) => {
        const classNames = [
          "calendar-day",
          !day.isCurrentMonth ? "outside-month" : "",
          day.isToday ? "today" : "",
          selectedDate === day.dateKey ? "selected" : "",
          day.isSunday ? "sunday" : "",
          day.isSaturday ? "saturday" : "",
          day.holidayName ? "holiday" : "",
        ]
          .filter(Boolean)
          .join(" ");

        return (
          <button
            key={day.dateKey}
            type="button"
            className={classNames}
            disabled={!day.isCurrentMonth}
            onClick={() => {
              if (!day.isCurrentMonth) return;
              onSelectDate(day.dateKey);
            }}
            aria-pressed={selectedDate === day.dateKey}
            aria-label={`${day.dateKey}${
              day.holidayName ? ` ${day.holidayName}` : ""
            }`}
          >
            <span className="day-number">{day.date.getDate()}</span>

            {day.holidayName && (
              <span className="holiday-name">{day.holidayName}</span>
            )}

            {receiptDates.has(day.dateKey) && (
              <span className="purchase-sticky">購入履歴あり</span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default CalendarGrid;
