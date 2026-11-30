"use client";

import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";

export function LocalTime({ className = "" }: { className?: string }) {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: PROFILE.timezone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date());
        setTime(`${formatted} IST`);
      } catch {
        setTime("IST (UTC+5:30)");
      }
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className={className} suppressHydrationWarning>
      {time || "Mumbai · IST"}
    </span>
  );
}
