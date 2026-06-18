import { TrendingUp, TrendingDown, Activity, DollarSign, BarChart2, AlertCircle } from 'lucide-react'

const cardStyle = {
  background: '#1a1d2e',
  borderRadius: '12px',
  padding: '20px',
  border: '1px solid #2d3154',
  flex: '1',
  minWidth: '150px',
}

const SummaryCards = ({ summary }) => {
  const cards = [
    {
      label: 'Total Trades',
      value: summary.total_trades,
      icon: <Activity size={20} color="#6366f1" />,
      color: '#6366f1',
    },
    {
      label: 'Open Trades',
      value: summary.open_trades,
      icon: <BarChart2 size={20} color="#f59e0b" />,
      color: '#f59e0b',
    },
    {
      label: 'Closed Trades',
      value: summary.closed_trades,
      icon: <AlertCircle size={20} color="#8b5cf6" />,
      color: '#8b5cf6',
    },
    {
      label: 'Total Profit',
      value: `$${summary.total_profit}`,
      icon: <DollarSign size={20} color={summary.total_profit >= 0 ? '#10b981' : '#ef4444'} />,
      color: summary.total_profit >= 0 ? '#10b981' : '#ef4444',
    },
    {
      label: 'Winning',
      value: summary.winning_trades,
      icon: <TrendingUp size={20} color="#10b981" />,
      color: '#10b981',
    },
    {
      label: 'Losing',
      value: summary.losing_trades,
      icon: <TrendingDown size={20} color="#ef4444" />,
      color: '#ef4444',
    },
  ]

  return (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '24px' }}>
      {cards.map((card) => (
        <div key={card.label} style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <span style={{ fontSize: '13px', color: '#94a3b8' }}>{card.label}</span>
            {card.icon}
          </div>
          <div style={{ fontSize: '28px', fontWeight: '700', color: card.color }}>
            {card.value}
          </div>
        </div>
      ))}
    </div>
  )
}

export default SummaryCards