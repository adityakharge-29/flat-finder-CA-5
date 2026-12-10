"use client";
import { useState } from "react";

type Props = {
  start: number;
};

export default function ListedAgo({ start }: Props) {
  const [minutes, setMinutes] = useState(start);

  // TODO (Task 3): add 1 to minutes every 60 seconds, and stop the timer when the card is removed.
  useState(() => {
    const interval = setInterval(() => {
      setMinutes((m) => m + 1);
    }, 60000);

    return () => clearInterval(interval);
  });

  return <p className="ago">Listed {minutes} min ago</p>;
}
