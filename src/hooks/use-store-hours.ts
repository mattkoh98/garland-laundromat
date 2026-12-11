import { useEffect, useState } from "react";
import { CLOSE_MINUTES, OPEN_MINUTES, type MarketConfig } from "@/lib/market";

/** Current weekday ("Mon".."Sun") and minutes past midnight in Texas time. */
export const texasNow = () => {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "0";
  return { day: get("weekday"), minutes: (parseInt(get("hour"), 10) % 24) * 60 + parseInt(get("minute"), 10) };
};

export type StoreStatus = { open: boolean; en: string; es: string };

export const storeStatus = (m: MarketConfig, minutes: number): StoreStatus => {
  if (minutes >= OPEN_MINUTES && minutes < m.lastWashMinutes)
    return { open: true, en: `Open now · last wash ${m.lastWash}`, es: `Abierto · último lavado ${m.lastWash}` };
  if (minutes >= OPEN_MINUTES && minutes < CLOSE_MINUTES)
    return { open: true, en: "Open until 11 PM · drying only", es: "Abierto hasta 11 PM · solo secado" };
  return { open: false, en: "Closed · opens 7 AM", es: "Cerrado · abre 7 AM" };
};

/** Re-renders every minute so the badge flips at opening/closing time. */
export const useTexasClock = () => {
  const [now, setNow] = useState(texasNow);
  useEffect(() => {
    const id = window.setInterval(() => setNow(texasNow()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  return now;
};
