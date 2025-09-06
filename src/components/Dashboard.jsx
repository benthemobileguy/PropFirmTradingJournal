const Dashboard = ({ trades, accountSettings }) => {
  const closedTrades = trades.filter(trade => trade.status !== 'Open')
  const winningTrades = closedTrades.filter(trade => trade.pnl > 0)
  const losingTrades = closedTrades.filter(trade => trade.pnl < 0)
  
  const totalPL = closedTrades.reduce((sum, trade) => sum + trade.pnl, 0)
  const winRate = closedTrades.length > 0 ? (winningTrades.length / closedTrades.length) * 100 : 0
  
  const totalWins = winningTrades.reduce((sum, trade) => sum + trade.pnl, 0)
  const totalLosses = Math.abs(losingTrades.reduce((sum, trade) => sum + trade.pnl, 0))
  const profitFactor = totalLosses > 0 ? totalWins / totalLosses : 0
  
  const currentBalance = accountSettings.startingBalance + totalPL
  const phase1Progress = Math.min((totalPL / accountSettings.phase1Target) * 100, 100)
  
  const dailyRisk = trades
    .filter(trade => {
      const today = new Date().toDateString()
      const tradeDate = new Date(trade.date).toDateString()
      return tradeDate === today
    })
    .reduce((sum, trade) => sum + trade.riskAmount, 0)

  return (
    <div className="dashboard">
      <div className="metric-card">
        <h3>Account Balance</h3>
        <div className="value">${currentBalance.toFixed(2)}</div>
        <div className="change">Current Balance</div>
      </div>
      
      <div className="metric-card">
        <h3>Total P&L</h3>
        <div className="value" style={{ color: totalPL >= 0 ? '#28a745' : '#dc3545' }}>
          ${totalPL.toFixed(2)}
        </div>
        <div className="change">{((totalPL / accountSettings.startingBalance) * 100).toFixed(1)}% of capital</div>
      </div>
      
      <div className="metric-card">
        <h3>Win Rate</h3>
        <div className="value">{winRate.toFixed(1)}%</div>
        <div className="change">Target: 50%+</div>
      </div>
      
      <div className="metric-card">
        <h3>Profit Factor</h3>
        <div className="value">{profitFactor.toFixed(2)}</div>
        <div className="change">Target: 2.0+</div>
      </div>
      
      <div className="metric-card">
        <h3>Daily Risk Used</h3>
        <div className="value">${dailyRisk.toFixed(2)}</div>
        <div className="change">Max: ${accountSettings.dailyRiskLimit}/day</div>
      </div>
      
      <div className="metric-card">
        <h3>Phase Progress</h3>
        <div className="value">Phase 1</div>
        <div className="change">{phase1Progress.toFixed(1)}% to target</div>
      </div>
    </div>
  )
}

export default Dashboard