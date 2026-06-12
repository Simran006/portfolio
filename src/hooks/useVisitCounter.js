import { useEffect, useState } from "react";

const KEY = "ss_portfolio_visits";

export function useVisitCounter() {
  const [count, setCount] = useState(0);
  const [isNewSession, setIsNewSession] = useState(false);

  useEffect(() => {
    try {
      const sessionFlag = sessionStorage.getItem("ss_session_counted");
      let current = parseInt(localStorage.getItem(KEY) || "0", 10);

      if (!sessionFlag) {
        current += 1;
        localStorage.setItem(KEY, String(current));
        sessionStorage.setItem("ss_session_counted", "1");
        setIsNewSession(true);
      }

      setCount(current);
    } catch {
      setCount(1);
    }
  }, []);

  return { count, isNewSession };
}
