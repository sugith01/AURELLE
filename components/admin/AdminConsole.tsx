'use client'

import { useState } from 'react'
import {
  ArrowRight,
  Award,
  BarChart3,
  ChevronDown,
  ChevronRight,
  Database,
  Edit3,
  Eye,
  FileText,
  Layers,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  Package,
  Plus,
  Search,
  Settings,
  Sliders,
  Store,
  Trash2,
  TrendingUp,
  Truck,
  X
} from 'lucide-react'
import { AdminSalesReport } from '@/components/admin/AdminSalesReport'
import { AdminSettings } from '@/components/admin/AdminSettings'
import {
  DropdownKey,
  DropdownSettings,
  Order,
  OrderStatus,
  PRESET_COLLECTION_IMAGES,
  Product,
  REPORT_SECTIONS,
  ReportSection,
  SETTINGS_SECTIONS,
  SettingsSection,
  StoreSettings,
  UserAccount,
  inr
} from '@/lib/store-types'

export type AdminTab = 'dashboard' | 'orders' | 'report' | 'products' | 'settings'

type AdminConsoleProps = {
  adminTab: AdminTab
  onSelectTab: (tab: AdminTab, section?: SettingsSection | ReportSection) => void
  reportSection: ReportSection
  onSelectReportSection: (section: ReportSection) => void
  settingsSection: SettingsSection
  onSelectSettingsSection: (section: SettingsSection) => void
  currentUser: UserAccount | null
  products: Product[]
  orders: Order[]
  adminStats: {
    revenue: number
    ordersCount: number
    productCount: number
    lowStockCount: number
  }
  dropdownSettings: DropdownSettings
  storeSettings: StoreSettings
  onUpdateStoreSettings: (next: StoreSettings, message?: string) => void
  onResetStoreSettings: () => void
  onImportConfiguration: (payload: {
    storeSettings?: Partial<StoreSettings>
    dropdownSettings?: Partial<DropdownSettings>
  }) => void
  onResetDemoData: () => void
  onUpdateDropdown: (key: DropdownKey, nextValues: string[], message?: string) => void
  onRenameDropdownOption: (key: DropdownKey, oldValue: string, newValue: string) => void
  onResetDropdown: (key: DropdownKey) => void
  onResetAllDropdowns: () => void
  updateOrderStatus: (orderId: string, newStatus: OrderStatus) => void
  setTrackingOrder: (order: Order | null) => void
  setEditingProduct: (product: Product | null) => void
  handleDeleteProduct: (id: string, name: string) => void
  newProdName: string
  setNewProdName: (v: string) => void
  newProdCategory: string
  setNewProdCategory: (v: string) => void
  newProdGender: string
  setNewProdGender: (v: string) => void
  newProdPrice: number
  setNewProdPrice: (v: number) => void
  newProdOriginal: number
  setNewProdOriginal: (v: number) => void
  newProdDesc: string
  setNewProdDesc: (v: string) => void
  newProdImg: string
  setNewProdImg: (v: string) => void
  newProdColorName: string
  setNewProdColorName: (v: string) => void
  newProdColorCode: string
  setNewProdColorCode: (v: string) => void
  newProdStock: number
  setNewProdStock: (v: number) => void
  newProdSizes: string[]
  setNewProdSizes: React.Dispatch<React.SetStateAction<string[]>>
  newProdIsNew: boolean
  setNewProdIsNew: (v: boolean) => void
  newProdIsBest: boolean
  setNewProdIsBest: (v: boolean) => void
  newProdIsFeatured: boolean
  setNewProdIsFeatured: (v: boolean) => void
  handleAddNewProduct: (e: React.FormEvent) => void
  go: (route: string) => void
  handleLogout: () => void
  notify: (msg: string) => void
}

const TAB_LABELS: Record<AdminTab, { section: string; title: string; subtitle: string }> = {
  dashboard: {
    section: 'Overview',
    title: 'Dashboard',
    subtitle: 'Executive summary, live orders pipeline, and inventory health'
  },
  orders: {
    section: 'Sales',
    title: 'Orders & Status',
    subtitle: 'Track client orders, update fulfillment stages, and inspect shipments'
  },
  report: {
    section: 'Sales',
    title: 'Sales Reports',
    subtitle: 'Mock sales analytics by period, collection, city, and top pieces'
  },
  products: {
    section: 'Manage',
    title: 'Manage Products',
    subtitle: 'Review stock levels, adjust pricing, and update catalog pieces'
  },
  settings: {
    section: 'Manage',
    title: 'Settings',
    subtitle: 'Configure store identity, shipping & tax rules, inventory alerts, storefront controls, and dropdowns'
  }
}

export function AdminConsole({
  adminTab,
  onSelectTab,
  reportSection,
  onSelectReportSection,
  settingsSection,
  onSelectSettingsSection,
  currentUser,
  products,
  orders,
  adminStats,
  dropdownSettings,
  storeSettings,
  onUpdateStoreSettings,
  onResetStoreSettings,
  onImportConfiguration,
  onResetDemoData,
  onUpdateDropdown,
  onRenameDropdownOption,
  onResetDropdown,
  onResetAllDropdowns,
  updateOrderStatus,
  setTrackingOrder,
  setEditingProduct,
  handleDeleteProduct,
  newProdName,
  setNewProdName,
  newProdCategory,
  setNewProdCategory,
  newProdGender,
  setNewProdGender,
  newProdPrice,
  setNewProdPrice,
  newProdOriginal,
  setNewProdOriginal,
  newProdDesc,
  setNewProdDesc,
  newProdImg,
  setNewProdImg,
  newProdColorName,
  setNewProdColorName,
  newProdColorCode,
  setNewProdColorCode,
  newProdStock,
  setNewProdStock,
  newProdSizes,
  setNewProdSizes,
  newProdIsNew,
  setNewProdIsNew,
  newProdIsBest,
  setNewProdIsBest,
  newProdIsFeatured,
  setNewProdIsFeatured,
  handleAddNewProduct,
  go,
  handleLogout,
  notify
}: AdminConsoleProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [reportMenuOpen, setReportMenuOpen] = useState(true)
  const [settingsMenuOpen, setSettingsMenuOpen] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)
  const [adminProdSearch, setAdminProdSearch] = useState('')
  const [adminProdCat, setAdminProdCat] = useState('All')
  const [adminOrderSearch, setAdminOrderSearch] = useState('')
  const [adminOrderStatus, setAdminOrderStatus] = useState('All')

  const activeCategory = dropdownSettings.categories.includes(newProdCategory)
    ? newProdCategory
    : dropdownSettings.categories[0] || ''
  const activeGender = dropdownSettings.genders.includes(newProdGender)
    ? newProdGender
    : dropdownSettings.genders[0] || ''

  const lowStockThreshold = storeSettings.lowStockThreshold
  const lowStockProducts = products.filter(p => p.variants.some(v => v.stock < lowStockThreshold))
  const activeReportMeta =
    REPORT_SECTIONS.find(s => s.id === reportSection) || REPORT_SECTIONS[0]
  const activeSettingsMeta =
    SETTINGS_SECTIONS.find(s => s.id === settingsSection) || SETTINGS_SECTIONS[0]
  const currentMeta =
    adminTab === 'report'
      ? {
          section: 'Sales',
          title: activeReportMeta.title,
          subtitle: activeReportMeta.subtitle
        }
      : adminTab === 'settings'
        ? {
            section: 'Manage',
            title: activeSettingsMeta.title,
            subtitle: activeSettingsMeta.subtitle
          }
        : TAB_LABELS[adminTab]
  const profileName = currentUser?.name || 'Eleanor Vance'
  const profileEmail = currentUser?.email || 'admin@aurelle.com'
  const profileTier = currentUser?.memberTier || 'Atelier Director'
  const profileInitials = profileName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() || '')
    .join('') || 'AD'

  const chooseTab = (tab: AdminTab) => {
    onSelectTab(tab)
    if (tab === 'report') setReportMenuOpen(true)
    if (tab === 'settings') setSettingsMenuOpen(true)
    setSidebarOpen(false)
  }

  const chooseReportSection = (section: ReportSection) => {
    setReportMenuOpen(true)
    onSelectReportSection(section)
    setSidebarOpen(false)
  }

  const chooseSettingsSection = (section: SettingsSection) => {
    setSettingsMenuOpen(true)
    onSelectSettingsSection(section)
    setSidebarOpen(false)
  }

  const REPORT_SECTION_ICONS: Record<ReportSection, React.ReactNode> = {
    timeline: <TrendingUp size={13} />,
    city: <MapPin size={13} />,
    category: <Layers size={13} />,
    pieces: <Award size={13} />,
    ledger: <FileText size={13} />
  }

  const SETTINGS_SECTION_ICONS: Record<SettingsSection, React.ReactNode> = {
    storefront: <Store size={13} />,
    checkout: <Truck size={13} />,
    operations: <Package size={13} />,
    dropdowns: <Sliders size={13} />,
    data: <Database size={13} />
  }

  return (
    <section className="admin-shell">
      {sidebarOpen && (
        <div
          className="admin-sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* SIDEBAR NAVIGATION */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`} aria-label="Admin navigation">
        <div className="admin-sidebar-brand">
          <div>
            <span className="admin-badge-gold">ATELIER EXECUTIVE</span>
            <h2>{storeSettings.storeName} Admin</h2>
            <p>{currentUser?.name || 'Eleanor Vance'}</p>
          </div>
          <button
            type="button"
            className="admin-sidebar-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="admin-sidebar-nav">
          <div className="admin-sidebar-section">
            <span className="admin-sidebar-heading">OVERVIEW</span>
            <button
              type="button"
              className={`admin-nav-item ${adminTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => chooseTab('dashboard')}
            >
              <LayoutDashboard size={15} />
              <span>Dashboard</span>
            </button>
          </div>

          <div className="admin-sidebar-section">
            <span className="admin-sidebar-heading">SALES</span>
            <button
              type="button"
              className={`admin-nav-item ${adminTab === 'orders' ? 'active' : ''}`}
              onClick={() => chooseTab('orders')}
            >
              <Package size={15} />
              <span>Orders</span>
              <b className="admin-nav-count">{orders.length}</b>
            </button>
            <div className="admin-nav-group">
              <button
                type="button"
                className={`admin-nav-item admin-nav-parent ${adminTab === 'report' ? 'active' : ''}`}
                aria-expanded={reportMenuOpen}
                onClick={() => {
                  if (adminTab !== 'report') {
                    setReportMenuOpen(true)
                    onSelectTab('report', reportSection)
                  } else {
                    setReportMenuOpen(prev => !prev)
                  }
                }}
              >
                <BarChart3 size={15} />
                <span>Sales Reports</span>
                <span className="admin-nav-chevron" aria-hidden="true">
                  {reportMenuOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </span>
              </button>

              {reportMenuOpen && (
                <div className="admin-nav-children" role="group" aria-label="Sales report sections">
                  {REPORT_SECTIONS.map(sec => (
                    <button
                      key={sec.id}
                      type="button"
                      className={`admin-nav-child ${
                        adminTab === 'report' && reportSection === sec.id ? 'active' : ''
                      }`}
                      onClick={() => chooseReportSection(sec.id)}
                    >
                      {REPORT_SECTION_ICONS[sec.id]}
                      <span>{sec.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="admin-sidebar-section">
            <span className="admin-sidebar-heading">MANAGE</span>
            <button
              type="button"
              className={`admin-nav-item ${adminTab === 'products' ? 'active' : ''}`}
              onClick={() => chooseTab('products')}
            >
              <Edit3 size={15} />
              <span>Products</span>
              <b className="admin-nav-count">{products.length}</b>
            </button>
            <div className="admin-nav-group">
              <button
                type="button"
                className={`admin-nav-item admin-nav-parent ${adminTab === 'settings' ? 'active' : ''}`}
                aria-expanded={settingsMenuOpen}
                onClick={() => {
                  if (adminTab !== 'settings') {
                    setSettingsMenuOpen(true)
                    onSelectTab('settings', settingsSection)
                  } else {
                    setSettingsMenuOpen(prev => !prev)
                  }
                }}
              >
                <Settings size={15} />
                <span>Settings</span>
                <span className="admin-nav-chevron" aria-hidden="true">
                  {settingsMenuOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </span>
              </button>

              {settingsMenuOpen && (
                <div className="admin-nav-children" role="group" aria-label="Settings sections">
                  {SETTINGS_SECTIONS.map(sec => (
                    <button
                      key={sec.id}
                      type="button"
                      className={`admin-nav-child ${
                        adminTab === 'settings' && settingsSection === sec.id ? 'active' : ''
                      }`}
                      onClick={() => chooseSettingsSection(sec.id)}
                    >
                      {SETTINGS_SECTION_ICONS[sec.id]}
                      <span>{sec.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </nav>

        <div className="admin-sidebar-footer">
          <button
            type="button"
            className="admin-sidebar-action"
            onClick={() => go('home')}
          >
            <Store size={14} /> VIEW STOREFRONT
          </button>
          <button
            type="button"
            className="admin-sidebar-action muted-btn"
            onClick={handleLogout}
          >
            <LogOut size={14} /> SIGN OUT
          </button>
        </div>
      </aside>

      {/* MAIN ADMIN CONTENT */}
      <div className="admin-main">
        <div className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              className="admin-mobile-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
            >
              <Menu size={18} />
            </button>
            <div>
              <p className="admin-topbar-crumb">
                ADMIN &nbsp;/&nbsp; {currentMeta.section.toUpperCase()} &nbsp;/&nbsp;{' '}
                {adminTab === 'report'
                  ? `SALES REPORTS  /  ${activeReportMeta.label.toUpperCase()}`
                  : adminTab === 'settings'
                    ? `SETTINGS  /  ${activeSettingsMeta.label.toUpperCase()}`
                    : currentMeta.title.toUpperCase()}
              </p>
              <h1>{currentMeta.title}</h1>
              <p className="muted" style={{ margin: '4px 0 0' }}>{currentMeta.subtitle}</p>
            </div>
          </div>

          <div className="admin-topbar-actions">
            <button
              type="button"
              className="table-action-btn"
              style={{ height: '36px', padding: '0 14px' }}
              onClick={() => chooseTab('report')}
            >
              <BarChart3 size={13} /> Sales Report
            </button>

            <div className="admin-profile-chip" title={`${profileName} (${profileEmail})`}>
              <span className="admin-profile-avatar" aria-hidden="true">{profileInitials}</span>
              <div className="admin-profile-meta">
                <b>{profileName}</b>
                <span>{profileTier}</span>
              </div>
            </div>
          </div>
        </div>

        {/* DEFAULT VIEW: DASHBOARD */}
        {adminTab === 'dashboard' && (
          <div>
            <div className="admin-welcome-bar">
              <div>
                <span className="pdp-eyebrow">SIGNED IN ADMINISTRATOR</span>
                <h2>Welcome back, {profileName}</h2>
                <p className="muted" style={{ margin: '4px 0 0' }}>
                  {profileTier} &nbsp;·&nbsp; {profileEmail}
                </p>
              </div>
              <span className="admin-welcome-badge">{profileInitials} · ACTIVE SESSION</span>
            </div>

            <div className="admin-kpi-grid">
              <div className="admin-kpi-card">
                <small>TOTAL RECORDED REVENUE</small>
                <b>{inr(adminStats.revenue)}</b>
                <span>Live Storefront Orders Total</span>
              </div>
              <div className="admin-kpi-card">
                <small>ORDERS LOGGED</small>
                <b>{adminStats.ordersCount}</b>
                <span>Real-time dispatch pipeline</span>
              </div>
              <div className="admin-kpi-card">
                <small>ACTIVE CATALOG PIECES</small>
                <b>{adminStats.productCount}</b>
                <span>Published luxury pieces</span>
              </div>
              <div className="admin-kpi-card">
                <small>INVENTORY ATTENTION</small>
                <b style={{ color: adminStats.lowStockCount > 0 ? '#b76e27' : '#4a7c59' }}>
                  {adminStats.lowStockCount}
                </b>
                <span>Low-stock alert variants (&lt;{lowStockThreshold} units)</span>
              </div>
            </div>

            <div className="admin-quick-grid">
              <button type="button" className="admin-quick-card" onClick={() => chooseTab('orders')}>
                <Package size={18} />
                <div>
                  <b>Manage Sales Orders</b>
                  <span>Update fulfillment status across {orders.length} order(s)</span>
                </div>
                <ArrowRight size={15} />
              </button>
              <button type="button" className="admin-quick-card" onClick={() => chooseTab('report')}>
                <BarChart3 size={18} />
                <div>
                  <b>View Sales Reports</b>
                  <span>Mock sales analytics, trends & category performance</span>
                </div>
                <ArrowRight size={15} />
              </button>
              <button type="button" className="admin-quick-card" onClick={() => chooseTab('products')}>
                <Edit3 size={18} />
                <div>
                  <b>Catalog & Stock</b>
                  <span>Manage {products.length} pieces & inventory alerts</span>
                </div>
                <ArrowRight size={15} />
              </button>
              <button type="button" className="admin-quick-card" onClick={() => chooseTab('settings')}>
                <Settings size={18} />
                <div>
                  <b>Store &amp; Admin Settings</b>
                  <span>Configure shipping, tax, promo codes, inventory &amp; dropdowns</span>
                </div>
                <ArrowRight size={15} />
              </button>
            </div>

            <div className="admin-card">
              <div className="admin-card-head">
                <div>
                  <p className="pdp-eyebrow">SALES PIPELINE</p>
                  <h2>Recent Client Orders</h2>
                </div>
                <button className="text-link" onClick={() => chooseTab('orders')}>
                  VIEW ALL ORDERS <ArrowRight size={14} />
                </button>
              </div>
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>ORDER ID</th>
                      <th>CLIENT</th>
                      <th>ITEMS</th>
                      <th>AMOUNT</th>
                      <th>STATUS</th>
                      <th>QUICK STATUS UPDATE</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.slice(0, 5).map(o => (
                      <tr key={o.id}>
                        <td><b>{o.id}</b><br /><small className="muted">{o.createdAt}</small></td>
                        <td>{o.customerName}<br /><small className="muted">{o.customerEmail}</small></td>
                        <td>{o.items.length} piece(s)</td>
                        <td><b>{inr(o.totalAmount)}</b></td>
                        <td>
                          <span className={`status-pill ${o.status.toLowerCase().replace(/\s+/g, '')}`}>
                            {o.status.toUpperCase()}
                          </span>
                        </td>
                        <td>
                          <select
                            className={`order-status-select ${o.status.toLowerCase().replace(/\s+/g, '')}`}
                            value={o.status}
                            onChange={e => updateOrderStatus(o.id, e.target.value)}
                          >
                            {!dropdownSettings.orderStatuses.includes(o.status) && (
                              <option value={o.status}>{o.status}</option>
                            )}
                            {dropdownSettings.orderStatuses.map(st => (
                              <option key={st} value={st}>{st}</option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="admin-card" style={{ marginBottom: 0 }}>
              <div className="admin-card-head">
                <div>
                  <p className="pdp-eyebrow">INVENTORY WATCHLIST</p>
                  <h2>Low-Stock Pieces</h2>
                </div>
                <button className="text-link" onClick={() => chooseTab('products')}>
                  MANAGE PRODUCTS <ArrowRight size={14} />
                </button>
              </div>
              {lowStockProducts.length ? (
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>PRODUCT</th>
                        <th>CATEGORY</th>
                        <th>LOWEST VARIANT STOCK</th>
                        <th>PRICE</th>
                        <th>ACTION</th>
                      </tr>
                    </thead>
                    <tbody>
                      {lowStockProducts.slice(0, 5).map(p => {
                        const minStock = Math.min(...p.variants.map(v => v.stock))
                        return (
                          <tr key={p.id}>
                            <td>
                              <div className="admin-prod-cell">
                                <img src={p.image} alt={p.name} />
                                <div>
                                  <b>{p.name}</b>
                                  <small>ID: {p.id}</small>
                                </div>
                              </div>
                            </td>
                            <td>{p.category} · {p.gender}</td>
                            <td>
                              <span className="status-pill processing">{minStock} LEFT</span>
                            </td>
                            <td><b>{inr(p.price)}</b></td>
                            <td>
                              <button
                                type="button"
                                className="table-action-btn"
                                onClick={() => setEditingProduct(p)}
                              >
                                <Edit3 size={12} /> Restock
                              </button>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="muted">All catalog variants are well stocked ({lowStockThreshold}+ units each).</p>
              )}
            </div>
          </div>
        )}

        {/* SALES SECTION: ORDERS */}
        {adminTab === 'orders' && (
          <div>
            <div className="admin-table-toolbar">
              <div className="admin-search-box">
                <Search size={15} />
                <input
                  placeholder="Search order ID or client name..."
                  value={adminOrderSearch}
                  onChange={e => setAdminOrderSearch(e.target.value)}
                />
                {adminOrderSearch && (
                  <button onClick={() => setAdminOrderSearch('')} style={{ border: 0, background: 'none' }}>
                    <X size={13} />
                  </button>
                )}
              </div>

              <div className="admin-filter-group">
                <select
                  value={adminOrderStatus}
                  onChange={e => setAdminOrderStatus(e.target.value)}
                  aria-label="Filter orders by status"
                >
                  <option value="All">All Statuses</option>
                  {dropdownSettings.orderStatuses.map(st => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ORDER ID</th>
                    <th>CUSTOMER & CONTACT</th>
                    <th>ITEMS IN ORDER</th>
                    <th>TOTAL VALUE</th>
                    <th>CURRENT STATUS</th>
                    <th>UPDATE STATUS</th>
                    <th>VIEW</th>
                  </tr>
                </thead>
                <tbody>
                  {orders
                    .filter(
                      o =>
                        (adminOrderStatus === 'All' || o.status === adminOrderStatus) &&
                        (!adminOrderSearch ||
                          o.id.toLowerCase().includes(adminOrderSearch.toLowerCase()) ||
                          o.customerName.toLowerCase().includes(adminOrderSearch.toLowerCase()))
                    )
                    .map(o => (
                      <tr key={o.id}>
                        <td>
                          <b>{o.id}</b>
                          <br />
                          <small className="muted">{o.createdAt}</small>
                        </td>
                        <td>
                          <b>{o.customerName}</b>
                          <br />
                          <small className="muted">{o.customerEmail}</small>
                          <br />
                          <small className="muted">{o.customerPhone}</small>
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                            {o.items.map((it, idx) => (
                              <img
                                key={idx}
                                src={it.image}
                                alt={it.productName}
                                title={`${it.productName} (${it.color}, ${it.size})`}
                                style={{ width: '28px', height: '36px', objectFit: 'cover' }}
                              />
                            ))}
                            <small className="muted" style={{ marginLeft: '4px' }}>
                              {o.items.length} item(s)
                            </small>
                          </div>
                        </td>
                        <td><b>{inr(o.totalAmount)}</b></td>
                        <td>
                          <span className={`status-pill ${o.status.toLowerCase().replace(/\s+/g, '')}`}>
                            {o.status.toUpperCase()}
                          </span>
                        </td>
                        <td>
                          <select
                            className={`order-status-select ${o.status.toLowerCase().replace(/\s+/g, '')}`}
                            value={o.status}
                            onChange={e => updateOrderStatus(o.id, e.target.value)}
                          >
                            {!dropdownSettings.orderStatuses.includes(o.status) && (
                              <option value={o.status}>{o.status}</option>
                            )}
                            {dropdownSettings.orderStatuses.map(st => (
                              <option key={st} value={st}>{st}</option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <button
                            className="table-action-btn"
                            onClick={() => setTrackingOrder(o)}
                            title="Inspect Full Order Details"
                          >
                            <Eye size={13} /> View
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SALES SECTION: REPORT (MOCK DATA ONLY) */}
        {adminTab === 'report' && (
          <AdminSalesReport
            activeSection={reportSection}
            dropdownSettings={dropdownSettings}
            notify={notify}
          />
        )}

        {/* MANAGE SECTION: PRODUCTS */}
        {adminTab === 'products' && (
          <div>
            <div className="admin-table-toolbar">
              <div className="admin-search-box">
                <Search size={15} />
                <input
                  placeholder="Search product name or ID..."
                  value={adminProdSearch}
                  onChange={e => setAdminProdSearch(e.target.value)}
                />
                {adminProdSearch && (
                  <button onClick={() => setAdminProdSearch('')} style={{ border: 0, background: 'none' }}>
                    <X size={13} />
                  </button>
                )}
              </div>

              <div className="admin-filter-group">
                <select
                  value={adminProdCat}
                  onChange={e => setAdminProdCat(e.target.value)}
                  aria-label="Filter products by category"
                >
                  <option value="All">All Categories</option>
                  {dropdownSettings.categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>

                <button
                  className="button-dark"
                  style={{ height: '36px', padding: '0 14px', fontSize: '9px' }}
                  onClick={() => setShowAddModal(true)}
                >
                  <Plus size={13} /> ADD PIECE
                </button>
              </div>
            </div>

            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>PRODUCT</th>
                    <th>CATEGORY & GENDER</th>
                    <th>PRICE</th>
                    <th>ORIGINAL</th>
                    <th>TOTAL STOCK</th>
                    <th>INVENTORY STATUS</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {products
                    .filter(
                      p =>
                        (adminProdCat === 'All' || p.category === adminProdCat) &&
                        (!adminProdSearch ||
                          p.name.toLowerCase().includes(adminProdSearch.toLowerCase()) ||
                          p.id.toLowerCase().includes(adminProdSearch.toLowerCase()))
                    )
                    .map(p => {
                      const totalStock = p.variants.reduce((n, v) => n + v.stock, 0)
                      const isLow = totalStock < lowStockThreshold
                      const isOut = totalStock === 0
                      return (
                        <tr key={p.id}>
                          <td>
                            <div className="admin-prod-cell">
                              <img src={p.image} alt={p.name} />
                              <div>
                                <b>{p.name}</b>
                                <small>ID: {p.id}</small>
                              </div>
                            </div>
                          </td>
                          <td>
                            <b>{p.category}</b>
                            <br />
                            <small className="muted">{p.gender}</small>
                          </td>
                          <td><b>{inr(p.price)}</b></td>
                          <td><del className="muted">{inr(p.original)}</del></td>
                          <td><b>{totalStock} units</b></td>
                          <td>
                            <span
                              className="status-pill"
                              style={{
                                background: isOut ? '#fdf0f0' : isLow ? '#fef7e7' : '#eef7ee',
                                color: isOut ? '#b72b2b' : isLow ? '#9b6b15' : '#2e7d32'
                              }}
                            >
                              {isOut ? 'OUT OF STOCK' : isLow ? 'LOW STOCK' : 'IN STOCK'}
                            </span>
                          </td>
                          <td>
                            <div style={{ display: 'flex', gap: '6px' }}>
                              <button
                                className="table-action-btn"
                                onClick={() => setEditingProduct(p)}
                                title="Edit Price & Details"
                              >
                                <Edit3 size={13} /> Edit
                              </button>
                              <button
                                className="table-action-btn danger"
                                onClick={() => handleDeleteProduct(p.id, p.name)}
                                title="Delete Product"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ADD PIECE MODAL (TRIGGERED FROM PRODUCTS TOOLBAR) */}
        {showAddModal && (
          <div className="size-modal-backdrop" onClick={() => setShowAddModal(false)}>
            <div className="edit-modal" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Add New Piece">
              <div className="edit-modal-head">
                <div>
                  <span className="pdp-eyebrow">CATALOG EXPANSION</span>
                  <h3>Add New Piece or Accessory</h3>
                </div>
                <button type="button" className="size-modal-close" onClick={() => setShowAddModal(false)} aria-label="Close modal">
                  <X size={20} />
                </button>
              </div>

              <form
                onSubmit={e => {
                  handleAddNewProduct(e)
                  if (newProdName.trim()) setShowAddModal(false)
                }}
              >
                <div className="admin-grid-2">
                  <div className="form-group">
                    <label htmlFor="np-name">PIECE NAME *</label>
                    <input
                      id="np-name"
                      required
                      placeholder="e.g. Sculpted Silk Organza Coat"
                      value={newProdName}
                      onChange={e => setNewProdName(e.target.value)}
                    />
                  </div>
                  <div className="admin-grid-2">
                    <div className="form-group">
                      <label htmlFor="np-cat">COLLECTION CATEGORY *</label>
                      <select
                        id="np-cat"
                        value={activeCategory}
                        onChange={e => setNewProdCategory(e.target.value)}
                      >
                        {dropdownSettings.categories.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="np-gender">TARGET AUDIENCE</label>
                      <select
                        id="np-gender"
                        value={activeGender}
                        onChange={e => setNewProdGender(e.target.value)}
                      >
                        {dropdownSettings.genders.map(g => (
                          <option key={g} value={g}>{g}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="admin-grid-3">
                  <div className="form-group">
                    <label htmlFor="np-price">OFFERING PRICE (₹) *</label>
                    <input
                      id="np-price"
                      type="number"
                      required
                      value={newProdPrice}
                      onChange={e => setNewProdPrice(Number(e.target.value))}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="np-orig">ORIGINAL / STRIKE PRICE (₹) *</label>
                    <input
                      id="np-orig"
                      type="number"
                      required
                      value={newProdOriginal}
                      onChange={e => setNewProdOriginal(Number(e.target.value))}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="np-stock">INITIAL STOCK (PIECES) *</label>
                    <input
                      id="np-stock"
                      type="number"
                      required
                      value={newProdStock}
                      onChange={e => setNewProdStock(Number(e.target.value))}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="np-desc">EDITORIAL DESCRIPTION</label>
                  <textarea
                    id="np-desc"
                    rows={3}
                    placeholder="Describe the silhouette, materials, and character of the piece..."
                    value={newProdDesc}
                    onChange={e => setNewProdDesc(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="np-img">HERO IMAGE URL (OR CHOOSE PRESET BELOW)</label>
                  <input
                    id="np-img"
                    required
                    value={newProdImg}
                    onChange={e => setNewProdImg(e.target.value)}
                  />
                  <div className="preset-images-picker">
                    {PRESET_COLLECTION_IMAGES.map((preset, idx) => (
                      <button
                        type="button"
                        key={idx}
                        className={`preset-img-btn ${newProdImg === preset.url ? 'selected' : ''}`}
                        onClick={() => setNewProdImg(preset.url)}
                        title={preset.label}
                      >
                        <img src={preset.url} alt={preset.label} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="admin-grid-2">
                  <div className="form-group">
                    <label htmlFor="np-color-name">PRIMARY COLOURWAY NAME</label>
                    <input
                      id="np-color-name"
                      placeholder="e.g. Midnight Black, Ivory White, Espresso"
                      value={newProdColorName}
                      onChange={e => setNewProdColorName(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="np-color-code">COLOUR HEX CODE</label>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <input
                        id="np-color-code"
                        type="color"
                        style={{ width: '48px', height: '44px', padding: '2px', cursor: 'pointer' }}
                        value={newProdColorCode}
                        onChange={e => setNewProdColorCode(e.target.value)}
                      />
                      <input
                        value={newProdColorCode}
                        onChange={e => setNewProdColorCode(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label>AVAILABLE SIZES</label>
                  <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                    {dropdownSettings.sizes.map(s => (
                      <label key={s} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '11px', cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          checked={newProdSizes.includes(s)}
                          onChange={e => {
                            if (e.target.checked) setNewProdSizes(prev => [...prev, s])
                            else setNewProdSizes(prev => prev.filter(x => x !== s))
                          }}
                        />
                        {s}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label>CATALOG BADGES</label>
                  <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                    <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '11px', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={newProdIsNew}
                        onChange={e => setNewProdIsNew(e.target.checked)}
                      />
                      Mark as New Arrival
                    </label>
                    <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '11px', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={newProdIsBest}
                        onChange={e => setNewProdIsBest(e.target.checked)}
                      />
                      Mark as Best Seller
                    </label>
                    <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '11px', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={newProdIsFeatured}
                        onChange={e => setNewProdIsFeatured(e.target.checked)}
                      />
                      Featured Piece
                    </label>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '14px' }}>
                  <button
                    type="button"
                    className="table-action-btn"
                    onClick={() => setShowAddModal(false)}
                  >
                    CANCEL
                  </button>
                  <button className="button-dark" type="submit">
                    PUBLISH NEW PIECE <ArrowRight size={16} />
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* MANAGE SECTION: SETTINGS */}
        {adminTab === 'settings' && (
          <AdminSettings
            activeSection={settingsSection}
            storeSettings={storeSettings}
            onUpdateStoreSettings={onUpdateStoreSettings}
            onResetStoreSettings={onResetStoreSettings}
            onImportConfiguration={onImportConfiguration}
            onResetDemoData={onResetDemoData}
            dropdownSettings={dropdownSettings}
            onUpdateDropdown={onUpdateDropdown}
            onRenameDropdownOption={onRenameDropdownOption}
            onResetDropdown={onResetDropdown}
            onResetAllDropdowns={onResetAllDropdowns}
          />
        )}
      </div>
    </section>
  )
}
