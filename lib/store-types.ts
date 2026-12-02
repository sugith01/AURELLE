export type Variant = {
  colorName: string
  colorCode: string
  images: string[]
  sizes: string[]
  stock: number
}

export type Product = {
  id: string
  name: string
  category: string
  gender: string
  description: string
  price: number
  original: number
  rating: number
  reviews: number
  variants: Variant[]
  featured?: boolean
  new?: boolean
  best?: boolean
  image: string
}

export type UserRole = 'customer' | 'admin'

export type DeliveryAddress = {
  id: string
  label: string
  recipientName: string
  phone: string
  street: string
  landmark?: string
  city: string
  state?: string
  postalCode: string
  country?: string
  isDefault: boolean
}

export type UserAccount = {
  id: string
  name: string
  email: string
  role: UserRole
  phone: string
  altPhone?: string
  dateOfBirth?: string
  genderPreference?: string
  preferredSize?: string
  preferredContact?: string
  country?: string
  styleNotes?: string
  address: string
  city: string
  postalCode: string
  addresses?: DeliveryAddress[]
  memberTier: string
  memberSince: string
}

export type OrderStatus = string

export type OrderItem = {
  productId: string
  productName: string
  color: string
  size: string
  qty: number
  price: number
  image: string
}

export type Order = {
  id: string
  userId: string
  customerName: string
  customerEmail: string
  customerPhone: string
  shippingAddress: string
  city: string
  postalCode: string
  items: OrderItem[]
  totalAmount: number
  status: OrderStatus
  createdAt: string
  trackingNumber: string
  courier: string
  estimatedDelivery: string
}

export type DropdownKey =
  | 'categories'
  | 'genders'
  | 'orderStatuses'
  | 'sortOptions'
  | 'sizes'
  | 'couriers'
  | 'reportPeriods'

export type DropdownSettings = Record<DropdownKey, string[]>

export const DEFAULT_DROPDOWN_SETTINGS: DropdownSettings = {
  categories: [
    'Dresses',
    'Shirts',
    'T-Shirts',
    'Trousers',
    'Jeans',
    'Ethnic Wear',
    'Formal Wear',
    'Casual Wear',
    'Accessories'
  ],
  genders: ['Women', 'Men'],
  orderStatuses: ['Processing', 'Shipped', 'In Transit', 'Delivered', 'Cancelled'],
  sortOptions: [
    'Featured',
    'New Arrivals',
    'Price: Low to High',
    'Price: High to Low',
    'Best Sellers'
  ],
  sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  couriers: [
    'Blue Dart Apex Express',
    'Delhivery Air Express',
    'DHL Luxury Express'
  ],
  reportPeriods: [
    'Last 7 Days',
    'Last 30 Days',
    'Quarter to Date',
    'Full Year 2026'
  ]
}

export const DROPDOWN_META: Record<
  DropdownKey,
  {
    title: string
    subtitle: string
    syncedWhere: string
    placeholder: string
  }
> = {
  categories: {
    title: 'Collection Categories',
    subtitle: 'Controls product category options across storefront filters and admin catalog forms.',
    syncedWhere: 'Shop Filter · Add Piece · Edit Piece · Manage Products · Sales Report',
    placeholder: 'e.g. Outerwear'
  },
  genders: {
    title: 'Target Audience / Gender',
    subtitle: 'Controls audience classification options in catalog creation, editing, and shop filtering.',
    syncedWhere: 'Shop "FOR" Filter · Add Piece · Edit Piece Modal',
    placeholder: 'e.g. Unisex'
  },
  orderStatuses: {
    title: 'Order Fulfillment Statuses',
    subtitle: 'Controls order lifecycle statuses in Dashboard, Orders table, and filters.',
    syncedWhere: 'Admin Dashboard · Manage Orders Filter · Order Status Dropdowns',
    placeholder: 'e.g. Out for Delivery'
  },
  sortOptions: {
    title: 'Shop Sort Dropdown',
    subtitle: 'Controls the sorting options displayed to shoppers in the collection toolbar.',
    syncedWhere: 'Storefront Shop Toolbar Sort Select',
    placeholder: 'e.g. Highest Rated'
  },
  sizes: {
    title: 'Garment Sizes',
    subtitle: 'Controls available size options in product creation and the Product Details size selector.',
    syncedWhere: 'Product Detail Page · Add Piece Form',
    placeholder: 'e.g. XXXL'
  },
  couriers: {
    title: 'Courier & Logistics Partners',
    subtitle: 'Controls selectable shipping carriers during checkout and order fulfillment.',
    syncedWhere: 'Checkout Courier Select · Admin Orders',
    placeholder: 'e.g. FedEx Priority'
  },
  reportPeriods: {
    title: 'Sales Report Timeframes',
    subtitle: 'Controls timeframe dropdown options available on the Sales Reports page.',
    syncedWhere: 'Admin Sales Report Period Filter',
    placeholder: 'e.g. Holiday Season 2026'
  }
}

export const PRESET_COLLECTION_IMAGES = [
  { label: 'Silk Dress', url: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=85' },
  { label: 'Tailored Blazer', url: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=900&q=85' },
  { label: 'Poplin Shirt', url: 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=900&q=85' },
  { label: 'Leather Bag', url: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85' },
  { label: 'Luxury Parfum', url: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85' },
  { label: 'Leather Slides', url: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85' }
]

export type ReportSection =
  | 'timeline'
  | 'city'
  | 'category'
  | 'pieces'
  | 'ledger'

export const REPORT_SECTIONS: {
  id: ReportSection
  label: string
  title: string
  subtitle: string
}[] = [
  {
    id: 'timeline',
    label: 'Revenue Trend',
    title: 'Sales Revenue Trend',
    subtitle: 'Period-by-period sales revenue, order volume, and average order value in table format'
  },
  {
    id: 'city',
    label: 'Sales by City',
    title: 'Sales by City',
    subtitle: 'Regional order volume, revenue breakdown, and revenue share in table format'
  },
  {
    id: 'category',
    label: 'Sales by Category',
    title: 'Sales by Category',
    subtitle: 'Collection-level units sold, revenue share, and period growth in table format'
  },
  {
    id: 'pieces',
    label: 'Top Selling Pieces',
    title: 'Top Selling Pieces',
    subtitle: 'Best-performing catalog pieces with SKU, units sold, revenue, and margin'
  },
  {
    id: 'ledger',
    label: 'Sales Ledger',
    title: 'Recorded Sales Entries',
    subtitle: 'Itemized mock sales transactions with date, client, channel, amount, and status'
  }
]

export type SettingsSection =
  | 'storefront'
  | 'checkout'
  | 'operations'
  | 'dropdowns'
  | 'data'

export const SETTINGS_SECTIONS: {
  id: SettingsSection
  label: string
  title: string
  subtitle: string
}[] = [
  {
    id: 'storefront',
    label: 'Brand & Storefront',
    title: 'Brand & Storefront Settings',
    subtitle: 'Manage store identity, atelier contact details, announcement banner, visibility toggles, and maintenance mode'
  },
  {
    id: 'checkout',
    label: 'Shipping, Tax & Checkout',
    title: 'Shipping, Tax & Checkout Settings',
    subtitle: 'Configure complimentary shipping thresholds, delivery windows, returns, GST rules, guest checkout, and privilege codes'
  },
  {
    id: 'operations',
    label: 'Inventory & Orders',
    title: 'Inventory & Order Settings',
    subtitle: 'Control low-stock alert thresholds, order ID prefixes, default statuses, and automatic stock deduction'
  },
  {
    id: 'dropdowns',
    label: 'Dropdown Settings',
    title: 'Dropdown Settings',
    subtitle: 'Add, rename, reorder, or remove dropdown options synchronized across storefront and admin'
  },
  {
    id: 'data',
    label: 'Backup & Data',
    title: 'Backup & Data Settings',
    subtitle: 'Export or import JSON configuration snapshots and restore factory or demo data'
  }
]

export type StoreSettings = {
  // Brand & Atelier Contact
  storeName: string
  storeTagline: string
  studioLocation: string
  studioAddress: string
  conciergePhone: string
  supportEmail: string

  // Storefront Merchandising & Experience
  showAnnouncementBar: boolean
  announcementText: string
  showProductRatings: boolean
  showLowStockOnPdp: boolean
  maintenanceMode: boolean
  maintenanceMessage: string

  // Shipping, Tax & Checkout
  freeShippingThreshold: number
  standardShippingFee: number
  estimatedDeliveryDays: number
  returnWindowDays: number
  pricesIncludeTax: boolean
  taxRatePct: number
  allowGuestCheckout: boolean
  enablePromoCodes: boolean
  promoCode: string
  promoDiscountPct: number

  // Inventory & Order Operations
  lowStockThreshold: number
  orderIdPrefix: string
  defaultOrderStatus: string
  autoDecrementStock: boolean
}

export const DEFAULT_STORE_SETTINGS: StoreSettings = {
  storeName: 'AURELLE',
  storeTagline: 'Considered clothing for a life well lived.',
  studioLocation: 'Mumbai, India',
  studioAddress: '12, Pali Hill, Mumbai, Maharashtra 400050',
  conciergePhone: '+91 22 4890 1200',
  supportEmail: 'hello@velora.in',

  showAnnouncementBar: true,
  announcementText: 'COMPLIMENTARY SHIPPING ON ORDERS OVER ₹10,000 — DISCOVER THE NEW SEASON',
  showProductRatings: true,
  showLowStockOnPdp: true,
  maintenanceMode: false,
  maintenanceMessage: 'Our atelier is currently curating the next seasonal release. Please check back shortly.',

  freeShippingThreshold: 10000,
  standardShippingFee: 250,
  estimatedDeliveryDays: 4,
  returnWindowDays: 14,
  pricesIncludeTax: true,
  taxRatePct: 12,
  allowGuestCheckout: true,
  enablePromoCodes: true,
  promoCode: 'AURELLE10',
  promoDiscountPct: 10,

  lowStockThreshold: 8,
  orderIdPrefix: 'AUR',
  defaultOrderStatus: 'Processing',
  autoDecrementStock: true
}

export const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`
