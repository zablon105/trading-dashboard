import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
import { colors, fonts } from '../theme'

const WinRateDonut = ({ wins, losses, winRate }) => {
  const total = wins + losses
  const data = total > 0 ? [
    { name: 'Wins', value: wins },
    { name: 'Losses', value: losses },
  ] : [{ name: 'No data', value: 1 }]

  return (
    <div style={{
      background: colors.panel,
      border: `1px solid ${colors.border}`,
      borderRadius: '4px',
      padding: '16px',
      height: '320px',
      display: 'flex',
      flexDirection: 'column',
    }}>
      <div style={{
        fontSize: '11px',
        color: colors.textDim,
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        fontFamily: fonts.mono,
        marginBottom: '12px',
      }}>
        Win / Loss Ratio
      </div>

      <div style={{ position: 'relative', flex: 1 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              innerRadius={65}
              outerRadius={95}
              startAngle={90}
              endAngle={-270}
              stroke="none"
            >
              {total > 0 ? (
                <>
                  <Cell fill={colors.green} />
                  <Cell fill={colors.red} />
                </>
              ) : (
                <Cell fill={colors.border} />
              )}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          textAlign: 'center',
        }}>
          <div style={{ fontSize: '28px', fontWeight: '700', color: colors.text, fontFamily: fonts.mono }}>
            {winRate}%
          </div>
          <div style={{ fontSize: '10px', color: colors.textMuted, fontFamily: fonts.mono, textTransform: 'uppercase' }}>
            Win Rate
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '8px', fontFamily: fonts.mono, fontSize: '12px' }}>
        <span style={{ color: colors.green }}>● {wins} Wins</span>
        <span style={{ color: colors.red }}>● {losses} Losses</span>
      </div>
    </div>
  )
}

export default WinRateDonut