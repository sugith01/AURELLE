'use client'

import { useRef, useState } from 'react'
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Check,
  Database,
  Download,
  Edit3,
  Package,
  Plus,
  RotateCcw,
  Save,
  Sliders,
  Store,
  Trash2,
  Truck,
  Upload,
  X
} from 'lucide-react'
import {
  DEFAULT_DROPDOWN_SETTINGS,
  DEFAULT_STORE_SETTINGS,
  DROPDOWN_META,
  DropdownKey,
  DropdownSettings,
  SETTINGS_SECTIONS,
  SettingsSection,
  StoreSettings,
  inr
} from '@/lib/store-types'

const DROPDOWN_KEYS: DropdownKey[] = [
  'categories',
  'genders',
  'orderStatuses',
  'sortOptions',
  'sizes',
  'couriers',
  'reportPeriods'
]

export function AdminSettings({
  activeSection,
  storeSettings,
  onUpdateStoreSettings,
  onResetStoreSettings,
  onImportConfiguration,
  onResetDemoData,
  dropdownSettings,
  onUpdateDropdown,
  onRenameDropdownOption,
  onResetDropdown,
  onResetAllDropdowns
}: {
  activeSection: SettingsSection
  storeSettings: StoreSettings
  onUpdateStoreSettings: (next: StoreSettings, message?: string) => void
  onResetStoreSettings: () => void
  onImportConfiguration: (payload: {
    storeSettings?: Partial<StoreSettings>
    dropdownSettings?: Partial<DropdownSettings>
  }) => void
  onResetDemoData: () => void
  dropdownSettings: DropdownSettings
  onUpdateDropdown: (key: DropdownKey, nextValues: string[], message?: string) => void
  onRenameDropdownOption: (key: DropdownKey, oldValue: string, newValue: string) => void
  onResetDropdown: (key: DropdownKey) => void
  onResetAllDropdowns: () => void
}) {
  const [draft, setDraft] = useState<StoreSettings>(storeSettings)
  const [importJson, setImportJson] = useState('')
  const [importError, setImportError] = useState('')
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  // Dropdown manager state
  const [newInputs, setNewInputs] = useState<Record<string, string>>({})
  const [editingItem, setEditingItem] = useState<{ key: DropdownKey; index: number; value: string } | null>(null)
  const [previewSelections, setPreviewSelections] = useState<Record<string, string>>({})

  const showSection = (section: SettingsSection) => activeSection === section
  const activeSectionMeta =
    SETTINGS_SECTIONS.find(s => s.id === activeSection) || SETTINGS_SECTIONS[0]

  const updateDraft = <K extends keyof StoreSettings>(key: K, value: StoreSettings[K]) => {
    setDraft(prev => ({ ...prev, [key]: value }))
  }

  const toggleSetting = (key: keyof StoreSettings, label: string) => {
    const nextVal = !Boolean(storeSettings[key])
    const updated = { ...storeSettings, [key]: nextVal } as StoreSettings
    onUpdateStoreSettings(updated, `${label} ${nextVal ? 'enabled' : 'disabled'}`)
    setDraft(prev => ({ ...prev, [key]: nextVal }))
  }

  const saveFields = (fields: (keyof StoreSettings)[], message: string) => {
    const patch: Partial<StoreSettings> = {}
    fields.forEach(field => {
      ;(patch as Record<string, unknown>)[field] = draft[field]
    })
    const next: StoreSettings = {
      ...storeSettings,
      ...patch,
      freeShippingThreshold: Math.max(0, Number(draft.freeShippingThreshold) || 0),
      standardShippingFee: Math.max(0, Number(draft.standardShippingFee) || 0),
      estimatedDeliveryDays: Math.max(1, Math.min(30, Number(draft.estimatedDeliveryDays) || 1)),
      returnWindowDays: Math.max(0, Math.min(90, Number(draft.returnWindowDays) || 0)),
      taxRatePct: Math.max(0, Math.min(50, Number(draft.taxRatePct) || 0)),
      promoDiscountPct: Math.max(1, Math.min(90, Number(draft.promoDiscountPct) || 1)),
      lowStockThreshold: Math.max(1, Math.min(200, Number(draft.lowStockThreshold) || 1)),
      storeName: draft.storeName.trim() || DEFAULT_STORE_SETTINGS.storeName,
      orderIdPrefix: (draft.orderIdPrefix.trim().toUpperCase() || DEFAULT_STORE_SETTINGS.orderIdPrefix).slice(0, 6),
      promoCode: draft.promoCode.trim().toUpperCase() || DEFAULT_STORE_SETTINGS.promoCode
    }
    setDraft(next)
    onUpdateStoreSettings(next, message)
  }

  const hasUnsaved = (fields: (keyof StoreSettings)[]) =>
    fields.some(f => draft[f] !== storeSettings[f])

  const handleResetStoreDefaults = () => {
    setDraft(DEFAULT_STORE_SETTINGS)
    onResetStoreSettings()
  }

  const handleExportConfig = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      storeSettings,
      dropdownSettings
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `aurelle-settings-backup-${new Date().toISOString().slice(0, 10)}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  const applyImportedText = (rawText: string) => {
    setImportError('')
    try {
      const parsed = JSON.parse(rawText) as {
        storeSettings?: Partial<StoreSettings>
        dropdownSettings?: Partial<DropdownSettings>
      }
      if (!parsed || typeof parsed !== 'object' || (!parsed.storeSettings && !parsed.dropdownSettings)) {
        setImportError('JSON must contain "storeSettings" and/or "dropdownSettings".')
        return
      }
      onImportConfiguration(parsed)
      if (parsed.storeSettings) {
        setDraft(prev => ({ ...prev, ...parsed.storeSettings }))
      }
      setImportJson('')
    } catch {
      setImportError('Invalid JSON format. Please check the configuration file or snippet.')
    }
  }

  const handleAddOption = (key: DropdownKey) => {
    const raw = (newInputs[key] || '').trim()
    if (!raw) return
    const current = dropdownSettings[key]
    if (current.some(item => item.toLowerCase() === raw.toLowerCase())) {
      onUpdateDropdown(key, current, `"${raw}" already exists in ${DROPDOWN_META[key].title}`)
      return
    }
    const next = [...current, raw]
    onUpdateDropdown(key, next, `Added "${raw}" to ${DROPDOWN_META[key].title}`)
    setNewInputs(prev => ({ ...prev, [key]: '' }))
  }

  const handleDeleteOption = (key: DropdownKey, idx: number) => {
    const current = dropdownSettings[key]
    if (current.length <= 1) {
      onUpdateDropdown(key, current, 'At least one option must remain in each dropdown')
      return
    }
    const removed = current[idx]
    const next = current.filter((_, i) => i !== idx)
    onUpdateDropdown(key, next, `Removed "${removed}" from ${DROPDOWN_META[key].title}`)
  }

  const handleMoveOption = (key: DropdownKey, idx: number, dir: -1 | 1) => {
    const current = [...dropdownSettings[key]]
    const target = idx + dir
    if (target < 0 || target >= current.length) return
    const temp = current[idx]
    current[idx] = current[target]
    current[target] = temp
    onUpdateDropdown(key, current, `Reordered ${DROPDOWN_META[key].title}`)
  }

  const handleSaveEdit = () => {
    if (!editingItem) return
    const trimmed = editingItem.value.trim()
    if (!trimmed) return
    const current = dropdownSettings[editingItem.key]
    const oldValue = current[editingItem.index]
    if (oldValue === trimmed) {
      setEditingItem(null)
      return
    }
    if (current.some((item, i) => i !== editingItem.index && item.toLowerCase() === trimmed.toLowerCase())) {
      onUpdateDropdown(editingItem.key, current, `"${trimmed}" already exists`)
      return
    }
    onRenameDropdownOption(editingItem.key, oldValue, trimmed)
    setEditingItem(null)
  }

  const brandFields: (keyof StoreSettings)[] = [
    'storeName',
    'storeTagline',
    'studioLocation',
    'studioAddress',
    'conciergePhone',
    'supportEmail'
  ]
  const merchFields: (keyof StoreSettings)[] = ['announcementText', 'maintenanceMessage']
  const shippingFields: (keyof StoreSettings)[] = [
    'freeShippingThreshold',
    'standardShippingFee',
    'estimatedDeliveryDays',
    'returnWindowDays',
    'taxRatePct',
    'promoCode',
    'promoDiscountPct'
  ]
  const opsFields: (keyof StoreSettings)[] = [
    'lowStockThreshold',
    'orderIdPrefix',
    'defaultOrderStatus'
  ]

  const totalDropdownOptions = DROPDOWN_KEYS.reduce((sum, k) => sum + dropdownSettings[k].length, 0)

  return (
    <div className="settings-page">
      {/* Section Header */}
      <div className="admin-card">
        <div className="admin-card-head report-head">
          <div>
            <p className="pdp-eyebrow">SETTINGS · {activeSectionMeta.label.toUpperCase()} · LIVE SYNC</p>
            <h2>{activeSectionMeta.title}</h2>
            <p className="muted" style={{ margin: '6px 0 0' }}>
              {activeSectionMeta.subtitle}
            </p>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {activeSection === 'dropdowns' ? (
              <button
                type="button"
                className="table-action-btn"
                style={{ height: '38px', padding: '0 14px' }}
                onClick={onResetAllDropdowns}
              >
                <RotateCcw size={13} /> RESET ALL DROPDOWNS
              </button>
            ) : (
              <button
                type="button"
                className="table-action-btn"
                style={{ height: '38px', padding: '0 14px' }}
                onClick={handleResetStoreDefaults}
              >
                <RotateCcw size={13} /> RESET STORE SETTINGS
              </button>
            )}
          </div>
        </div>

        <div className="settings-summary-strip" style={{ marginBottom: 0 }}>
          <div>
            <Sliders size={15} />
            <span>
              Free shipping over <b>{inr(storeSettings.freeShippingThreshold)}</b> · Standard fee <b>{inr(storeSettings.standardShippingFee)}</b> · Low-stock alert under <b>{storeSettings.lowStockThreshold}</b> units · <b>{totalDropdownOptions}</b> dropdown options active
            </span>
          </div>
          {storeSettings.maintenanceMode && (
            <span className="status-pill cancelled" style={{ flexShrink: 0 }}>
              MAINTENANCE MODE ACTIVE
            </span>
          )}
        </div>
      </div>

      {/* 1. BRAND & STOREFRONT */}
      {showSection('storefront') && (
        <div className="settings-section-block">
          <div className="settings-section-heading">
            <Store size={16} />
            <div>
              <h3>Brand Identity &amp; Storefront Experience</h3>
              <p className="muted">Live branding, announcement banner, product display toggles, and maintenance mode.</p>
            </div>
          </div>

          <div className="settings-grid">
            {/* Brand & Atelier Contact Card */}
            <form
              className="admin-card settings-group-card"
              onSubmit={e => {
                e.preventDefault()
                saveFields(brandFields, 'Brand & atelier contact details updated')
              }}
            >
              <div className="settings-group-head">
                <div>
                  <span className="pdp-eyebrow">Header · Footer · Contact · Tracking</span>
                  <h3>Brand &amp; Atelier Contact</h3>
                  <p className="muted">Updates storefront wordmark, footer metadata, concierge phone, and studio address.</p>
                </div>
              </div>

              <div className="settings-field-grid">
                <label className="settings-field">
                  <span>STORE / BRAND NAME</span>
                  <input
                    value={draft.storeName}
                    onChange={e => updateDraft('storeName', e.target.value)}
                    placeholder="AURELLE"
                    required
                  />
                </label>
                <label className="settings-field">
                  <span>STUDIO LOCATION</span>
                  <input
                    value={draft.studioLocation}
                    onChange={e => updateDraft('studioLocation', e.target.value)}
                    placeholder="Mumbai, India"
                  />
                </label>
                <label className="settings-field wide">
                  <span>BRAND TAGLINE</span>
                  <input
                    value={draft.storeTagline}
                    onChange={e => updateDraft('storeTagline', e.target.value)}
                    placeholder="Considered clothing for a life well lived."
                  />
                </label>
                <label className="settings-field wide">
                  <span>STUDIO ADDRESS</span>
                  <input
                    value={draft.studioAddress}
                    onChange={e => updateDraft('studioAddress', e.target.value)}
                    placeholder="12, Pali Hill, Mumbai, Maharashtra 400050"
                  />
                </label>
                <label className="settings-field">
                  <span>CONCIERGE PHONE</span>
                  <input
                    value={draft.conciergePhone}
                    onChange={e => updateDraft('conciergePhone', e.target.value)}
                    placeholder="+91 22 4890 1200"
                  />
                </label>
                <label className="settings-field">
                  <span>SUPPORT EMAIL</span>
                  <input
                    type="email"
                    value={draft.supportEmail}
                    onChange={e => updateDraft('supportEmail', e.target.value)}
                    placeholder="hello@velora.in"
                  />
                </label>
              </div>

              <div className="settings-card-footer">
                <small className="muted">
                  {hasUnsaved(brandFields) ? 'Unsaved changes pending' : 'Synced across header, footer & contact page'}
                </small>
                <button type="submit" className="button-dark" style={{ height: '38px', padding: '0 16px', fontSize: '9px' }}>
                  <Save size={13} /> SAVE BRAND INFO
                </button>
              </div>
            </form>

            {/* Storefront Visibility & Banner Card */}
            <form
              className="admin-card settings-group-card"
              onSubmit={e => {
                e.preventDefault()
                saveFields(merchFields, 'Storefront banner and display copy updated')
              }}
            >
              <div className="settings-group-head">
                <div>
                  <span className="pdp-eyebrow">Top Bar · Product Cards · PDP · Storefront Access</span>
                  <h3>Storefront Controls &amp; Visibility</h3>
                  <p className="muted">Toggle storefront features immediately or customize banner and maintenance copy.</p>
                </div>
              </div>

              <div className="settings-toggle-list">
                <div className="settings-toggle-row">
                  <div>
                    <b>Show Top Announcement Bar</b>
                    <small className="muted">Display the promotional banner at the top of storefront pages.</small>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={storeSettings.showAnnouncementBar}
                    className={`settings-switch ${storeSettings.showAnnouncementBar ? 'on' : ''}`}
                    onClick={() => toggleSetting('showAnnouncementBar', 'Announcement bar')}
                  >
                    <span />
                  </button>
                </div>

                <div className="settings-toggle-row">
                  <div>
                    <b>Show Ratings &amp; Client Reviews</b>
                    <small className="muted">Display star ratings on product cards and customer reviews on PDP.</small>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={storeSettings.showProductRatings}
                    className={`settings-switch ${storeSettings.showProductRatings ? 'on' : ''}`}
                    onClick={() => toggleSetting('showProductRatings', 'Product ratings & reviews')}
                  >
                    <span />
                  </button>
                </div>

                <div className="settings-toggle-row">
                  <div>
                    <b>Show Stock Indicator on Product Page</b>
                    <small className="muted">Show live unit count and low-stock urgency on Product Detail Pages.</small>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={storeSettings.showLowStockOnPdp}
                    className={`settings-switch ${storeSettings.showLowStockOnPdp ? 'on' : ''}`}
                    onClick={() => toggleSetting('showLowStockOnPdp', 'Product page stock banner')}
                  >
                    <span />
                  </button>
                </div>

                <div className="settings-toggle-row danger-row">
                  <div>
                    <b>Maintenance / Private Curation Mode</b>
                    <small className="muted">Pause public storefront browsing while keeping Admin Console accessible.</small>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={storeSettings.maintenanceMode}
                    className={`settings-switch ${storeSettings.maintenanceMode ? 'on' : ''}`}
                    onClick={() => toggleSetting('maintenanceMode', 'Maintenance mode')}
                  >
                    <span />
                  </button>
                </div>
              </div>

              <div className="settings-field-grid">
                <label className="settings-field wide">
                  <span>ANNOUNCEMENT BANNER TEXT</span>
                  <input
                    value={draft.announcementText}
                    onChange={e => updateDraft('announcementText', e.target.value)}
                    placeholder="COMPLIMENTARY SHIPPING ON ORDERS OVER ₹10,000 — DISCOVER THE NEW SEASON"
                  />
                </label>
                <label className="settings-field wide">
                  <span>MAINTENANCE NOTICE MESSAGE</span>
                  <textarea
                    rows={2}
                    value={draft.maintenanceMessage}
                    onChange={e => updateDraft('maintenanceMessage', e.target.value)}
                  />
                </label>
              </div>

              <div className="settings-card-footer">
                <small className="muted">
                  {hasUnsaved(merchFields) ? 'Unsaved text changes pending' : 'Toggles apply immediately'}
                </small>
                <button type="submit" className="button-dark" style={{ height: '38px', padding: '0 16px', fontSize: '9px' }}>
                  <Save size={13} /> SAVE BANNER COPY
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. SHIPPING, TAX & CHECKOUT */}
      {showSection('checkout') && (
        <div className="settings-section-block">
          <div className="settings-section-heading">
            <Truck size={16} />
            <div>
              <h3>Shipping, Tax &amp; Checkout Rules</h3>
              <p className="muted">Controls live bag totals, delivery promises, GST calculation, guest checkout, and privilege codes.</p>
            </div>
          </div>

          <div className="settings-grid">
            {/* Shipping & Policies Card */}
            <form
              className="admin-card settings-group-card"
              onSubmit={e => {
                e.preventDefault()
                saveFields(
                  ['freeShippingThreshold', 'standardShippingFee', 'estimatedDeliveryDays', 'returnWindowDays'],
                  'Shipping thresholds and delivery policies updated'
                )
              }}
            >
              <div className="settings-group-head">
                <div>
                  <span className="pdp-eyebrow">Cart · Checkout · Product Perks</span>
                  <h3>Shipping &amp; Return Policies</h3>
                  <p className="muted">Automatically recalculates cart shipping fees and updates PDP delivery/return badges.</p>
                </div>
              </div>

              <div className="settings-field-grid">
                <label className="settings-field">
                  <span>FREE SHIPPING THRESHOLD (₹)</span>
                  <input
                    type="number"
                    min={0}
                    step={100}
                    value={draft.freeShippingThreshold}
                    onChange={e => updateDraft('freeShippingThreshold', Number(e.target.value))}
                  />
                </label>
                <label className="settings-field">
                  <span>STANDARD SHIPPING FEE (₹)</span>
                  <input
                    type="number"
                    min={0}
                    step={10}
                    value={draft.standardShippingFee}
                    onChange={e => updateDraft('standardShippingFee', Number(e.target.value))}
                  />
                </label>
                <label className="settings-field">
                  <span>ESTIMATED DELIVERY (DAYS)</span>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    value={draft.estimatedDeliveryDays}
                    onChange={e => updateDraft('estimatedDeliveryDays', Number(e.target.value))}
                  />
                </label>
                <label className="settings-field">
                  <span>RETURN &amp; EXCHANGE WINDOW (DAYS)</span>
                  <input
                    type="number"
                    min={0}
                    max={90}
                    value={draft.returnWindowDays}
                    onChange={e => updateDraft('returnWindowDays', Number(e.target.value))}
                  />
                </label>
              </div>

              <div className="settings-card-footer">
                <small className="muted">
                  Orders ≥ {inr(Number(draft.freeShippingThreshold) || 0)} ship free; otherwise {inr(Number(draft.standardShippingFee) || 0)}.
                </small>
                <button type="submit" className="button-dark" style={{ height: '38px', padding: '0 16px', fontSize: '9px' }}>
                  <Save size={13} /> SAVE SHIPPING RULES
                </button>
              </div>
            </form>

            {/* Tax, Guest Checkout & Privilege Codes Card */}
            <form
              className="admin-card settings-group-card"
              onSubmit={e => {
                e.preventDefault()
                saveFields(
                  ['taxRatePct', 'promoCode', 'promoDiscountPct'],
                  'Tax & privilege code settings updated'
                )
              }}
            >
              <div className="settings-group-head">
                <div>
                  <span className="pdp-eyebrow">Cart · Checkout · Order Totals</span>
                  <h3>Tax, Checkout Access &amp; Promo Codes</h3>
                  <p className="muted">Configure GST calculation mode, guest checkout permissions, and bag discount codes.</p>
                </div>
              </div>

              <div className="settings-toggle-list">
                <div className="settings-toggle-row">
                  <div>
                    <b>Prices Include Local Taxes (GST)</b>
                    <small className="muted">Disable to calculate and display itemized GST on top of subtotal in Cart &amp; Checkout.</small>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={storeSettings.pricesIncludeTax}
                    className={`settings-switch ${storeSettings.pricesIncludeTax ? 'on' : ''}`}
                    onClick={() => toggleSetting('pricesIncludeTax', 'Tax-inclusive pricing')}
                  >
                    <span />
                  </button>
                </div>

                <div className="settings-toggle-row">
                  <div>
                    <b>Allow Guest Checkout</b>
                    <small className="muted">When disabled, shoppers must sign in before completing checkout.</small>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={storeSettings.allowGuestCheckout}
                    className={`settings-switch ${storeSettings.allowGuestCheckout ? 'on' : ''}`}
                    onClick={() => toggleSetting('allowGuestCheckout', 'Guest checkout')}
                  >
                    <span />
                  </button>
                </div>

                <div className="settings-toggle-row">
                  <div>
                    <b>Enable Privilege / Promo Codes</b>
                    <small className="muted">Show privilege code input in the shopping bag summary.</small>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={storeSettings.enablePromoCodes}
                    className={`settings-switch ${storeSettings.enablePromoCodes ? 'on' : ''}`}
                    onClick={() => toggleSetting('enablePromoCodes', 'Privilege promo codes')}
                  >
                    <span />
                  </button>
                </div>
              </div>

              <div className="settings-field-grid">
                <label className="settings-field">
                  <span>GST / TAX RATE (%)</span>
                  <input
                    type="number"
                    min={0}
                    max={50}
                    step={0.5}
                    value={draft.taxRatePct}
                    onChange={e => updateDraft('taxRatePct', Number(e.target.value))}
                    disabled={storeSettings.pricesIncludeTax}
                  />
                </label>
                <label className="settings-field">
                  <span>ACTIVE PROMO CODE</span>
                  <input
                    value={draft.promoCode}
                    onChange={e => updateDraft('promoCode', e.target.value.toUpperCase())}
                    placeholder="AURELLE10"
                    disabled={!storeSettings.enablePromoCodes}
                  />
                </label>
                <label className="settings-field">
                  <span>PROMO DISCOUNT (%)</span>
                  <input
                    type="number"
                    min={1}
                    max={90}
                    value={draft.promoDiscountPct}
                    onChange={e => updateDraft('promoDiscountPct', Number(e.target.value))}
                    disabled={!storeSettings.enablePromoCodes}
                  />
                </label>
              </div>

              <div className="settings-card-footer">
                <small className="muted">
                  {hasUnsaved(shippingFields) ? 'Unsaved checkout changes pending' : 'Live in Cart & Checkout'}
                </small>
                <button type="submit" className="button-dark" style={{ height: '38px', padding: '0 16px', fontSize: '9px' }}>
                  <Save size={13} /> SAVE TAX &amp; PROMO
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. INVENTORY & ORDER OPERATIONS */}
      {showSection('operations') && (
        <div className="settings-section-block">
          <div className="settings-section-heading">
            <Package size={16} />
            <div>
              <h3>Inventory &amp; Order Operations</h3>
              <p className="muted">Control low-stock alert thresholds, order ID formatting, initial status, and stock deduction.</p>
            </div>
          </div>

          <div className="settings-grid">
            <form
              className="admin-card settings-group-card"
              onSubmit={e => {
                e.preventDefault()
                saveFields(opsFields, 'Inventory and order rules updated')
              }}
            >
              <div className="settings-group-head">
                <div>
                  <span className="pdp-eyebrow">Admin Dashboard · Products · Checkout</span>
                  <h3>Inventory Alerts &amp; Order Defaults</h3>
                  <p className="muted">Syncs low-stock watchlists across Dashboard, Manage Products, and Product pages.</p>
                </div>
              </div>

              <div className="settings-field-grid">
                <label className="settings-field">
                  <span>LOW-STOCK ALERT THRESHOLD (UNITS)</span>
                  <input
                    type="number"
                    min={1}
                    max={200}
                    value={draft.lowStockThreshold}
                    onChange={e => updateDraft('lowStockThreshold', Number(e.target.value))}
                  />
                </label>
                <label className="settings-field">
                  <span>ORDER ID PREFIX</span>
                  <input
                    maxLength={6}
                    value={draft.orderIdPrefix}
                    onChange={e => updateDraft('orderIdPrefix', e.target.value.toUpperCase())}
                    placeholder="AUR"
                  />
                </label>
                <label className="settings-field wide">
                  <span>DEFAULT INITIAL ORDER STATUS</span>
                  <select
                    value={
                      dropdownSettings.orderStatuses.includes(draft.defaultOrderStatus)
                        ? draft.defaultOrderStatus
                        : dropdownSettings.orderStatuses[0] || ''
                    }
                    onChange={e => updateDraft('defaultOrderStatus', e.target.value)}
                  >
                    {dropdownSettings.orderStatuses.map(st => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="settings-toggle-list">
                <div className="settings-toggle-row">
                  <div>
                    <b>Auto-Decrement Variant Stock on Order</b>
                    <small className="muted">Automatically deduct purchased quantities from catalog inventory when orders are placed.</small>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={storeSettings.autoDecrementStock}
                    className={`settings-switch ${storeSettings.autoDecrementStock ? 'on' : ''}`}
                    onClick={() => toggleSetting('autoDecrementStock', 'Auto-decrement stock')}
                  >
                    <span />
                  </button>
                </div>
              </div>

              <div className="settings-card-footer">
                <small className="muted">
                  Next order sample: <b>{(draft.orderIdPrefix.trim().toUpperCase() || 'AUR')}-48291</b> ({draft.defaultOrderStatus})
                </small>
                <button type="submit" className="button-dark" style={{ height: '38px', padding: '0 16px', fontSize: '9px' }}>
                  <Save size={13} /> SAVE OPERATIONS
                </button>
              </div>
            </form>

            {/* Quick Operational Summary Card */}
            <div className="admin-card settings-group-card">
              <div className="settings-group-head">
                <div>
                  <span className="pdp-eyebrow">LIVE POLICY SNAPSHOT</span>
                  <h3>Active Operational Rules</h3>
                  <p className="muted">Summary of how your current configuration behaves across storefront and admin.</p>
                </div>
              </div>

              <div className="settings-policy-list">
                <div>
                  <span>Low-stock trigger</span>
                  <b>Variants below {storeSettings.lowStockThreshold} units</b>
                </div>
                <div>
                  <span>New order identifier</span>
                  <b>{storeSettings.orderIdPrefix}-XXXXX → {storeSettings.defaultOrderStatus}</b>
                </div>
                <div>
                  <span>Stock deduction</span>
                  <b>{storeSettings.autoDecrementStock ? 'Automatic on checkout' : 'Manual adjustment only'}</b>
                </div>
                <div>
                  <span>Shipping policy</span>
                  <b>{inr(storeSettings.standardShippingFee)} (Free ≥ {inr(storeSettings.freeShippingThreshold)})</b>
                </div>
                <div>
                  <span>Tax mode</span>
                  <b>
                    {storeSettings.pricesIncludeTax
                      ? 'Tax-inclusive pricing'
                      : `Additive GST (${storeSettings.taxRatePct}%)`}
                  </b>
                </div>
                <div>
                  <span>Privilege code</span>
                  <b>
                    {storeSettings.enablePromoCodes
                      ? `${storeSettings.promoCode} (${storeSettings.promoDiscountPct}% off)`
                      : 'Disabled'}
                  </b>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. DROPDOWN SETTINGS */}
      {showSection('dropdowns') && (
        <div className="settings-section-block">
          <div className="settings-section-heading">
            <Sliders size={16} />
            <div>
              <h3>Synchronized Dropdown Options</h3>
              <p className="muted">Add, rename, reorder, or remove dropdown options across Shop, Product Details, Checkout, Orders, Catalog &amp; Reports.</p>
            </div>
          </div>

          <div className="settings-grid">
            {DROPDOWN_KEYS.map(key => {
              const meta = DROPDOWN_META[key]
              const options = dropdownSettings[key]
              const previewVal = previewSelections[key] && options.includes(previewSelections[key])
                ? previewSelections[key]
                : options[0] || ''

              return (
                <section className="admin-card settings-group-card" key={key}>
                  <div className="settings-group-head">
                    <div>
                      <span className="pdp-eyebrow">{meta.syncedWhere}</span>
                      <h3>{meta.title}</h3>
                      <p className="muted">{meta.subtitle}</p>
                    </div>
                    <button
                      type="button"
                      className="table-action-btn"
                      onClick={() => onResetDropdown(key)}
                      title={`Reset ${meta.title} to default options`}
                    >
                      <RotateCcw size={12} /> Reset
                    </button>
                  </div>

                  {/* Add new option */}
                  <form
                    className="settings-add-row"
                    onSubmit={e => {
                      e.preventDefault()
                      handleAddOption(key)
                    }}
                  >
                    <input
                      value={newInputs[key] || ''}
                      onChange={e => setNewInputs(prev => ({ ...prev, [key]: e.target.value }))}
                      placeholder={meta.placeholder}
                      aria-label={`Add option to ${meta.title}`}
                    />
                    <button type="submit" className="button-dark" style={{ height: '38px', padding: '0 14px', fontSize: '9px' }}>
                      <Plus size={13} /> ADD OPTION
                    </button>
                  </form>

                  {/* Existing options list */}
                  <div className="settings-options-list">
                    {options.map((opt, idx) => {
                      const isEditing = editingItem?.key === key && editingItem.index === idx
                      return (
                        <div className="settings-option-row" key={`${opt}-${idx}`}>
                          {isEditing ? (
                            <div className="settings-edit-inline">
                              <input
                                value={editingItem.value}
                                onChange={e => setEditingItem({ ...editingItem, value: e.target.value })}
                                onKeyDown={e => {
                                  if (e.key === 'Enter') {
                                    e.preventDefault()
                                    handleSaveEdit()
                                  } else if (e.key === 'Escape') {
                                    setEditingItem(null)
                                  }
                                }}
                                autoFocus
                              />
                              <button type="button" className="table-action-btn" onClick={handleSaveEdit} aria-label="Save option">
                                <Check size={12} />
                              </button>
                              <button type="button" className="table-action-btn" onClick={() => setEditingItem(null)} aria-label="Cancel edit">
                                <X size={12} />
                              </button>
                            </div>
                          ) : (
                            <>
                              <div className="settings-option-name">
                                <span className="settings-order-num">{String(idx + 1).padStart(2, '0')}</span>
                                <b>{opt}</b>
                              </div>
                              <div className="settings-option-actions">
                                <button
                                  type="button"
                                  className="table-action-btn"
                                  disabled={idx === 0}
                                  onClick={() => handleMoveOption(key, idx, -1)}
                                  title="Move up"
                                  aria-label={`Move ${opt} up`}
                                >
                                  <ArrowUp size={12} />
                                </button>
                                <button
                                  type="button"
                                  className="table-action-btn"
                                  disabled={idx === options.length - 1}
                                  onClick={() => handleMoveOption(key, idx, 1)}
                                  title="Move down"
                                  aria-label={`Move ${opt} down`}
                                >
                                  <ArrowDown size={12} />
                                </button>
                                <button
                                  type="button"
                                  className="table-action-btn"
                                  onClick={() => setEditingItem({ key, index: idx, value: opt })}
                                  title="Rename option everywhere"
                                  aria-label={`Rename ${opt}`}
                                >
                                  <Edit3 size={12} />
                                </button>
                                <button
                                  type="button"
                                  className="table-action-btn danger"
                                  disabled={options.length <= 1}
                                  onClick={() => handleDeleteOption(key, idx)}
                                  title="Remove option"
                                  aria-label={`Remove ${opt}`}
                                >
                                  <Trash2 size={12} />
                                </button>
                              </div>
                            </>
                          )}
                        </div>
                      )
                    })}
                  </div>

                  {/* Live Preview */}
                  <div className="settings-live-preview">
                    <label>
                      <span>LIVE DROPDOWN PREVIEW ({options.length} options)</span>
                      <select
                        value={previewVal}
                        onChange={e => setPreviewSelections(prev => ({ ...prev, [key]: e.target.value }))}
                      >
                        {options.map(opt => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </label>
                    <small className="muted">
                      Default count: {DEFAULT_DROPDOWN_SETTINGS[key].length} · Active count: {options.length}
                    </small>
                  </div>
                </section>
              )
            })}
          </div>
        </div>
      )}

      {/* 5. BACKUP & DATA MANAGEMENT */}
      {showSection('data') && (
        <div className="settings-section-block">
          <div className="settings-section-heading">
            <Database size={16} />
            <div>
              <h3>Configuration Backup &amp; Data Utilities</h3>
              <p className="muted">Export or import full JSON configurations and reset demo store data safely.</p>
            </div>
          </div>

          <div className="settings-grid">
            <div className="admin-card settings-group-card">
              <div className="settings-group-head">
                <div>
                  <span className="pdp-eyebrow">JSON EXPORT · IMPORT</span>
                  <h3>Configuration Backup &amp; Restore</h3>
                  <p className="muted">Download your store &amp; dropdown settings as JSON, or paste/upload a backup to restore.</p>
                </div>
              </div>

              <div className="settings-backup-actions">
                <button type="button" className="button-dark" style={{ height: '38px', padding: '0 16px', fontSize: '9px' }} onClick={handleExportConfig}>
                  <Download size={13} /> EXPORT SETTINGS JSON
                </button>
                <button
                  type="button"
                  className="table-action-btn"
                  style={{ height: '38px', padding: '0 14px' }}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload size={13} /> UPLOAD JSON FILE
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  style={{ display: 'none' }}
                  onChange={e => {
                    const file = e.target.files?.[0]
                    if (!file) return
                    const reader = new FileReader()
                    reader.onload = () => {
                      if (typeof reader.result === 'string') {
                        applyImportedText(reader.result)
                      }
                    }
                    reader.readAsText(file)
                    e.target.value = ''
                  }}
                />
              </div>

              <label className="settings-field wide">
                <span>OR PASTE CONFIGURATION JSON</span>
                <textarea
                  rows={4}
                  className="settings-json-textarea"
                  placeholder='{"storeSettings": {"freeShippingThreshold": 15000}}'
                  value={importJson}
                  onChange={e => {
                    setImportJson(e.target.value)
                    setImportError('')
                  }}
                />
              </label>

              {importError && (
                <p style={{ color: '#b72b2b', fontSize: '11px', margin: 0 }}>{importError}</p>
              )}

              <div className="settings-card-footer">
                <small className="muted">Persisted automatically in browser localStorage.</small>
                <button
                  type="button"
                  className="table-action-btn"
                  style={{ height: '36px', padding: '0 14px' }}
                  disabled={!importJson.trim()}
                  onClick={() => applyImportedText(importJson)}
                >
                  <Upload size={12} /> APPLY JSON CONFIG
                </button>
              </div>
            </div>

            <div className="admin-card settings-group-card">
              <div className="settings-group-head">
                <div>
                  <span className="pdp-eyebrow">FACTORY RECOVERY</span>
                  <h3>Reset &amp; Sandbox Data</h3>
                  <p className="muted">Restore default settings or reset catalog products and orders to their initial demo state.</p>
                </div>
              </div>

              <div className="settings-danger-list">
                <div className="settings-danger-item">
                  <div>
                    <b>Restore Default Store Rules</b>
                    <small className="muted">Resets brand copy, shipping thresholds, tax, promo code, and operations settings.</small>
                  </div>
                  <button type="button" className="table-action-btn" onClick={handleResetStoreDefaults}>
                    <RotateCcw size={12} /> Reset Store
                  </button>
                </div>

                <div className="settings-danger-item">
                  <div>
                    <b>Restore Default Dropdowns</b>
                    <small className="muted">Resets all 7 dropdown lists back to factory defaults.</small>
                  </div>
                  <button type="button" className="table-action-btn" onClick={onResetAllDropdowns}>
                    <RotateCcw size={12} /> Reset Dropdowns
                  </button>
                </div>

                <div className="settings-danger-item">
                  <div>
                    <b><AlertTriangle size={12} style={{ verticalAlign: 'middle', marginRight: '4px', color: '#b76e27' }} />Restore Demo Catalog &amp; Orders</b>
                    <small className="muted">Replaces custom products and orders with the original curated demo dataset.</small>
                  </div>
                  <button
                    type="button"
                    className="table-action-btn danger"
                    onClick={() => {
                      if (confirm('Restore initial demo catalog products and sample orders? Custom edits will be overwritten.')) {
                        onResetDemoData()
                      }
                    }}
                  >
                    <Trash2 size={12} /> Restore Demo Data
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
