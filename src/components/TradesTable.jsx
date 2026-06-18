const statusColor = (status) => status === 'OPEN' ? '#f59e0b' : '#10b981'
const directionColor = (dir) => dir === 'BUY' ? '#10b981' : '#ef4444'
const profitColor = (profit) => {
  if (profit === null) return '#94a3b8'
  return profit >= 0 ? '#10b981' : '#ef4444'
}

const TradesTable = ({ trades }) => {
  if (trades.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '60px', color: '#94a3b8', background: '#1a1d2e', borderRadius: '12px', border: '1px solid #2d3154' }}>
        <p style={{ fontSize: '18px' }}>No trades yet</p>
        <p style={{ fontSize: '14px', marginTop: '8px' }}>Trades from your MQL5 bot will appear here</p>
      </div>
    )
  }

  return (
    <div style={{ background: '#1a1d2e', borderRadius: '12px', border: '1px solid #2d3154', overflow: 'hidden' }}>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#0f1117', borderBottom: '1px solid #2d3154' }}>
              {['Ticket', 'Symbol', 'Direction', 'Lot Size', 'Open Price', 'Close Price', 'Profit', 'Status', 'Open Time'].map(h => (
                <th key={h} style={{ padding: '14px 16px', textAlign: 'left', fontSize: '12px', color: '#94a3b8', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {trades.map((trade, index) => (
              <tr key={trade.id} style={{ borderBottom: '1px solid #2d3154', background: index % 2 === 0 ? 'transparent' : '#161929' }}>
                <td style={{ padding: '14px 16px', fontSize: '14px', color: '#e2e8f0' }}>#{trade.ticket}</td>
                <td style={{ padding: '14px 16px', fontSize: '14px', fontWeight: '600', color: '#6366f1' }}>{trade.symbol}</td>
                <td style={{ padding: '14px 16px' }}>
                  <span style={{ color: directionColor(trade.direction), fontWeight: '600', fontSize: '13px' }}>
                    {trade.direction}
                  </span>
                </td>
                <td style={{ padding: '14px 16px', fontSize: '14px', color: '#e2e8f0' }}>{trade.lot_size}</td>
                <td style={{ padding: '14px 16px', fontSize: '14px', color: '#e2e8f0' }}>{trade.open_price}</td>
                <td style={{ padding: '14px 16px', fontSize: '14px', color: '#e2e8f0' }}>{trade.close_price ?? '—'}</td>
                <td style={{ padding: '14px 16px', fontSize: '14px', fontWeight: '600', color: profitColor(trade.profit) }}>
                  {trade.profit !== null ? `$${trade.profit}` : '—'}
                </td>
                <td style={{ padding: '14px 16px' }}>
                  <span style={{ background: statusColor(trade.status) + '22', color: statusColor(trade.status), padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>
                    {trade.status}
                  </span>
                </td>
                <td style={{ padding: '14px 16px', fontSize: '13px', color: '#94a3b8' }}>
                  {new Date(trade.open_time).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default TradesTable