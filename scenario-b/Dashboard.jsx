import React, { useState, useEffect } from 'react';
import usePolling from '../hooks/usePolling';
import { fetchAnalytics } from '../api/analyticsApi';

function Dashboard() {
  const [dateRange, setDateRange] = useState('7d');
  const { data, loading, error, refresh } = usePolling(
    () => fetchAnalytics(dateRange),
    30000
  );
  const [previousData, setPreviousData] = useState(null);

  useEffect(() => {
    window.addEventListener('focus', refresh);
  }, []);

  const handleDateChange = (range) => {
    setDateRange(range);
  };

  const percentChange = (current, previous) => {
    if (!previous) return 0;
    return ((current - previous) / previous) * 100;
  };

  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="dashboard">
      <div className="controls">
        <select value={dateRange} onChange={e => handleDateChange(e.target.value)}>
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 90 days</option>
        </select>
        <button onClick={refresh} disabled={loading}>
          {loading ? 'Loading...' : 'Refresh'}
        </button>
      </div>

      {data && (
        <div className="metrics">
          <div className="metric-card">
            <h3>Total Revenue</h3>
            <p className="value">₹{data.revenue.toLocaleString()}</p>
            <span className={percentChange(data.revenue, previousData?.revenue) >= 0 ? 'positive' : 'negative'}>
              {percentChange(data.revenue, previousData?.revenue).toFixed(1)}%
            </span>
          </div>
          <div className="metric-card">
            <h3>Active Users</h3>
            <p className="value">{data.activeUsers.toLocaleString()}</p>
          </div>
          <div className="metric-card">
            <h3>Conversion Rate</h3>
            <p className="value">{data.conversions / data.visitors * 100}%</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
