import { useEffect, useState } from 'react';

export function useFetch(fetcher) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!fetcher) return;
    let active = true;
    setLoading(true);
    fetcher()
      .then((res) => {
        if (active) setData(res.data ?? res);
      })
      .catch((err) => {
        if (active) setError(err);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetcher]);

  return { data, loading, error };
}
