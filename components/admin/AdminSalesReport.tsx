'use client'

import { useMemo, useState } from 'react'
import { Calendar, Download, Table2, TrendingUp } from 'lucide-react'
import { getMockSalesReport } from '@/lib/mock-sales-reports'
import {
  DropdownSettings,
  REPORT_SECTIONS,
  ReportSection,
  inr
} from '@/lib/store-types'

export function AdminSalesReport({
  activeSection,
  dropdownSettings,
  notify
}: {
  activeSection: ReportSection
  dropdownSettings: DropdownSettings
  notify: (msg: string) => void
}) {
  const periods = dropdownSettings.reportPeriods.length
    ? dropdownSettings.reportPeriods
    : ['Last 30 Days']
  const [selectedPeriod, setSelectedPeriod] = useState(
    periods.includes('Last 30 Days') ? 'Last 30 Days' : periods[0]
  )
  const [categoryFilter, setCategoryFilter] = useState('All')

  const activePeriod = periods.includes(selectedPeriod) ? selectedPeriod : periods[0]
  const report = useMemo(() => getMockSalesReport(activePeriod), [activePeriod])
  const activeMeta = REPORT_SECTIONS.find(s => s.id === activeSection) || REPORT_SECTIONS[0]
  const supportsCategoryFilter =
    activeSection === 'category' || activeSection === 'pieces' || activeSection === 'ledger'

  const filteredCategories = useMemo(() => {
    if (categoryFilter === 'All') return report.byCategory
    return report.byCategory.filter(c => c.category === categoryFilter)
  }, [report.byCategory, categoryFilter])

  const filteredTopPieces = useMemo(() => {
    if (categoryFilter === 'All') return report.topPieces
    return report.topPieces.filter(p => p.category === categoryFilter)
  }, [report.topPieces, categoryFilter])

  const filteredLedger = useMemo(() => {
    if (categoryFilter === 'All') return report.ledger
    return report.ledger.filter(tx => tx.category === categoryFilter)
  }, [report.ledger, categoryFilter])

  const timelineTotalRevenue = useMemo(
    () => report.timeline.reduce((sum, pt) => sum + pt.revenue, 0),
    [report.timeline]
  )
  const timelineTotalOrders = useMemo(
    () => report.timeline.reduce((sum, pt) => sum + pt.orders, 0),
    [report.timeline]
  )
  const timelineTotalUnits = useMemo(
    () => report.timeline.reduce((sum, pt) => sum + pt.units, 0),
    [report.timeline]
  )

  const cityTotalRevenue = useMemo(
    () => report.byCity.reduce((sum, c) => sum + c.revenue, 0),
    [report.byCity]
  )
  const cityTotalOrders = useMemo(
    () => report.byCity.reduce((sum, c) => sum + c.orders, 0),
    [report.byCity]
  )

  const categoryTotalUnits = useMemo(
    () => filteredCategories.reduce((sum, r) => sum + r.units, 0),
    [filteredCategories]
  )
  const categoryTotalRevenue = useMemo(
    () => filteredCategories.reduce((sum, r) => sum + r.revenue, 0),
    [filteredCategories]
  )
  const categoryTotalShare = useMemo(
    () => filteredCategories.reduce((sum, r) => sum + r.sharePct, 0),
    [filteredCategories]
  )

  const piecesTotalUnits = useMemo(
    () => filteredTopPieces.reduce((sum, p) => sum + p.unitsSold, 0),
    [filteredTopPieces]
  )
  const piecesTotalRevenue = useMemo(
    () => filteredTopPieces.reduce((sum, p) => sum + p.revenue, 0),
    [filteredTopPieces]
  )
  const piecesAvgMargin = useMemo(() => {
    if (!filteredTopPieces.length) return 0
    return Math.round(
      filteredTopPieces.reduce((sum, p) => sum + p.marginPct, 0) / filteredTopPieces.length
    )
  }, [filteredTopPieces])

  const ledgerTotalItems = useMemo(
    () => filteredLedger.reduce((sum, tx) => sum + tx.items, 0),
    [filteredLedger]
  )
  const ledgerTotalAmount = useMemo(
    () => filteredLedger.reduce((sum, tx) => sum + tx.amount, 0),
    [filteredLedger]
  )

  const handleExportCsv = () => {
    let csvContent = ''
    if (activeSection === 'timeline') {
      const header = 'Interval,Orders,Units Sold,Revenue (INR),Revenue Share (%),Avg Order Value (INR)\n'
      const rows = report.timeline
        .map(pt => {
          const share = timelineTotalRevenue ? ((pt.revenue / timelineTotalRevenue) * 100).toFixed(1) : '0.0'
          const aov = pt.orders ? Math.round(pt.revenue / pt.orders) : 0
          return `"${pt.label}",${pt.orders},${pt.units},${pt.revenue},${share},${aov}`
        })
        .join('\n')
      csvContent = header + rows
    } else if (activeSection === 'city') {
      const header = 'City,Orders,Revenue (INR),Revenue Share (%),Avg Order Value (INR)\n'
      const rows = report.byCity
        .map(c => {
          const aov = c.orders ? Math.round(c.revenue / c.orders) : 0
          return `"${c.city}",${c.orders},${c.revenue},${c.sharePct},${aov}`
        })
        .join('\n')
      csvContent = header + rows
    } else if (activeSection === 'category') {
      const header = 'Category,Units Sold,Revenue (INR),Revenue Share (%),Period Growth\n'
      const rows = filteredCategories
        .map(r => `"${r.category}",${r.units},${r.revenue},${r.sharePct},"${r.growth}"`)
        .join('\n')
      csvContent = header + rows
    } else if (activeSection === 'pieces') {
      const header = 'SKU,Piece,Category,Units Sold,Revenue (INR),Gross Margin (%)\n'
      const rows = filteredTopPieces
        .map(p => `"${p.sku}","${p.name}","${p.category}",${p.unitsSold},${p.revenue},${p.marginPct}`)
        .join('\n')
      csvContent = header + rows
    } else {
      const header = 'Report ID,Date,Customer,Category,Items,Channel,Amount (INR),Status\n'
      const rows = filteredLedger
        .map(
          r =>
            `${r.id},"${r.date}","${r.customer}","${r.category}",${r.items},"${r.channel}",${r.amount},"${r.status}"`
        )
        .join('\n')
      csvContent = header + rows
    }

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `aurelle-${activeSection}-report-${activePeriod.toLowerCase().replace(/\s+/g, '-')}.csv`
    link.click()
    URL.revokeObjectURL(url)
    notify(`Exported ${activeMeta.label} CSV (${activePeriod})`)
  }

  return (
    <div className="report-page">
      <div className="admin-card">
        <div className="admin-card-head report-head">
          <div>
            <p className="pdp-eyebrow">SALES REPORT · {activeMeta.label.toUpperCase()} · TABLE VIEW</p>
            <h2>{activeMeta.title}</h2>
            <p className="muted" style={{ margin: '6px 0 0' }}>
              Showing simulated sales performance for <b>{report.periodLabel}</b> ({activePeriod})
            </p>
          </div>

          <div className="report-controls">
            <label className="report-select-wrap">
              <span><Calendar size={13} /> PERIOD</span>
              <select
                value={activePeriod}
                onChange={e => setSelectedPeriod(e.target.value)}
                aria-label="Report timeframe"
              >
                {periods.map(p => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </label>

            {supportsCategoryFilter && (
              <label className="report-select-wrap">
                <span>CATEGORY</span>
                <select
                  value={categoryFilter}
                  onChange={e => setCategoryFilter(e.target.value)}
                  aria-label="Filter sales report by category"
                >
                  <option value="All">All Categories</option>
                  {dropdownSettings.categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </label>
            )}

            <button
              type="button"
              className="button-dark"
              style={{ height: '38px', padding: '0 16px', fontSize: '9px' }}
              onClick={handleExportCsv}
            >
              <Download size={13} /> EXPORT CSV
            </button>
          </div>
        </div>

        {/* Sales KPI Strip */}
        <div className="report-kpi-grid">
          <div className="report-kpi-box">
            <small>GROSS SALES REVENUE</small>
            <b>{inr(report.summary.totalRevenue)}</b>
            <span className="report-growth-pos">
              <TrendingUp size={12} /> {report.summary.growthLabel}
            </span>
          </div>
          <div className="report-kpi-box">
            <small>COMPLETED ORDERS</small>
            <b>{report.summary.ordersCompleted}</b>
            <span>Conversion: {report.summary.conversionRate}</span>
          </div>
          <div className="report-kpi-box">
            <small>UNITS SOLD</small>
            <b>{report.summary.unitsSold} pcs</b>
            <span>Across {report.byCategory.length} active collections</span>
          </div>
          <div className="report-kpi-box">
            <small>AVERAGE ORDER VALUE</small>
            <b>{inr(report.summary.avgOrderValue)}</b>
            <span>Mock atelier sales benchmark</span>
          </div>
        </div>
      </div>

      {/* 1. REVENUE TREND TABLE */}
      {activeSection === 'timeline' && (
        <div className="admin-card" style={{ marginBottom: 0 }}>
          <div className="admin-card-head">
            <div>
              <p className="pdp-eyebrow">REVENUE TRAJECTORY · TABULAR BREAKDOWN</p>
              <h2>Sales Revenue Trend Table</h2>
            </div>
            <span className="muted" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Table2 size={14} /> {report.timeline.length} interval row(s)
            </span>
          </div>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>INTERVAL</th>
                  <th>ORDERS</th>
                  <th>UNITS SOLD</th>
                  <th>REVENUE</th>
                  <th>REVENUE SHARE</th>
                  <th>AVG ORDER VALUE</th>
                </tr>
              </thead>
              <tbody>
                {report.timeline.map(pt => {
                  const sharePct = timelineTotalRevenue
                    ? ((pt.revenue / timelineTotalRevenue) * 100).toFixed(1)
                    : '0.0'
                  const aov = pt.orders ? Math.round(pt.revenue / pt.orders) : 0
                  return (
                    <tr key={pt.label}>
                      <td><b>{pt.label}</b></td>
                      <td>{pt.orders}</td>
                      <td>{pt.units} units</td>
                      <td><b>{inr(pt.revenue)}</b></td>
                      <td>{sharePct}%</td>
                      <td>{inr(aov)}</td>
                    </tr>
                  )
                })}
              </tbody>
              <tfoot>
                <tr className="report-table-total">
                  <td><b>TOTAL / AVERAGE</b></td>
                  <td><b>{timelineTotalOrders}</b></td>
                  <td><b>{timelineTotalUnits} units</b></td>
                  <td><b>{inr(timelineTotalRevenue)}</b></td>
                  <td><b>100.0%</b></td>
                  <td>
                    <b>{inr(timelineTotalOrders ? Math.round(timelineTotalRevenue / timelineTotalOrders) : 0)}</b>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}

      {/* 2. SALES BY CITY TABLE */}
      {activeSection === 'city' && (
        <div className="admin-card" style={{ marginBottom: 0 }}>
          <div className="admin-card-head">
            <div>
              <p className="pdp-eyebrow">GEOGRAPHIC PERFORMANCE · TABULAR BREAKDOWN</p>
              <h2>Sales by City Table</h2>
            </div>
            <span className="muted" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Table2 size={14} /> {report.byCity.length} city row(s)
            </span>
          </div>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>CITY</th>
                  <th>ORDERS</th>
                  <th>REVENUE</th>
                  <th>REVENUE SHARE</th>
                  <th>AVG ORDER VALUE</th>
                </tr>
              </thead>
              <tbody>
                {report.byCity.map(city => {
                  const aov = city.orders ? Math.round(city.revenue / city.orders) : 0
                  return (
                    <tr key={city.city}>
                      <td><b>{city.city}</b></td>
                      <td>{city.orders}</td>
                      <td><b>{inr(city.revenue)}</b></td>
                      <td>{city.sharePct}%</td>
                      <td>{inr(aov)}</td>
                    </tr>
                  )
                })}
              </tbody>
              <tfoot>
                <tr className="report-table-total">
                  <td><b>ALL CITIES TOTAL</b></td>
                  <td><b>{cityTotalOrders}</b></td>
                  <td><b>{inr(cityTotalRevenue)}</b></td>
                  <td><b>100.0%</b></td>
                  <td>
                    <b>{inr(cityTotalOrders ? Math.round(cityTotalRevenue / cityTotalOrders) : 0)}</b>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}

      {/* 3. SALES BY CATEGORY TABLE */}
      {activeSection === 'category' && (
        <div className="admin-card" style={{ marginBottom: 0 }}>
          <div className="admin-card-head">
            <div>
              <p className="pdp-eyebrow">COLLECTION PERFORMANCE · TABULAR BREAKDOWN</p>
              <h2>Sales by Category Table</h2>
            </div>
            <span className="muted" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Table2 size={14} /> {filteredCategories.length} category row(s)
            </span>
          </div>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>CATEGORY</th>
                  <th>UNITS SOLD</th>
                  <th>REVENUE</th>
                  <th>REVENUE SHARE</th>
                  <th>PERIOD GROWTH</th>
                </tr>
              </thead>
              <tbody>
                {filteredCategories.length ? (
                  filteredCategories.map(row => (
                    <tr key={row.category}>
                      <td><b>{row.category}</b></td>
                      <td>{row.units} units</td>
                      <td><b>{inr(row.revenue)}</b></td>
                      <td>{row.sharePct}%</td>
                      <td>
                        <span className="status-pill delivered">{row.growth}</span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} style={{ textAlign: 'center', padding: '26px', color: '#777' }}>
                      No mock sales data recorded for &ldquo;{categoryFilter}&rdquo; in this period.
                    </td>
                  </tr>
                )}
              </tbody>
              {filteredCategories.length > 0 && (
                <tfoot>
                  <tr className="report-table-total">
                    <td><b>TOTAL ({filteredCategories.length} CATEGORIES)</b></td>
                    <td><b>{categoryTotalUnits} units</b></td>
                    <td><b>{inr(categoryTotalRevenue)}</b></td>
                    <td><b>{categoryTotalShare.toFixed(1)}%</b></td>
                    <td>—</td>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        </div>
      )}

      {/* 4. TOP SELLING PIECES TABLE */}
      {activeSection === 'pieces' && (
        <div className="admin-card" style={{ marginBottom: 0 }}>
          <div className="admin-card-head">
            <div>
              <p className="pdp-eyebrow">BEST PERFORMERS · TABULAR BREAKDOWN</p>
              <h2>Top Selling Pieces Table</h2>
            </div>
            <span className="muted" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Table2 size={14} /> {filteredTopPieces.length} piece row(s)
            </span>
          </div>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>SKU</th>
                  <th>PIECE</th>
                  <th>CATEGORY</th>
                  <th>UNITS SOLD</th>
                  <th>REVENUE</th>
                  <th>GROSS MARGIN</th>
                </tr>
              </thead>
              <tbody>
                {filteredTopPieces.length ? (
                  filteredTopPieces.map(piece => (
                    <tr key={piece.sku}>
                      <td><code>{piece.sku}</code></td>
                      <td><b>{piece.name}</b></td>
                      <td>{piece.category}</td>
                      <td><b>{piece.unitsSold}</b></td>
                      <td><b>{inr(piece.revenue)}</b></td>
                      <td>{piece.marginPct}%</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} style={{ textAlign: 'center', padding: '26px', color: '#777' }}>
                      No matching pieces for &ldquo;{categoryFilter}&rdquo;.
                    </td>
                  </tr>
                )}
              </tbody>
              {filteredTopPieces.length > 0 && (
                <tfoot>
                  <tr className="report-table-total">
                    <td><b>TOTAL</b></td>
                    <td><b>{filteredTopPieces.length} piece(s)</b></td>
                    <td>—</td>
                    <td><b>{piecesTotalUnits}</b></td>
                    <td><b>{inr(piecesTotalRevenue)}</b></td>
                    <td><b>{piecesAvgMargin}% avg</b></td>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        </div>
      )}

      {/* 5. RECORDED SALES LEDGER TABLE */}
      {activeSection === 'ledger' && (
        <div className="admin-card" style={{ marginBottom: 0 }}>
          <div className="admin-card-head">
            <div>
              <p className="pdp-eyebrow">MOCK SALES LEDGER · TABULAR BREAKDOWN</p>
              <h2>Recorded Sales Entries Table</h2>
            </div>
            <span className="muted" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Table2 size={14} /> {filteredLedger.length} entry row(s)
            </span>
          </div>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>REPORT ID</th>
                  <th>DATE</th>
                  <th>CLIENT</th>
                  <th>CATEGORY</th>
                  <th>ITEMS</th>
                  <th>CHANNEL</th>
                  <th>AMOUNT</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {filteredLedger.length ? (
                  filteredLedger.map(tx => (
                    <tr key={tx.id}>
                      <td><b>{tx.id}</b></td>
                      <td>{tx.date}</td>
                      <td>{tx.customer}</td>
                      <td>{tx.category}</td>
                      <td>{tx.items}</td>
                      <td>{tx.channel}</td>
                      <td><b>{inr(tx.amount)}</b></td>
                      <td>
                        <span className="status-pill delivered">{tx.status.toUpperCase()}</span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} style={{ textAlign: 'center', padding: '26px', color: '#777' }}>
                      No ledger entries for &ldquo;{categoryFilter}&rdquo;.
                    </td>
                  </tr>
                )}
              </tbody>
              {filteredLedger.length > 0 && (
                <tfoot>
                  <tr className="report-table-total">
                    <td><b>TOTAL</b></td>
                    <td>—</td>
                    <td><b>{filteredLedger.length} client(s)</b></td>
                    <td>—</td>
                    <td><b>{ledgerTotalItems}</b></td>
                    <td>—</td>
                    <td><b>{inr(ledgerTotalAmount)}</b></td>
                    <td>—</td>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
