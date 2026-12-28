"use client";
import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export default function KeralaClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    let timeout;
    function tick() {
      clearTimeout(timeout);
      setTime(formatter.format(new Date()));
      timeout = setTimeout(tick, 60000 - (Date.now() % 60000) + 30);
    }
    tick();
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearTimeout(timeout);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);
  return (
    <time className="nt-clock" dateTime={time || undefined} title="Kerala, India · UTC+05:30">
      <span>Kerala, India</span>
      <span>{time || "--:--"} IST</span>
    </time>
  );
}
