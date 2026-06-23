import { useState, useRef } from "react";

// не доделано
export default function useCountdown({
  countStart,
  countStop = 0,
  intervalMs = 1000,
  isIncrement = false,
}) {
  const [count, setCount] = useState(countStart);
  const intervalRef = useRef(null);

  function start() {
    intervalRef.current = setInterval(
      () => setCount((prev) => prev - 1),
      intervalMs,
    );
  }

  function stop() {
    clearInterval(intervalRef.current);
  }

  function reset() {
    stop();
    setCount(countStart);
  }

  return { count, start, stop, reset };
}
