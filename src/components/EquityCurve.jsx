import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'
import { colors, fonts } from '../theme'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  const data = payload[0].payload
  return (
    <div style={{
      background: colors.panelLight,
      border: `1px solid ${colors.borderBright}`,
      borderRadius: '4px',
      padding: '8px 12px',
      fontFamily: fonts.mono,
      fontSize: '12px',
    }}>
      <div style={{ color: colors.textDim, marginBottom: '4px' }}>{label}</div>
      <div style={{ color: colors.text }}>
        Equity: <span style={{ color: colors.blue, fontWeight: 600 }}>${data.cumulative_profit}</span>
      </div>
      <div style={{ color: data.trade_profit >= 0 ? colors.green : colors.red }}>
        Trade: {data.trade_profit >= 0 ? '+' : ''}{data.trade_profit} (#{data.ticket})
      </div>
    </div>
  )
}

const EquityCurve = ({ data }) => {
  const isEmpty = !data || data.length === 0

  return (
    <div style={{
      background: colors.panel,
      border: `1px solid ${colors.border}`,
      borderRadius: '4px',
      padding: '16px',
      height: '320px',
    }}>
      <div style={{
        fontSize: '11px',
        color: colors.textDim,
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        fontFamily: fonts.mono,
        marginBottom: '12px',
      }}>
        Equity Curve
      </div>

      {isEmpty ? (
        <div style={{
          height: '250px', display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: colors.textMuted, fontFamily: fonts.mono, fontSize: '13px',
        }}>
          No closed trades yet — equity curve builds as trades close
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="equityGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={colors.blue} stopOpacity={0.35} />
                <stop offset="100%" stopColor={colors.blue} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="2 4" stroke={colors.border} vertical={false} />
            <XAxis
              dataKey="date"
              tick={{ fill: colors.textMuted, fontSize: 10, fontFamily: fonts.mono }}
              axisLine={{ stroke: colors.border }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: colors.textMuted, fontSize: 10, fontFamily: fonts.mono }}
              axisLine={{ stroke: colors.border }}
              tickLine={false}
              width={55}
            />
            <ReferenceLine y={0} stroke={colors.borderBright} strokeDasharray="2 2" />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="cumulative_profit"
              stroke={colors.blue}
              strokeWidth={2}
              fill="url(#equityGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}

export default EquityCurve