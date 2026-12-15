import type { CalendarDay, WeekStart } from "../types/calendar";
import * as holiday_jp from "@holiday-jp/holiday_jp";

export const createCalendarDays = (
  year: number,
  month: number,
  weekStart: WeekStart,
): CalendarDay[] => {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  const startOffset = (firstDay.getDay() - weekStart + 7) % 7;
  const daysInMonth = lastDay.getDate();
  const totalDays = Math.ceil((startOffset + daysInMonth) / 7) * 7;

  const today = new Date();

  const holidays = holiday_jp.between(
    new Date(year, month - 1, 1),
    new Date(year, month + 1, 0),
  );

  return Array.from({ length: totalDays }, (_, index) => {
    const date = new Date(year, month, index - startOffset + 1);

    const dateKey = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0"),
    ].join("-");

    return {
      date,
      dateKey,
      day: date.getDate(),
      isCurrentMonth: date.getMonth() === month,
      isToday:
        date.getFullYear() === today.getFullYear() &&
        date.getMonth() === today.getMonth() &&
        date.getDate() === today.getDate(),
      isSunday: date.getDay() === 0,
      isSaturday: date.getDay() === 6,
      holidayName:
        holidays.find((holiday) => {
          const holidayDate = new Date(holiday.date);

          return (
            holidayDate.getFullYear() === date.getFullYear() &&
            holidayDate.getMonth() === date.getMonth() &&
            holidayDate.getDate() === date.getDate()
          );
        })?.name ?? null,
    };
  });
};
