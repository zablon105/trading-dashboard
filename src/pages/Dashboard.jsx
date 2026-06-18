import { useState, useEffect, useCallback } from 'react'
import { getTrades, getTradeSummary } from '../services/api'
import SummaryCards from '../components/SummaryCards'
import TradesTable from '../components/TradesTable'
import { RefreshCw } from 'lucide-react'

const Dashboard = () => {
  const [trades, setTrades] = useState([])
  const [summary, setSummary] = useState({
    total_trades: 0, open_trades: 0, closed_trades: 0,
    total_profit: 0, winning_trades: 0, losing_trades: 0,
  })
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState(null)

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      const [tradesRes, summaryRes] = await Promise.all([
        getTrades(),
        getTradeSummary(),
      ])
      setTrades(tradesRes.data)
      setSummary(summaryRes.data)
      setLastUpdated(new Date().toLocaleTimeString())
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }, [])

 useEffect(() => {
    fetchData() // eslint-disable-line react-hooks/exhaustive-deps
    const interval = setInterval(fetchData, 30000)
    return () => clearInterval(interval)
}, [fetchData])



  return (
    <div style={{ padding: '24px', maxWidth: '1400px', margin: '0 auto' }}>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#e2e8f0' }}>
            📈 Trading Dashboard
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '14px', marginTop: '4px' }}>
            Live trading performance — auto refreshes every 30s
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {lastUpdated && (
            <span style={{ fontSize: '13px', color: '#94a3b8' }}>
              Updated: {lastUpdated}
            </span>
          )}
          <button
            onClick={fetchData}
            disabled={loading}
            style={{
              background: '#6366f1', color: 'white', border: 'none',
              borderRadius: '8px', padding: '10px 18px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px',
              opacity: loading ? 0.7 : 1,
            }}
          >
            <RefreshCw size={16} />
            {loading ? 'Loading...' : 'Refresh'}
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <SummaryCards summary={summary} />

      {/* Trades Table */}
      <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#e2e8f0' }}>
          Trade History
        </h2>
        <span style={{ fontSize: '13px', color: '#94a3b8' }}>
          {trades.length} total trades
        </span>
      </div>
      <TradesTable trades={trades} />

    </div>
  )
}

export default Dashboard