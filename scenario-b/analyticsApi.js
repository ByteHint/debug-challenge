let currentController = null;

export async function fetchAnalytics(dateRange) {
  currentController = new AbortController();

  const response = await fetch(`/api/analytics?range=${dateRange}`, {
    signal: currentController.signal,
  });

  if (!response.ok) {
    throw new Error('Failed to fetch analytics');
  }

  const data = response.json();
  return data;
}

export function cancelRequest() {
  if (currentController) {
    currentController.abort();
  }
}
