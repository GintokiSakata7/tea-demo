import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { useStore } from '../store'

export default function RoiCalculator() {
  const { whatsappUrl } = useStore()
  const [dailyCups, setDailyCups] = useState(280)
  const [avgTicket, setAvgTicket] = useState(28)
  const [monthlyOpEx, setMonthlyOpEx] = useState(52000)

  const monthlyRevenue = dailyCups * avgTicket * 30
  // Standard tea/coffee beverage gross margin after raw materials (~56%)
  const grossProfit = Math.round(monthlyRevenue * 0.56)
  const estimatedNet = Math.max(0, grossProfit - monthlyOpEx)
  const paybackMonths = estimatedNet > 0 ? Math.max(4, Math.round(475000 / estimatedNet)) : '—'

  const waMessage = `Hello Majin Tea, I used the Franchise Estimator on your website:\n• Estimated Daily Cups: ${dailyCups}\n• Avg Cup Ticket: ₹${avgTicket}\n• Est. Monthly Rent & Staff: ₹${monthlyOpEx.toLocaleString('en-IN')}\n• Projected Net Monthly Surplus: ~₹${estimatedNet.toLocaleString('en-IN')}\nPlease share the full detailed cost sheet & ROI breakdown.`

  return (
    <div className="roi-panel">
      <div>
        <span className="eyebrow">
          <span /> Transparent Unit Economics
        </span>
        <h3 style={{ fontFamily: 'var(--serif)', fontSize: 30, margin: '0 0 10px', color: 'var(--roast)' }}>
          Interactive Franchise Earnings Estimator
        </h3>
        <p style={{ color: 'var(--muted)', marginBottom: 26 }}>
          Slide daily cup volume and operating costs below to preview how a Majin Tea outlet scales. No hype — adjust numbers honestly for your area.
        </p>

        <div className="roi-slider-group">
          <div className="roi-slider-head">
            <label htmlFor="roi-cups">Average Cups Served Per Day</label>
            <strong>{dailyCups} cups/day</strong>
          </div>
          <input
            id="roi-cups"
            className="roi-range"
            type="range"
            min="100"
            max="700"
            step="20"
            value={dailyCups}
            onChange={(e) => setDailyCups(Number(e.target.value))}
          />
        </div>

        <div className="roi-slider-group">
          <div className="roi-slider-head">
            <label htmlFor="roi-ticket">Average Cup / Beverage Ticket (₹)</label>
            <strong>₹{avgTicket}</strong>
          </div>
          <input
            id="roi-ticket"
            className="roi-range"
            type="range"
            min="20"
            max="60"
            step="2"
            value={avgTicket}
            onChange={(e) => setAvgTicket(Number(e.target.value))}
          />
        </div>

        <div className="roi-slider-group" style={{ marginBottom: 6 }}>
          <div className="roi-slider-head">
            <label htmlFor="roi-opex">Estimated Monthly Rent, Staff &amp; Power (₹)</label>
            <strong>₹{monthlyOpEx.toLocaleString('en-IN')}</strong>
          </div>
          <input
            id="roi-opex"
            className="roi-range"
            type="range"
            min="25000"
            max="120000"
            step="3000"
            value={monthlyOpEx}
            onChange={(e) => setMonthlyOpEx(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="roi-output">
        <div>
          <span className="eyebrow eyebrow-light">
            <span /> Illustrative Monthly Summary
          </span>
          <div className="roi-metrics">
            <div className="roi-metric">
              <small>Gross Monthly Sales</small>
              <strong>₹{monthlyRevenue.toLocaleString('en-IN')}</strong>
            </div>
            <div className="roi-metric">
              <small>After Raw-Material Margin (~56%)</small>
              <strong>₹{grossProfit.toLocaleString('en-IN')}</strong>
            </div>
            <div className="roi-metric">
              <small>Est. Monthly Net Surplus</small>
              <strong>₹{estimatedNet.toLocaleString('en-IN')}</strong>
            </div>
            <div className="roi-metric">
              <small>Indicative Signature Payback</small>
              <strong>{paybackMonths === '—' ? 'Adjust OpEx' : `~${paybackMonths} mos`}</strong>
            </div>
          </div>
        </div>

        <div>
          <a
            href={whatsappUrl(waMessage)}
            target="_blank"
            rel="noreferrer"
            className="button button-cream"
            style={{ width: '100%', marginBottom: 12 }}
          >
            <MessageCircle size={17} /> Send This Projection on WhatsApp
          </a>
          <p className="roi-disclaimer">
            *Illustrative projection only based on user-selected assumptions. Actual outlet profitability depends on location footfall, rental structure, and operating discipline.
          </p>
        </div>
      </div>
    </div>
  )
}
