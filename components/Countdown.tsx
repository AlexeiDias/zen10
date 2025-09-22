"use client";
import { useEffect, useState } from "react";

export default function Countdown() {
  const partyDate = new Date("2025-10-04T15:30:00-07:00").getTime(); // PT
  const [timeLeft, setTimeLeft] = useState(partyDate - Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(partyDate - Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (timeLeft <= 0) {
    return (
      <p className="text-2xl font-bold text-green-500 mt-4">
        🎉 The Party Has Started!
      </p>
    );
  }

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

  return (
    <div className="flex gap-6 text-center text-2xl font-mono justify-center">
      <div><span className="block text-4xl font-bold">{days}</span>days</div>
      <div><span className="block text-4xl font-bold">{hours}</span>hrs</div>
      <div><span className="block text-4xl font-bold">{minutes}</span>min</div>
      <div><span className="block text-4xl font-bold">{seconds}</span>sec</div>
    </div>
  );
}
