const TradeHistory = ({ trades }) => {
  const calculateRiskReward = (trade) => {
    if (!trade.takeProfit || !trade.entryPrice || !trade.stopLoss) return 'N/A'
    
    const risk = Math.abs(trade.entryPrice - trade.stopLoss)
    const reward = Math.abs(trade.takeProfit - trade.entryPrice)
    
    return (reward / risk).toFixed(2)
  }

  if (trades.length === 0) {
    return (
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Pair</th>
            <th>Direction</th>
            <th>Entry</th>
            <th>Exit</th>
            <th>Risk</th>
            <th>Reward</th>
            <th>R:R</th>
            <th>P&L</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colSpan="10" style={{ textAlign: 'center', color: '#666', padding: '40px' }}>
              No trades logged yet. Start by adding your first trade above.
            </td>
          </tr>
        </tbody>
      </table>
    )
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Pair</th>
          <th>Direction</th>
          <th>Entry</th>
          <th>Exit</th>
          <th>Risk</th>
          <th>Reward</th>
          <th>R:R</th>
          <th>P&L</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {trades.map((trade) => (
          <tr key={trade.id}>
            <td>{new Date(trade.date).toLocaleDateString()}</td>
            <td>{trade.pair}</td>
            <td>{trade.direction}</td>
            <td>{trade.entryPrice?.toFixed(5) || 'N/A'}</td>
            <td>{trade.exitPrice?.toFixed(5) || 'Open'}</td>
            <td>${trade.riskAmount?.toFixed(2)}</td>
            <td>{trade.takeProfit?.toFixed(5) || 'N/A'}</td>
            <td>{calculateRiskReward(trade)}</td>
            <td className={trade.pnl > 0 ? 'profit' : trade.pnl < 0 ? 'loss' : ''}>
              ${trade.pnl.toFixed(2)}
            </td>
            <td>
              <span className={
                trade.status === 'Win' ? 'profit' : 
                trade.status === 'Loss' ? 'loss' : ''
              }>
                {trade.status}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default TradeHistory