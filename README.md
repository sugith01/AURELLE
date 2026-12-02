# AURELLE — Luxury Fashion Storefront & Admin Console

A Next.js App Router storefront and executive admin console built with React 19, TypeScript, Tailwind CSS, and Lucide icons. All storefront and admin configuration state persists locally in browser `localStorage` and synchronizes live across the storefront, shopping bag, checkout, and admin console.

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. To access the Admin Console, navigate to `/admin` or sign in from `/login` using the demo administrator account (`admin@aurelle.com`).

---

## Admin Console — Sales Reports (`/admin/report`)

The Sales Reports area (`components/admin/AdminSalesReport.tsx`, backed by `REPORT_SECTIONS` in `lib/store-types.ts` and `lib/mock-sales-reports.ts`) is organized as a collapsible **Sales Reports** parent item in the Admin Console sidebar with **five separate child report sections**, each rendered in **table format** with summary totals and per-report CSV export:

- **Revenue Trend** (`/admin/report/timeline`) — Period interval, orders, units sold, revenue, revenue share, and average order value
- **Sales by City** (`/admin/report/city`) — City, orders, revenue, revenue share, and average order value
- **Sales by Category** (`/admin/report/category`) — Category, units sold, revenue, revenue share, and period growth
- **Top Selling Pieces** (`/admin/report/pieces`) — SKU, piece name, category, units sold, revenue, and gross margin
- **Sales Ledger** (`/admin/report/ledger`) — Report ID, date, client, category, item count, channel, amount, and status

---

## Admin Console — Settings Section (`/admin/settings`)

The Settings area (`components/admin/AdminSettings.tsx`, backed by `StoreSettings`, `DropdownSettings`, and `SETTINGS_SECTIONS` in `lib/store-types.ts`) is organized as a collapsible **Settings** parent item in the Admin Console sidebar with **five separate child sections**. Each child section has its own dedicated view and route:

- **Brand & Storefront** (`/admin/settings/storefront`)
- **Shipping, Tax & Checkout** (`/admin/settings/checkout`)
- **Inventory & Orders** (`/admin/settings/operations`)
- **Dropdown Settings** (`/admin/settings/dropdowns`)
- **Backup & Data** (`/admin/settings/data`)

Store settings persist under the `velora-store-settings` `localStorage` key, and dropdown settings persist under `velora-dropdown-settings`.

### 1. Brand & Storefront (`Brand & Atelier Contact` + `Storefront Controls & Visibility`)

| Setting | Key | Default | Description & Where It Syncs |
| --- | --- | --- | --- |
| **Store / Brand Name** | `storeName` | `AURELLE` | Updates the storefront header wordmark, footer wordmark and copyright, Contact studio heading, PDP eyebrow, and Admin sidebar title. |
| **Studio Location** | `studioLocation` | `Mumbai, India` | Displayed in the storefront footer. |
| **Brand Tagline** | `storeTagline` | `Considered clothing for a life well lived.` | Displayed beneath the wordmark in the storefront footer. |
| **Studio Address** | `studioAddress` | `12, Pali Hill, Mumbai, Maharashtra 400050` | Displayed in the Contact page studio details panel. |
| **Concierge Phone** | `conciergePhone` | `+91 22 4890 1200` | Displayed on the Contact page and inside the Live Order Tracking modal. |
| **Support Email** | `supportEmail` | `hello@velora.in` | Displayed on the Contact page studio details panel. |
| **Show Top Announcement Bar** | `showAnnouncementBar` | `true` | Toggles visibility of the top promotional banner across all storefront pages. |
| **Announcement Banner Text** | `announcementText` | `COMPLIMENTARY SHIPPING ON ORDERS OVER ₹10,000 — DISCOVER THE NEW SEASON` | Customizes the text rendered inside the top announcement bar. |
| **Show Ratings & Client Reviews** | `showProductRatings` | `true` | Toggles star rating badges on product cards and the rating strip + Customer Reviews section on Product Detail Pages. |
| **Show Stock Indicator on Product Page** | `showLowStockOnPdp` | `true` | Toggles the live stock / low-stock urgency indicator banner on Product Detail Pages. |
| **Maintenance / Private Curation Mode** | `maintenanceMode` | `false` | Replaces public storefront pages with a private curation notice while keeping `/admin` and `/login` accessible for administrators. |
| **Maintenance Notice Message** | `maintenanceMessage` | `Our atelier is currently curating the next seasonal release. Please check back shortly.` | Custom message shown to visitors when Maintenance Mode is enabled. |

### 2. Shipping, Tax & Checkout (`Shipping & Return Policies` + `Tax, Checkout Access & Promo Codes`)

| Setting | Key | Default | Description & Where It Syncs |
| --- | --- | --- | --- |
| **Free Shipping Threshold (₹)** | `freeShippingThreshold` | `10000` | Cart subtotals (after privilege discount) at or above this amount receive complimentary shipping in Cart, Checkout, and PDP shipping notes. |
| **Standard Shipping Fee (₹)** | `standardShippingFee` | `250` | Shipping charge applied in Cart and Checkout when an order is below the free shipping threshold. |
| **Estimated Delivery (Days)** | `estimatedDeliveryDays` | `4` | Updates the delivery window shown on Product Detail Pages and calculates the estimated delivery date on new Checkout orders. |
| **Return & Exchange Window (Days)** | `returnWindowDays` | `14` | Updates the doorstep returns & exchanges policy perk on Product Detail Pages. |
| **Prices Include Local Taxes (GST)** | `pricesIncludeTax` | `true` | When enabled, prices are treated as tax-inclusive; when disabled, itemized GST is calculated and added in Cart and Checkout. |
| **GST / Tax Rate (%)** | `taxRatePct` | `12` | Percentage rate used to calculate itemized GST in Cart and Checkout when `pricesIncludeTax` is disabled. |
| **Allow Guest Checkout** | `allowGuestCheckout` | `true` | When disabled, unauthenticated shoppers on `/checkout` are prompted to sign in before placing an order. |
| **Enable Privilege / Promo Codes** | `enablePromoCodes` | `true` | Shows or hides the privilege code input inside the Shopping Bag summary. |
| **Active Promo Code** | `promoCode` | `AURELLE10` | Case-insensitive privilege code accepted in the Shopping Bag to apply a percentage discount. |
| **Promo Discount (%)** | `promoDiscountPct` | `10` | Percentage discount deducted from the bag subtotal when the active privilege code is applied. |

### 3. Inventory & Order Operations (`Inventory Alerts & Order Defaults`)

| Setting | Key | Default | Description & Where It Syncs |
| --- | --- | --- | --- |
| **Low-Stock Alert Threshold (Units)** | `lowStockThreshold` | `8` | Controls when variants trigger low-stock counts on the Admin Dashboard KPIs, Dashboard Watchlist, Manage Products status badges, and PDP stock banner. |
| **Order ID Prefix** | `orderIdPrefix` | `AUR` | Prefix prepended to newly generated Checkout order IDs (e.g., `AUR-48291`). |
| **Default Initial Order Status** | `defaultOrderStatus` | `Processing` | Initial fulfillment status assigned to newly created Checkout orders (selectable from active Order Fulfillment Statuses). |
| **Auto-Decrement Variant Stock on Order** | `autoDecrementStock` | `true` | Automatically deducts ordered item quantities from matching product variant stock levels upon Checkout submission. |

### 4. Synchronized Dropdown Options (`Dropdown Options`)

Manage options (add, rename everywhere, reorder, remove, reset per group, or reset all) for:
- **Collection Categories** (`categories`)
- **Target Audience / Gender** (`genders`)
- **Order Fulfillment Statuses** (`orderStatuses`)
- **Shop Sort Dropdown** (`sortOptions`)
- **Garment Sizes** (`sizes`)
- **Courier & Logistics Partners** (`couriers`)
- **Sales Report Timeframes** (`reportPeriods`)

### 5. Backup & Data (`Configuration Backup & Restore` + `Reset & Sandbox Data`)

- **Export Settings JSON**: Downloads a JSON snapshot (`aurelle-settings-backup-YYYY-MM-DD.json`) containing both `storeSettings` and `dropdownSettings`.
- **Import / Apply JSON Config**: Upload a `.json` backup file or paste JSON configuration to restore `storeSettings` and/or `dropdownSettings` live.
- **Restore Default Store Rules / Dropdowns**: Resets store settings or dropdown options back to factory defaults (`DEFAULT_STORE_SETTINGS` / `DEFAULT_DROPDOWN_SETTINGS`).
- **Restore Demo Catalog & Orders**: Restores the catalog products and order history back to the initial demo dataset.
