const RiskWarning = ({ trades }) => {
  const today = new Date().toDateString()
  const todayTrades = trades.filter(trade => 
    new Date(trade.date).toDateString() === today
  )
  
  const dailyRisk = todayTrades.reduce((sum, trade) => sum + trade.riskAmount, 0)
  const dailyPL = todayTrades.reduce((sum, trade) => sum + trade.pnl, 0)
  const closedTrades = trades.filter(trade => trade.status !== 'Open')
  const totalPL = closedTrades.reduce((sum, trade) => sum + trade.pnl, 0)
  
  const warnings = []
  
  if (dailyRisk > 150) {
    warnings.push('Daily risk approaching limit ($150/$200)')
  }
  
  if (dailyPL < -150) {
    warnings.push('Daily loss approaching 3% limit')
  }
  
  if (totalPL < -200) {
    warnings.push('Account drawdown approaching 4% maximum')
  }
  
  const openTrades = trades.filter(trade => trade.status === 'Open')
  if (openTrades.length > 3) {
    warnings.push('Multiple open positions increase risk exposure')
  }
  
  if (warnings.length === 0) return null

  return (
    <div className="risk-warning">
      <strong>⚠️ Risk Management Alert:</strong>
      <ul style={{ marginTop: '10px', paddingLeft: '20px' }}>
        {warnings.map((warning, index) => (
          <li key={index}>{warning}</li>
        ))}
      </ul>
    </div>
  )
}

export default RiskWarning