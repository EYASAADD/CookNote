import { useCallback, useEffect, useState } from 'react';

/** Devient vrai après `raise()`, puis redevient faux tout seul. */
export function useTemporaryFlag(durationMs = 2000) {
  const [raisedCount, setRaisedCount] = useState(0);
  const isRaised = raisedCount > 0;

  useEffect(() => {
    if (raisedCount === 0) {
      return undefined;
    }
    const timer = setTimeout(() => setRaisedCount(0), durationMs);
    return () => clearTimeout(timer);
  }, [raisedCount, durationMs]);

  const raise = useCallback(() => setRaisedCount(count => count + 1), []);

  return { isRaised, raise };
}
