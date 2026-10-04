import { useCallback, useEffect, useState } from 'react';

export interface Feedback {
  id: string;
  email: string;
  content: string;
  app: string;
  status: string;
  created_at: string;
}

interface FeedbackResponse {
  data: Feedback[];
  total: number;
}

interface FeedbackResult extends FeedbackResponse {
  requestKey: string;
  error: string;
}

/** Loads one feedback page, cancelling obsolete requests when filters change or the page unmounts. */
export function useFeedbacks(requestURL: string, onUnauthorized: () => void) {
  const [revision, setRevision] = useState(0);
  const [result, setResult] = useState<FeedbackResult | null>(null);
  const requestKey = `${revision}:${requestURL}`;
  const currentResult = result?.requestKey === requestKey ? result : null;

  useEffect(() => {
    const controller = new AbortController();
    const token = localStorage.getItem('admin_token');
    if (!token) {
      onUnauthorized();
      return;
    }

    const load = async () => {
      try {
        const response = await fetch(requestURL, {
          headers: { Authorization: `Bearer ${token}` },
          signal: controller.signal,
        });
        if (controller.signal.aborted) return;
        if (response.status === 401) {
          onUnauthorized();
          return;
        }
        if (!response.ok) throw new Error('Failed to fetch feedbacks');

        const data: FeedbackResponse = await response.json();
        if (!controller.signal.aborted) {
          setResult({ requestKey, data: data.data || [], total: data.total, error: '' });
        }
      } catch {
        if (!controller.signal.aborted) {
          setResult({ requestKey, data: [], total: 0, error: 'Failed to load feedbacks. Please try again.' });
        }
      }
    };

    void load();
    return () => controller.abort();
  }, [requestURL, requestKey, onUnauthorized]);

  const refresh = useCallback(() => setRevision((value) => value + 1), []);

  return {
    feedbacks: currentResult?.data ?? [],
    total: currentResult?.total ?? result?.total ?? 0,
    loading: currentResult === null,
    error: currentResult?.error ?? '',
    refresh,
  };
}
