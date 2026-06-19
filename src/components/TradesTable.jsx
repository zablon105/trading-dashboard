import { useState, useMemo } from 'react'
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react'
import { colors, fonts } from '../theme'

const columns = [
  { key: 'ticket', label: 'Ticket' },
  { key: 'symbol', label: 'Symbol' },
  { key: 'direction', label: 'Dir' },
  { key: 'lot_size', label: 'Lots' },
  { key: 'open_price', label: 'Open' },
  { key: 'close_price', label: 'Close' },
  { key: 'profit', label: 'P&L' },
  { key: 'status', label: 'Status' },
  { key: 'open_time', label: 'Open Time' },
]

const TradesTable = ({ trades }) => {
  const [sortKey, setSortKey] = useState('open_time')
  const [sortDir, setSortDir] = useState('desc')
  const [filter, setFilter] = useState('ALL')

  const filtered = useMemo(() => {
    if (filter === 'ALL') return trades
    return trades.filter((t) => t.status === filter)
  }, [trades, filter])

  const sorted = useMemo(() => {
    const arr = [...filtered]
    arr.sort((a, b) => {
      let av = a[sortKey]
      let bv = b[sortKey]
      if (av === null) av = sortDir === 'asc' ? Infinity : -Infinity
      if (bv === null) bv = sortDir === 'asc' ? Infinity : -Infinity
      if (typeof av === 'string' && !isNaN(parseFloat(av))) av = parseFloat(av)
      if (typeof bv === 'string' && !isNaN(parseFloat(bv))) bv = parseFloat(bv)
      if (av < bv) return sortDir === 'asc' ? -1 : 1
      if (av > bv) return sortDir === 'asc' ? 1 : -1
      return 0
    })
    return arr
  }, [filtered, sortKey, sortDir])

  const toggleSort = (key) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortDir('desc')
    }
  }

  const SortIcon = ({ colKey }) => {
    if (sortKey !== colKey) return <ArrowUpDown size={11} color={colors.textMuted} />
    return sortDir === 'asc' ? (
      <ArrowUp size={11} color={colors.blue} />
    ) : (
      <ArrowDown size={11} color={colors.blue} />
    )
  }

  const filterTabs = ['ALL', 'OPEN', 'CLOSED']

  return (
    <div style={{ background: colors.panel, border: `1px solid ${colors.border}`, borderRadius: '4px', overflow: 'hidden' }}>
      <div style={{ display: 'flex', borderBottom: `1px solid ${colors.border}`, padding: '8px 12px', gap: '4px' }}>
        {filterTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            style={{
              background: filter === tab ? colors.panelLight : 'transparent',
              color: filter === tab ? colors.text : colors.textMuted,
              border: `1px solid ${filter === tab ? colors.borderBright : 'transparent'}`,
              borderRadius: '3px',
              padding: '4px 12px',
              fontSize: '11px',
              fontFamily: fonts.mono,
              cursor: 'pointer',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            {tab}
          </button>
        ))}
        <span style={{ marginLeft: 'auto', fontSize: '11px', color: colors.textMuted, fontFamily: fonts.mono, alignSelf: 'center' }}>
          {sorted.length} rows
        </span>
      </div>

      {sorted.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '50px', color: colors.textMuted, fontFamily: fonts.mono, fontSize: '13px' }}>
          No trades match this filter
        </div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: fonts.mono }}>
            <thead>
              <tr style={{ background: colors.bg, borderBottom: `1px solid ${colors.border}` }}>
                {columns.map((col) => (
                  <th
                    key={col.key}
                    onClick={() => toggleSort(col.key)}
                    style={{
                      padding: '8px 14px',
                      textAlign: 'left',
                      fontSize: '10px',
                      color: colors.textMuted,
                      fontWeight: '600',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      cursor: 'pointer',
                      userSelect: 'none',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      {col.label} <SortIcon colKey={col.key} />
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sorted.map((trade, i) => {
                const profit = trade.profit !== null ? parseFloat(trade.profit) : null
                const profitColor = profit === null ? colors.textMuted : profit >= 0 ? colors.green : colors.red
                return (
                  <tr
                    key={trade.id}
                    style={{
                      borderBottom: `1px solid ${colors.border}`,
                      background: i % 2 === 0 ? 'transparent' : colors.panelLight + '55',
                    }}
                  >
                    <td style={{ padding: '8px 14px', fontSize: '12px', color: colors.text }}>#{trade.ticket}</td>
                    <td style={{ padding: '8px 14px', fontSize: '12px', color: colors.blue, fontWeight: 600 }}>{trade.symbol}</td>
                    <td
                      style={{
                        padding: '8px 14px',
                        fontSize: '11px',
                        fontWeight: 700,
                        color: trade.direction === 'BUY' ? colors.green : colors.red,
                      }}
                    >
                      {trade.direction}
                    </td>
                    <td style={{ padding: '8px 14px', fontSize: '12px', color: colors.textDim }}>{trade.lot_size}</td>
                    <td style={{ padding: '8px 14px', fontSize: '12px', color: colors.textDim }}>{trade.open_price}</td>
                    <td style={{ padding: '8px 14px', fontSize: '12px', color: colors.textDim }}>{trade.close_price ?? '—'}</td>
                    <td style={{ padding: '8px 14px', fontSize: '12px', fontWeight: 700, color: profitColor }}>
                      {profit !== null ? `${profit >= 0 ? '+' : ''}$${profit.toFixed(2)}` : '—'}
                    </td>
                    <td style={{ padding: '8px 14px' }}>
                      <span
                        style={{
                          background: trade.status === 'OPEN' ? colors.amberDim : colors.greenDim,
                          color: trade.status === 'OPEN' ? colors.amber : colors.green,
                          padding: '2px 8px',
                          borderRadius: '3px',
                          fontSize: '10px',
                          fontWeight: 700,
                          letterSpacing: '0.05em',
                        }}
                      >
                        {trade.status}
                      </span>
                    </td>
                    <td style={{ padding: '8px 14px', fontSize: '11px', color: colors.textMuted }}>
                      {new Date(trade.open_time).toLocaleString()}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default TradesTable