import { useState } from 'react'

const AccountSettings = ({ accountSettings, onUpdateSettings }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [settings, setSettings] = useState(accountSettings)
  
  const handleSave = () => {
    onUpdateSettings(settings)
    setIsOpen(false)
    alert('Account settings updated successfully!')
  }
  
  const handleReset = () => {
    setSettings(accountSettings)
  }
  
  if (!isOpen) {
    return (
      <div className="section">
        <h2>Account Settings</h2>
        <div className="settings-summary">
          <div className="summary-grid">
            <div className="summary-item">
              <span className="summary-label">Starting Balance:</span>
              <span className="summary-value">${accountSettings.startingBalance.toLocaleString()}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Account Type:</span>
              <span className="summary-value">{accountSettings.accountType}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Phase 1 Target:</span>
              <span className="summary-value">${accountSettings.phase1Target.toLocaleString()} ({accountSettings.phase1Percentage}%)</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Daily Risk Limit:</span>
              <span className="summary-value">${accountSettings.dailyRiskLimit.toLocaleString()}</span>
            </div>
          </div>
          <div style={{ textAlign: 'center', width: '100%' }}>
            <button className="btn" onClick={() => setIsOpen(true)}>
              Configure Account
            </button>
          </div>
        </div>
      </div>
    )
  }
  
  return (
    <div className="section">
      <h2>Account Settings</h2>
      <div className="settings-form">
        <div className="form-grid">
          <div className="form-group">
            <label>Starting Balance ($)</label>
            <input
              type="number"
              value={settings.startingBalance}
              onChange={(e) => setSettings({
                ...settings,
                startingBalance: parseFloat(e.target.value) || 0
              })}
              min="1000"
              step="1000"
            />
          </div>
          
          <div className="form-group">
            <label>Account Type</label>
            <select
              value={settings.accountType}
              onChange={(e) => setSettings({
                ...settings,
                accountType: e.target.value
              })}
            >
              <option value="FundedNext $5K Stellar Lite">FundedNext $5K Stellar Lite</option>
              <option value="FundedNext $10K Stellar">FundedNext $10K Stellar</option>
              <option value="FundedNext $25K Stellar">FundedNext $25K Stellar</option>
              <option value="FundedNext $50K Stellar">FundedNext $50K Stellar</option>
              <option value="FundedNext $100K Stellar">FundedNext $100K Stellar</option>
              <option value="FTMO $10K Challenge">FTMO $10K Challenge</option>
              <option value="FTMO $25K Challenge">FTMO $25K Challenge</option>
              <option value="FTMO $50K Challenge">FTMO $50K Challenge</option>
              <option value="FTMO $100K Challenge">FTMO $100K Challenge</option>
              <option value="Custom Account">Custom Account</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Phase 1 Target (%)</label>
            <input
              type="number"
              value={settings.phase1Percentage}
              onChange={(e) => {
                const percentage = parseFloat(e.target.value) || 8
                setSettings({
                  ...settings,
                  phase1Percentage: percentage,
                  phase1Target: (settings.startingBalance * percentage) / 100
                })
              }}
              min="1"
              max="20"
              step="0.1"
            />
          </div>
          
          <div className="form-group">
            <label>Phase 1 Target ($)</label>
            <input
              type="number"
              value={settings.phase1Target}
              onChange={(e) => {
                const target = parseFloat(e.target.value) || 400
                setSettings({
                  ...settings,
                  phase1Target: target,
                  phase1Percentage: (target / settings.startingBalance) * 100
                })
              }}
              min="100"
              step="100"
            />
          </div>
          
          <div className="form-group">
            <label>Max Trade Risk ($)</label>
            <input
              type="number"
              value={settings.maxTradeRisk}
              onChange={(e) => setSettings({
                ...settings,
                maxTradeRisk: parseFloat(e.target.value) || 50
              })}
              min="10"
              step="10"
            />
          </div>
          
          <div className="form-group">
            <label>Daily Risk Limit ($)</label>
            <input
              type="number"
              value={settings.dailyRiskLimit}
              onChange={(e) => setSettings({
                ...settings,
                dailyRiskLimit: parseFloat(e.target.value) || 200
              })}
              min="50"
              step="50"
            />
          </div>
        </div>
        
        <div className="settings-actions">
          <button className="btn btn-success" onClick={handleSave}>
            Save Settings
          </button>
          <button className="btn" onClick={handleReset}>
            Reset Changes
          </button>
          <button className="btn btn-danger" onClick={() => setIsOpen(false)}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}

export default AccountSettings