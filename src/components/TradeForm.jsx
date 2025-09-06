import { useState } from 'react'

const TradeForm = ({ onAddTrade, onCloseTrade, maxRisk }) => {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    pair: 'EURUSD',
    direction: 'Long',
    entryPrice: '',
    stopLoss: '',
    takeProfit: '',
    positionSize: '',
    riskAmount: '',
    reason: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (parseFloat(formData.riskAmount) > maxRisk) {
      alert(`Risk amount cannot exceed $${maxRisk} per trade`)
      return
    }

    onAddTrade({
      ...formData,
      entryPrice: parseFloat(formData.entryPrice),
      stopLoss: parseFloat(formData.stopLoss),
      takeProfit: formData.takeProfit ? parseFloat(formData.takeProfit) : null,
      positionSize: parseFloat(formData.positionSize),
      riskAmount: parseFloat(formData.riskAmount)
    })

    setFormData({
      ...formData,
      entryPrice: '',
      stopLoss: '',
      takeProfit: '',
      positionSize: '',
      riskAmount: '',
      reason: ''
    })
  }

  return (
    <div className="trade-form">
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Pair</label>
            <select name="pair" value={formData.pair} onChange={handleChange}>
              <option value="EURUSD">EURUSD</option>
              <option value="GBPUSD">GBPUSD</option>
              <option value="USDCHF">USDCHF</option>
              <option value="USDJPY">USDJPY</option>
              <option value="AUDUSD">AUDUSD</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Direction</label>
            <select name="direction" value={formData.direction} onChange={handleChange}>
              <option value="Long">Long (Buy)</option>
              <option value="Short">Short (Sell)</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Entry Price</label>
            <input
              type="number"
              step="0.00001"
              name="entryPrice"
              value={formData.entryPrice}
              onChange={handleChange}
              placeholder="1.08500"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Stop Loss</label>
            <input
              type="number"
              step="0.00001"
              name="stopLoss"
              value={formData.stopLoss}
              onChange={handleChange}
              placeholder="1.08250"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Take Profit</label>
            <input
              type="number"
              step="0.00001"
              name="takeProfit"
              value={formData.takeProfit}
              onChange={handleChange}
              placeholder="1.09125"
            />
          </div>
          
          <div className="form-group">
            <label>Position Size (lots)</label>
            <input
              type="number"
              step="0.01"
              name="positionSize"
              value={formData.positionSize}
              onChange={handleChange}
              placeholder="0.02"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Risk Amount ($)</label>
            <input
              type="number"
              step="0.01"
              name="riskAmount"
              value={formData.riskAmount}
              onChange={handleChange}
              placeholder={maxRisk?.toFixed(2) || "50.00"}
              max={maxRisk || 50}
              required
            />
          </div>
        </div>
        
        <div className="form-group">
          <label>Trade Setup/Reason</label>
          <textarea
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            rows="3"
            placeholder="London open breakout, confluence at daily resistance, EMA trend filter confirmed..."
          />
        </div>
        
        <div style={{ marginTop: '20px' }}>
          <button type="submit" className="btn">Add Trade</button>
          <button type="button" className="btn btn-success" onClick={() => onCloseTrade('win')}>
            Close as Winner
          </button>
          <button type="button" className="btn btn-danger" onClick={() => onCloseTrade('loss')}>
            Close as Loser
          </button>
        </div>
      </form>
    </div>
  )
}

export default TradeForm