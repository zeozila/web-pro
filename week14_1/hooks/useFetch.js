// hooks/useFetch.js — TODO 1: one reusable hook for every fetch on the page
// returns { data, loading, error } and cancels the request if the url changes
function useFetch(url) {
  const [data, setData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    if (!url) return;
    const controller = new AbortController();

    // the effect itself can't be async, so I use an inner async function
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(url, { signal: controller.signal });
        if (res.status === 403 || res.status === 429) {
          throw new Error('GitHub rate limit reached (60 requests per hour). Try again later.');
        }
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setData(await res.json());
      } catch (e) {
        if (e.name !== 'AbortError') setError(e.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    load();
    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}
