import { colors, fonts } from '../theme'

const MetricCell = ({ label, value, valueColor, sub }) => (
  <div style={{
    flex: 1,
    minWidth: '130px',
    padding: '10px 16px',
    borderRight: `1px solid ${colors.border}`,
  }}>
    <div style={{
      fontSize: '10px',
      color: colors.textMuted,
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      fontFamily: fonts.mono,
      marginBottom: '4px',
    }}>
      {label}
    </div>
    <div style={{
      fontSize: '18px',
      fontWeight: '600',
      color: valueColor || colors.text,
      fontFamily: fonts.mono,
      lineHeight: 1,
    }}>
      {value}
    </div>
    {sub && (
      <div style={{ fontSize: '10px', color: colors.textMuted, marginTop: '3px', fontFamily: fonts.mono }}>
        {sub}
      </div>
    )}
  </div>
)

const MetricsBar = ({ summary, analytics }) => {
  const totalProfit = parseFloat(summary.total_profit) || 0
  const profitColor = totalProfit > 0 ? colors.green : totalProfit < 0 ? colors.red : colors.text

  return (
    <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      background: colors.panel,
      border: `1px solid ${colors.border}`,
      borderRadius: '4px',
      overflow: 'hidden',
      marginBottom: '12px',
    }}>
      <MetricCell label="Total P&L" value={`$${totalProfit.toFixed(2)}`} valueColor={profitColor} />
      <MetricCell label="Win Rate" value={`${analytics.win_rate}%`} valueColor={analytics.win_rate >= 50 ? colors.green : colors.amber} />
      <MetricCell label="Profit Factor" value={analytics.profit_factor} valueColor={analytics.profit_factor >= 1.5 ? colors.green : colors.text} />
      <MetricCell label="Avg Win" value={`$${analytics.avg_win}`} valueColor={colors.green} />
      <MetricCell label="Avg Loss" value={`$${analytics.avg_loss}`} valueColor={colors.red} />
      <MetricCell label="Max Drawdown" value={`$${analytics.max_drawdown}`} valueColor={colors.red} />
      <MetricCell label="Open" value={summary.open_trades} valueColor={colors.amber} />
      <MetricCell label="Closed" value={summary.closed_trades} />
      <MetricCell label="W / L" value={`${analytics.total_wins} / ${analytics.total_losses}`} sub={`${summary.total_trades} total`} />
    </div>
  )
}

export default MetricsBar