import { useEffect, useRef, useState } from 'react';

/**
 * Rate limit simple con cuenta regresiva en segundos.
 * Devuelve el estado y una función `start` para activar el bloqueo.
 */
export function useRateLimit(seconds = 30) {
  const [remaining, setRemaining] = useState(0);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
    };
  }, []);

  const start = () => {
    if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
    setRemaining(seconds);
    intervalRef.current = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  return { remaining, isLimited: remaining > 0, start };
}
