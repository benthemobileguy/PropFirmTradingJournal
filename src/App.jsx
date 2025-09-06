import { useState, useEffect } from 'react'
import './App.css'
import Dashboard from './components/Dashboard'
import TradeForm from './components/TradeForm'
import TradeHistory from './components/TradeHistory'
import PerformanceAnalysis from './components/PerformanceAnalysis'
import RiskWarning from './components/RiskWarning'
import AccountSettings from './components/AccountSettings'

function App() {
  const [trades, setTrades] = useState([])
  const [accountSettings, setAccountSettings] = useState({
    startingBalance: 5000,
    accountType: 'FundedNext $5K Stellar Lite',
    phase1Percentage: 8,
    phase1Target: 400,
    maxTradeRisk: 50,
    dailyRiskLimit: 200
  })

  useEffect(() => {
    const savedTrades = localStorage.getItem('propTrades')
    const savedSettings = localStorage.getItem('accountSettings')
    
    if (savedTrades) {
      setTrades(JSON.parse(savedTrades))
    }
    
    if (savedSettings) {
      setAccountSettings(JSON.parse(savedSettings))
    }
  }, [])

  const addTrade = (trade) => {
    if (parseFloat(trade.riskAmount) > accountSettings.maxTradeRisk) {
      alert(`Risk amount cannot exceed $${accountSettings.maxTradeRisk} per trade`)
      return
    }

    const newTrade = {
      ...trade,
      id: Date.now(),
      status: 'Open',
      exitPrice: null,
      pnl: 0,
      timestamp: Date.now()
    }
    
    const updatedTrades = [...trades, newTrade]
    setTrades(updatedTrades)
    localStorage.setItem('propTrades', JSON.stringify(updatedTrades))
  }

  const closeTrade = (result) => {
    const openTrades = trades.filter(t => t.status === 'Open')
    if (openTrades.length === 0) {
      alert('No open trades to close')
      return
    }

    const lastTrade = openTrades[openTrades.length - 1]
    const updatedTrades = trades.map(trade => {
      if (trade.id === lastTrade.id) {
        if (result === 'win') {
          const reward = trade.takeProfit ? 
            Math.abs(trade.takeProfit - trade.entryPrice) * trade.positionSize * 100000 :
            trade.riskAmount * 2.5
          return {
            ...trade,
            pnl: reward,
            exitPrice: trade.takeProfit || (trade.direction === 'Long' ? trade.entryPrice + 0.00625 : trade.entryPrice - 0.00625),
            status: 'Win'
          }
        } else {
          return {
            ...trade,
            pnl: -trade.riskAmount,
            exitPrice: trade.stopLoss,
            status: 'Loss'
          }
        }
      }
      return trade
    })
    
    setTrades(updatedTrades)
    localStorage.setItem('propTrades', JSON.stringify(updatedTrades))
  }

  const resetAccount = () => {
    if (confirm('Are you sure you want to reset all data? This cannot be undone.')) {
      setTrades([])
      localStorage.removeItem('propTrades')
    }
  }

  const updateAccountSettings = (newSettings) => {
    setAccountSettings(newSettings)
    localStorage.setItem('accountSettings', JSON.stringify(newSettings))
  }

  const exportData = () => {
    const dataStr = JSON.stringify(trades, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'prop-firm-trades.json'
    link.click()
  }

  return (
    <div className="container">
      <div className="header">
        <h1>Prop Firm Trading Journal</h1>
        <p>{accountSettings.accountType} Performance Tracker</p>
      </div>

      <AccountSettings 
        accountSettings={accountSettings} 
        onUpdateSettings={updateAccountSettings}
      />

      <Dashboard trades={trades} accountSettings={accountSettings} />
      
      <div className="section">
        <h2>Log New Trade</h2>
        <TradeForm onAddTrade={addTrade} onCloseTrade={closeTrade} maxRisk={accountSettings.maxTradeRisk} />
      </div>

      <RiskWarning trades={trades} accountSettings={accountSettings} />
      
      <div className="section">
        <h2>Trade History</h2>
        <TradeHistory trades={trades} />
      </div>

      <div className="section">
        <h2>Performance Analysis</h2>
        <PerformanceAnalysis trades={trades} accountSettings={accountSettings} />
      </div>

      <div className="section">
        <h2>Quick Actions</h2>
        <button className="btn" onClick={exportData}>Export Data</button>
        <button className="btn" onClick={resetAccount}>Reset Trades</button>
      </div>
    </div>
  )
}

export default App
