"use client";

import NumberFlow from "@number-flow/react";
import { useEffect, useState } from "react";

const BIRTH = new Date("2006-11-07T03:00:00+05:30").getTime(); // 7 Nov 2006, 3:00 AM IST
const YEAR_MS = 365.2425 * 24 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

function nextBirthday(now: number) {
  const d = new Date(BIRTH);
  const year = new Date(now).getUTCFullYear();
  for (const y of [year, year + 1]) {
    d.setUTCFullYear(y);
    if (d.getTime() > now) return d.getTime();
  }
  return now;
}

export default function AgeCounter() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 50);
    const first = setTimeout(() => setNow(Date.now()), 0);
    return () => {
      clearInterval(id);
      clearTimeout(first);
    };
  }, []);

  const age = now ? (now - BIRTH) / YEAR_MS : null;
  const days = now ? Math.ceil((nextBirthday(now) - now) / DAY_MS) : null;

  return (
    <div className="p-6 rounded-2xl bg-foreground/3 border border-foreground/10">
      <h3 className="text-sm font-mono text-accent mb-3 font-medium">
        /Life
      </h3>
      <div className="flex items-start gap-3">
        <span
          className="mt-0.5 text-lg leading-none"
          style={{
            fontFamily:
              '"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", "Twemoji Mozilla", sans-serif',
          }}
          aria-hidden="true"
        >
          🎂
        </span>
        <div>
          <p className="text-base font-medium tabular-nums">
            {age === null ? (
              "—"
            ) : (
              <NumberFlow
                value={age}
                format={{ minimumFractionDigits: 7, maximumFractionDigits: 7 }}
              />
            )}{" "}
            years old
          </p>
          <p className="text-sm text-foreground/60 font-body">
            {days === null
              ? " "
              : days <= 1
                ? "Next birthday tomorrow"
                : `Next birthday in ${days} days`}
          </p>
        </div>
      </div>
    </div>
  );
}
