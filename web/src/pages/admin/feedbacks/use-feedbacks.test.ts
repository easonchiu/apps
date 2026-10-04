// @vitest-environment happy-dom
import { act, cleanup, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useFeedbacks } from './use-feedbacks';

const fetchMock = vi.fn<typeof fetch>();
const unauthorized = vi.fn();

/** Keeps a request pending so tests can resolve responses in a different order. */
function deferredResponse() {
  let resolve!: (response: Response) => void;
  const promise = new Promise<Response>((done) => { resolve = done; });
  return { promise, resolve };
}

/** Creates a successful API response with a distinct page identity. */
function feedbackResponse(id: string) {
  return new Response(JSON.stringify({ data: [{ id }], total: 1 }), { status: 200 });
}

beforeEach(() => {
  localStorage.setItem('admin_token', 'test-token');
  fetchMock.mockReset();
  unauthorized.mockReset();
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.unstubAllGlobals();
});

describe('useFeedbacks', () => {
  it('loads authenticated feedback and finishes the loading state', async () => {
    fetchMock.mockResolvedValue(feedbackResponse('first'));
    const { result } = renderHook(() => useFeedbacks('/wwwapi/admin/feedbacks?page=1', unauthorized));
    expect(result.current.loading).toBe(true);
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.feedbacks[0].id).toBe('first');
    expect(result.current.total).toBe(1);
    expect(fetchMock).toHaveBeenCalledWith('/wwwapi/admin/feedbacks?page=1', expect.objectContaining({
      headers: { Authorization: 'Bearer test-token' },
    }));
  });

  it('aborts the previous query and ignores a late response', async () => {
    const oldRequest = deferredResponse();
    const newRequest = deferredResponse();
    fetchMock.mockImplementationOnce(() => oldRequest.promise).mockImplementationOnce(() => newRequest.promise);
    const { result, rerender } = renderHook(({ url }) => useFeedbacks(url, unauthorized), {
      initialProps: { url: '/wwwapi/admin/feedbacks?page=1' },
    });
    const oldSignal = fetchMock.mock.calls[0][1]?.signal;
    rerender({ url: '/wwwapi/admin/feedbacks?page=2' });
    expect(oldSignal?.aborted).toBe(true);
    await act(async () => { newRequest.resolve(feedbackResponse('new')); });
    await waitFor(() => expect(result.current.feedbacks[0]?.id).toBe('new'));
    await act(async () => { oldRequest.resolve(feedbackResponse('old')); });
    expect(result.current.feedbacks[0].id).toBe('new');
    expect(result.current.error).toBe('');
  });

  it('refreshes the same query after a successful mutation', async () => {
    fetchMock.mockResolvedValueOnce(feedbackResponse('before')).mockResolvedValueOnce(feedbackResponse('after'));
    const { result } = renderHook(() => useFeedbacks('/wwwapi/admin/feedbacks', unauthorized));
    await waitFor(() => expect(result.current.feedbacks[0]?.id).toBe('before'));
    act(() => result.current.refresh());
    await waitFor(() => expect(result.current.feedbacks[0]?.id).toBe('after'));
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('redirects without making a request when authentication is missing', () => {
    localStorage.clear();
    renderHook(() => useFeedbacks('/wwwapi/admin/feedbacks', unauthorized));
    expect(unauthorized).toHaveBeenCalledOnce();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('redirects on an expired token', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 401 }));
    renderHook(() => useFeedbacks('/wwwapi/admin/feedbacks', unauthorized));
    await waitFor(() => expect(unauthorized).toHaveBeenCalledOnce());
  });

  it('finishes loading and reports a request failure', async () => {
    fetchMock.mockRejectedValue(new Error('network unavailable'));
    const { result } = renderHook(() => useFeedbacks('/wwwapi/admin/feedbacks', unauthorized));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.error).toContain('Failed to load feedbacks');
  });

  it('cancels an active request on unmount', () => {
    fetchMock.mockReturnValue(deferredResponse().promise);
    const { unmount } = renderHook(() => useFeedbacks('/wwwapi/admin/feedbacks', unauthorized));
    const signal = fetchMock.mock.calls[0][1]?.signal;
    unmount();
    expect(signal?.aborted).toBe(true);
  });
});
