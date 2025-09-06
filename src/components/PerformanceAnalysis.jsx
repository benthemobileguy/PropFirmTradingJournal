import { useState } from 'react'

const PerformanceAnalysis = ({ trades }) => {
  const [dailyNotes, setDailyNotes] = useState(
    localStorage.getItem('dailyNotes') || ''
  )

  const closedTrades = trades.filter(trade => trade.status !== 'Open')
  const winningTrades = closedTrades.filter(trade => trade.pnl > 0)
  const losingTrades = closedTrades.filter(trade => trade.pnl < 0)
  
  const totalPL = closedTrades.reduce((sum, trade) => sum + trade.pnl, 0)
  const phase1Target = 400
  const phase1Progress = Math.min((totalPL / phase1Target) * 100, 100)
  
  const today = new Date().toDateString()
  const todayTrades = trades.filter(trade => 
    new Date(trade.date).toDateString() === today
  )
  
  const dailyPL = todayTrades.reduce((sum, trade) => sum + trade.pnl, 0)
  const dailyRisk = todayTrades.reduce((sum, trade) => sum + trade.riskAmount, 0)
  const dailyRiskPercent = (dailyRisk / 200) * 100
  
  const largestWin = winningTrades.length > 0 ? 
    Math.max(...winningTrades.map(t => t.pnl)) : 0
  const largestLoss = losingTrades.length > 0 ? 
    Math.min(...losingTrades.map(t => t.pnl)) : 0
  const avgWin = winningTrades.length > 0 ? 
    winningTrades.reduce((sum, t) => sum + t.pnl, 0) / winningTrades.length : 0
  const avgLoss = losingTrades.length > 0 ? 
    losingTrades.reduce((sum, t) => sum + t.pnl, 0) / losingTrades.length : 0

  const saveDailyNotes = () => {
    localStorage.setItem('dailyNotes', dailyNotes)
    alert('Notes saved successfully!')
  }

  return (
    <div className="analysis-grid">
      <div className="analysis-card">
        <h3>Phase 1 Progress</h3>
        <p>Target: $400 (8% profit)</p>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${phase1Progress}%` }}
          />
        </div>
        <p>${totalPL.toFixed(2)} of $400 ({phase1Progress.toFixed(1)}%)</p>
      </div>
      
      <div className="analysis-card">
        <h3>Daily Performance</h3>
        <p>Today's P&L: <span className={dailyPL >= 0 ? 'profit' : 'loss'}>
          ${dailyPL.toFixed(2)}
        </span></p>
        <p>Daily Risk Used: {dailyRiskPercent.toFixed(1)}%</p>
        <p>Trades Today: {todayTrades.length}</p>
        <p>Max Daily Loss: $200 (4%)</p>
      </div>
      
      <div className="analysis-card">
        <h3>Risk Metrics</h3>
        <p>Largest Win: <span className="profit">${largestWin.toFixed(2)}</span></p>
        <p>Largest Loss: <span className="loss">${largestLoss.toFixed(2)}</span></p>
        <p>Average Win: <span className="profit">${avgWin.toFixed(2)}</span></p>
        <p>Average Loss: <span className="loss">${avgLoss.toFixed(2)}</span></p>
      </div>
      
      <div className="analysis-card">
        <h3>Trading Notes</h3>
        <textarea
          value={dailyNotes}
          onChange={(e) => setDailyNotes(e.target.value)}
          rows="4"
          placeholder="What did you learn today? What can you improve tomorrow?"
        />
        <button 
          className="btn" 
          onClick={saveDailyNotes}
          style={{ marginTop: '10px' }}
        >
          Save Notes
        </button>
      </div>
    </div>
  )
}

export default PerformanceAnalysis