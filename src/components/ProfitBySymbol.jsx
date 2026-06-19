import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { colors, fonts } from '../theme'

const ProfitBySymbol = ({ data }) => {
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
        Profit by Symbol
      </div>

      {isEmpty ? (
        <div style={{
          height: '250px', display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: colors.textMuted, fontFamily: fonts.mono, fontSize: '13px',
        }}>
          No closed trades yet
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="2 4" stroke={colors.border} vertical={false} />
            <XAxis dataKey="symbol" tick={{ fill: colors.textMuted, fontSize: 10, fontFamily: fonts.mono }} axisLine={{ stroke: colors.border }} tickLine={false} />
            <YAxis tick={{ fill: colors.textMuted, fontSize: 10, fontFamily: fonts.mono }} axisLine={{ stroke: colors.border }} tickLine={false} width={55} />
            <Tooltip
              contentStyle={{ background: colors.panelLight, border: `1px solid ${colors.borderBright}`, borderRadius: '4px', fontFamily: fonts.mono, fontSize: '12px' }}
              labelStyle={{ color: colors.textDim }}
            />
            <Bar dataKey="profit" radius={[2, 2, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={index} fill={entry.profit >= 0 ? colors.green : colors.red} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}

export default ProfitBySymbol