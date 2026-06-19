import { colors, fonts } from '../theme'

const BalanceCard = ({ account }) => {
  const balance = parseFloat(account.balance) || 0
  const equity = parseFloat(account.equity) || 0
  const diff = equity - balance
  const diffColor = diff > 0 ? colors.green : diff < 0 ? colors.red : colors.textMuted

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '24px',
      background: colors.panel,
      border: `1px solid ${colors.border}`,
      borderRadius: '4px',
      padding: '10px 18px',
      fontFamily: fonts.mono,
    }}>
      <div>
        <div style={{ fontSize: '10px', color: colors.textMuted, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          Balance
        </div>
        <div style={{ fontSize: '16px', fontWeight: 700, color: colors.text }}>
          ${balance.toFixed(2)}
        </div>
      </div>
      <div>
        <div style={{ fontSize: '10px', color: colors.textMuted, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          Equity
        </div>
        <div style={{ fontSize: '16px', fontWeight: 700, color: diffColor }}>
          ${equity.toFixed(2)}
        </div>
      </div>
      <span style={{
        background: account.environment === 'live' ? colors.redDim : colors.amberDim,
        color: account.environment === 'live' ? colors.red : colors.amber,
        padding: '3px 10px',
        borderRadius: '3px',
        fontSize: '10px',
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
      }}>
        {account.environment || 'demo'}
      </span>
    </div>
  )
}

export default BalanceCard