import { useState, useEffect, useCallback } from 'react'
import { getTrades, getTradeSummary, getTradeAnalytics, getAccountSnapshot } from '../services/api'
import MetricsBar from '../components/MetricsBar'
import EquityCurve from '../components/EquityCurve'
import ProfitBySymbol from '../components/ProfitBySymbol'
import WinRateDonut from '../components/WinRateDonut'
import TradesTable from '../components/TradesTable'
import BalanceCard from '../components/BalanceCard'
import { RefreshCw, Activity } from 'lucide-react'
import { colors, fonts } from '../theme'

const emptySummary = {
  total_trades: 0, open_trades: 0, closed_trades: 0,
  total_profit: 0, winning_trades: 0, losing_trades: 0,
}

const emptyAnalytics = {
  equity_curve: [], profit_by_symbol: [], daily_pnl: [],
  win_rate: 0, avg_win: 0, avg_loss: 0, profit_factor: 0,
  max_drawdown: 0, total_wins: 0, total_losses: 0,
}

const emptyAccount = { balance: 0, equity: 0, environment: 'demo' }

const Dashboard = () => {
  const [trades, setTrades] = useState([])
  const [summary, setSummary] = useState(emptySummary)
  const [analytics, setAnalytics] = useState(emptyAnalytics)
  const [account, setAccount] = useState(emptyAccount)
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState(null)

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      const [tradesRes, summaryRes, analyticsRes, accountRes] = await Promise.all([
        getTrades(),
        getTradeSummary(),
        getTradeAnalytics(),
        getAccountSnapshot(),
      ])
      setTrades(tradesRes.data)
      setSummary(summaryRes.data)
      setAnalytics(analyticsRes.data)
      setAccount(accountRes.data)
      setLastUpdated(new Date().toLocaleTimeString())
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, 30000)
    return () => clearInterval(interval)
  }, [fetchData])

  return (
    <div style={{ minHeight: '100vh', background: colors.bg, fontFamily: fonts.sans }}>
      <div style={{ maxWidth: '1500px', margin: '0 auto', padding: '20px' }}>

        {/* Header */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          marginBottom: '16px', paddingBottom: '14px', borderBottom: `1px solid ${colors.border}`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Activity size={20} color={colors.blue} />
            <div>
              <h1 style={{ fontSize: '16px', fontWeight: '700', color: colors.text, fontFamily: fonts.mono, letterSpacing: '0.02em' }}>
                TRADING TERMINAL
              </h1>
              <p style={{ color: colors.textMuted, fontSize: '11px', fontFamily: fonts.mono, marginTop: '2px' }}>
                LIVE FEED · AUTO-REFRESH 30S
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <BalanceCard account={account} />
            {lastUpdated && (
              <span style={{ fontSize: '11px', color: colors.textMuted, fontFamily: fonts.mono }}>
                {lastUpdated}
              </span>
            )}
            <button
              onClick={fetchData}
              disabled={loading}
              style={{
                background: colors.panel, color: colors.text, border: `1px solid ${colors.borderBright}`,
                borderRadius: '4px', padding: '6px 14px', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px',
                fontFamily: fonts.mono, opacity: loading ? 0.6 : 1, textTransform: 'uppercase',
              }}
            >
              <RefreshCw size={12} style={{ animation: loading ? 'spin 1s linear infinite' : 'none' }} />
              Refresh
            </button>
          </div>
        </div>

        {/* Metrics Bar */}
        <MetricsBar summary={summary} analytics={analytics} />

        {/* Charts Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '12px', marginBottom: '12px' }}>
          <EquityCurve data={analytics.equity_curve} />
          <WinRateDonut wins={analytics.total_wins} losses={analytics.total_losses} winRate={analytics.win_rate} />
        </div>

        <div style={{ marginBottom: '12px' }}>
          <ProfitBySymbol data={analytics.profit_by_symbol} />
        </div>

        {/* Trades Table */}
        <TradesTable trades={trades} />

      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        body { background: ${colors.bg}; }
      `}</style>
    </div>
  )
}

export default Dashboard