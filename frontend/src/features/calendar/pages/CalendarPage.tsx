import CalendarHeader from "../components/CalendarHeader";
import CalendarGrid from "../components/CalendarGrid";
import { useCalendar } from "../hooks/useCalendar";
import { createCalendarDays } from "../utils/calendarUtils";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import { fetchReceipts } from "../../../services/receiptsApi";
import type { ReceiptResponse } from "../../../services/receiptsApi";
import { useAuth } from "../../auth/context/AuthContext";

import "../styles/CalendarPage.css";

const CalendarPage = () => {
  const {
    currentMonth,
    weekStart,
    selectedDate,
    setSelectedDate,
    moveMonth,
    toggleWeekStart,
  } = useCalendar();

  const navigate = useNavigate();
  const { authHeader } = useAuth();

  const days = createCalendarDays(
    currentMonth.getFullYear(),
    currentMonth.getMonth(),
    weekStart,
  );

  const [receipts, setReceipts] = useState<ReceiptResponse[]>([]);

  useEffect(() => {
    if (!authHeader) return;

    const loadReceipts = async () => {
      try {
        const data = await fetchReceipts(authHeader);
        setReceipts(data);
      } catch (error) {
        console.error("レシート取得失敗:", error);
      }
    };

    loadReceipts();
  }, [authHeader]);

  const receiptDates = new Set(receipts.map((receipt) => receipt.purchaseDate));

  // 日付クリック時にレシート一覧へ遷移
  const handleSelectDate = (date: string) => {
    setSelectedDate(date);

    navigate(`/receipts?date=${encodeURIComponent(date)}`);
  };

  return (
    <div className="calendar-page">
      <div className="calendar-card">
        <CalendarHeader
          currentMonth={currentMonth}
          weekStart={weekStart}
          onMoveMonth={moveMonth}
          onToggleWeekStart={toggleWeekStart}
        />

        <CalendarGrid
          days={days}
          weekStart={weekStart}
          selectedDate={selectedDate}
          receiptDates={receiptDates}
          onSelectDate={handleSelectDate}
        />
      </div>
    </div>
  );
};

export default CalendarPage;
