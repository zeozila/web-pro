import { useState, useEffect } from 'react';

// TODO 1: one reusable hook for every fetch: returns { data, loading, error }
// and aborts the old request when the url changes or the component unmounts
export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) return;
    const ctrl = new AbortController();
    setLoading(true);
    setError(null);

    fetch(url, { signal: ctrl.signal })
      .then(res => {
        if (res.status === 403 || res.status === 429) {
          throw new Error('GitHub rate limit reached (60 requests per hour). Try again later.');
        }
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(d => { setData(d); setLoading(false); })
      .catch(e => {
        if (e.name !== 'AbortError') { setError(e.message); setLoading(false); }
      });

    return () => ctrl.abort();
  }, [url]);

  return { data, loading, error };
}
