import { useEffect, useState } from "react";

export const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export const DAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** "11:00" -> 660 */
export function toMinutes(time) {
  if (!time) return null;
  const [h, m] = String(time).split(":").map(Number);
  if (Number.isNaN(h)) return null;
  return h * 60 + (m || 0);
}

/** "20:00" -> "8 PM", "09:30" -> "9:30 AM" */
export function formatTime(time) {
  const total = toMinutes(time);
  if (total === null) return "";
  const h24 = Math.floor(total / 60);
  const m = total % 60;
  const suffix = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}${m ? `:${String(m).padStart(2, "0")}` : ""} ${suffix}`;
}

/** Sorts an hours array Monday-first, then Sunday. */
export function sortHours(hours = []) {
  const order = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  return [...hours].sort((a, b) => order.indexOf(a.day) - order.indexOf(b.day));
}

export function formatDayHours(entry) {
  if (!entry) return "Closed";
  if (entry.is_closed || !entry.open_time || !entry.close_time) return "Closed";
  return `${formatTime(entry.open_time)} – ${formatTime(entry.close_time)}`;
}

/**
 * Current open/closed state from an hours array.
 * Returns { isOpen, label, detail } or null when hours are not loaded yet.
 */
export function getOpenState(hours, now = new Date()) {
  if (!Array.isArray(hours) || hours.length === 0) return null;
  const todayIdx = now.getDay();
  const minutes = now.getHours() * 60 + now.getMinutes();

  const today = hours.find((h) => h.day === DAY_NAMES[todayIdx]);
  if (today && !today.is_closed) {
    const open = toMinutes(today.open_time);
    const close = toMinutes(today.close_time);
    if (open !== null && close !== null && minutes >= open && minutes < close) {
      return {
        isOpen: true,
        label: "Open now",
        detail: `Until ${formatTime(today.close_time)}`,
      };
    }
  }

  for (let i = 0; i < 8; i += 1) {
    const dayIdx = (todayIdx + i) % 7;
    const entry = hours.find((h) => h.day === DAY_NAMES[dayIdx]);
    if (!entry || entry.is_closed || !entry.open_time) continue;
    const open = toMinutes(entry.open_time);
    if (i === 0 && minutes < open) {
      return { isOpen: false, label: "Closed", detail: `Opens today at ${formatTime(entry.open_time)}` };
    }
    if (i > 0) {
      return {
        isOpen: false,
        label: "Closed",
        detail: `Opens ${DAY_SHORT[dayIdx]} at ${formatTime(entry.open_time)}`,
      };
    }
  }

  return { isOpen: false, label: "Closed", detail: "" };
}

/** Open state that stays null through hydration, then resolves on the client. */
export function useOpenState(hours) {
  const [state, setState] = useState(null);
  useEffect(() => {
    setState(getOpenState(hours));
    const timer = setInterval(() => setState(getOpenState(hours)), 60 * 1000);
    return () => clearInterval(timer);
  }, [hours]);
  return state;
}

/** Today's day name on the client only (null on the server). */
export function useTodayName() {
  const [today, setToday] = useState(null);
  useEffect(() => setToday(DAY_NAMES[new Date().getDay()]), []);
  return today;
}