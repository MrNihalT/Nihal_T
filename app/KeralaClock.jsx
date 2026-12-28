"use client";
import { useEffect, useState } from "react";

export default function KeralaClock({ location, timeZone, zoneLabel }) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    });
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
  }, [timeZone]);
  return (
    <time className="nt-clock" dateTime={time || undefined} title={location + " · " + timeZone}>
      <span>{location}</span>
      <span>
        {time || "--:--"} {zoneLabel}
      </span>
    </time>
  );
}
