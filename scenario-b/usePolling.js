import { useState, useEffect, useCallback } from 'react';

function usePolling(fetchFn, intervalMs = 30000) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const execute = useCallback(async () => {
    setLoading(true);
    try {
      const result = await fetchFn();
      setData(result);
      setError(null);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    execute();

    const id = setInterval(() => {
      execute();
    }, intervalMs);
  }, [intervalMs]);

  const refresh = () => {
    execute();
  };

  return { data, loading, error, refresh };
}

export default usePolling;
