import { useState } from "react";
import type { WeekStart } from "../types/calendar";

export function useCalendar() {
  const [currentMonth, setCurrentMonth] = useState(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });

  const [weekStart, setWeekStart] = useState<WeekStart>(0);

  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const moveMonth = (amount: number) => {
    setCurrentMonth((prev) => {
      return new Date(prev.getFullYear(), prev.getMonth() + amount, 1);
    });
  };

  const toggleWeekStart = () => {
    setWeekStart((prev) => (prev === 0 ? 1 : 0));
  };

  return {
    currentMonth,
    weekStart,
    selectedDate,
    setSelectedDate,
    moveMonth,
    toggleWeekStart,
  };
}
