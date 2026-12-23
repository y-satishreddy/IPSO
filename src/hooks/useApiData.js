import { useEffect, useRef, useState } from 'react';

/**
 * Reusable async data hook for backend-driven sections.
 * Uses fallbackData immediately only when endpointUrl is empty,
 * or after an API request fails (never flashing fallback data while loading).
 */
export function useApiData(endpointUrl, fetcher, fallbackData) {
  const endpoint = endpointUrl?.trim() || '';
  const hasEndpoint = Boolean(endpoint);

  const [data, setData] = useState(hasEndpoint ? null : fallbackData);
  const [isLoading, setIsLoading] = useState(hasEndpoint);
  const [error, setError] = useState(null);

  const fetcherRef = useRef(fetcher);
  const fallbackRef = useRef(fallbackData);

  useEffect(() => {
    fetcherRef.current = fetcher;
    fallbackRef.current = fallbackData;
  }, [fetcher, fallbackData]);

  useEffect(() => {
    if (!endpoint) return;

    const controller = new AbortController();

    fetcherRef
      .current(controller.signal)
      .then((result) => {
        setData(result);
        setError(null);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err);
        setData(fallbackRef.current);
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, [endpoint]);

  return { data, isLoading, error };
}
