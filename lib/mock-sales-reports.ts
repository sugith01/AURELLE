export type SalesTimelinePoint = {
  label: string
  revenue: number
  orders: number
  units: number
}

export type CategorySalesRow = {
  category: string
  revenue: number
  units: number
  sharePct: number
  growth: string
}

export type CitySalesRow = {
  city: string
  orders: number
  revenue: number
  sharePct: number
}

export type TopPieceSalesRow = {
  sku: string
  name: string
  category: string
  unitsSold: number
  revenue: number
  marginPct: number
}

export type MockSalesTransaction = {
  id: string
  date: string
  customer: string
  category: string
  items: number
  channel: string
  amount: number
  status: string
}

export type MockSalesReportDataset = {
  periodLabel: string
  summary: {
    totalRevenue: number
    ordersCompleted: number
    unitsSold: number
    avgOrderValue: number
    conversionRate: string
    growthLabel: string
  }
  timeline: SalesTimelinePoint[]
  byCategory: CategorySalesRow[]
  byCity: CitySalesRow[]
  topPieces: TopPieceSalesRow[]
  ledger: MockSalesTransaction[]
}

export const MOCK_SALES_REPORTS: Record<string, MockSalesReportDataset> = {
  'Last 7 Days': {
    periodLabel: '20 Nov – 26 Nov 2026',
    summary: {
      totalRevenue: 418450,
      ordersCompleted: 34,
      unitsSold: 52,
      avgOrderValue: 12307,
      conversionRate: '3.8%',
      growthLabel: '+14.2% vs prior 7 days'
    },
    timeline: [
      { label: '20 Nov', revenue: 44900, orders: 4, units: 6 },
      { label: '21 Nov', revenue: 58950, orders: 5, units: 7 },
      { label: '22 Nov', revenue: 67400, orders: 5, units: 8 },
      { label: '23 Nov', revenue: 49200, orders: 4, units: 6 },
      { label: '24 Nov', revenue: 72100, orders: 6, units: 9 },
      { label: '25 Nov', revenue: 61400, orders: 5, units: 8 },
      { label: '26 Nov', revenue: 64500, orders: 5, units: 8 }
    ],
    byCategory: [
      { category: 'Dresses', revenue: 132400, units: 12, sharePct: 31.6, growth: '+18.4%' },
      { category: 'Formal Wear', revenue: 108900, units: 8, sharePct: 26.0, growth: '+12.1%' },
      { category: 'Accessories', revenue: 69450, units: 13, sharePct: 16.6, growth: '+9.7%' },
      { category: 'Shirts', revenue: 51900, units: 9, sharePct: 12.4, growth: '+6.4%' },
      { category: 'Ethnic Wear', revenue: 35800, units: 5, sharePct: 8.6, growth: '+15.0%' },
      { category: 'Trousers', revenue: 20000, units: 5, sharePct: 4.8, growth: '+4.2%' }
    ],
    byCity: [
      { city: 'Mumbai', orders: 13, revenue: 169200, sharePct: 40.4 },
      { city: 'New Delhi', orders: 9, revenue: 114800, sharePct: 27.4 },
      { city: 'Bengaluru', orders: 7, revenue: 79450, sharePct: 19.0 },
      { city: 'Hyderabad', orders: 5, revenue: 55000, sharePct: 13.2 }
    ],
    topPieces: [
      { sku: 'dress-001', name: 'Satin Column Evening Dress', category: 'Dresses', unitsSold: 8, revenue: 103920, marginPct: 68 },
      { sku: 'm-02', name: 'Italian Wool Suit Jacket', category: 'Formal Wear', unitsSold: 4, revenue: 75960, marginPct: 64 },
      { sku: 'wa-04', name: 'Soft Form Leather Shoulder Bag', category: 'Accessories', unitsSold: 5, revenue: 49950, marginPct: 71 },
      { sku: 'w-02', name: 'The Relaxed Linen Blazer', category: 'Formal Wear', unitsSold: 4, revenue: 35960, marginPct: 62 },
      { sku: 'm-01', name: 'The Modern Oxford Shirt', category: 'Shirts', unitsSold: 6, revenue: 35940, marginPct: 59 }
    ],
    ledger: [
      { id: 'REP-9041', date: '26 Nov 2026', customer: 'Meera Kapoor', category: 'Dresses', items: 2, channel: 'Online Atelier', amount: 22480, status: 'Completed' },
      { id: 'REP-9040', date: '25 Nov 2026', customer: 'Kabir Malhotra', category: 'Formal Wear', items: 1, channel: 'Mumbai Flagship', amount: 22990, status: 'Completed' },
      { id: 'REP-9039', date: '24 Nov 2026', customer: 'Tara Deshmukh', category: 'Accessories', items: 3, channel: 'Online Atelier', amount: 19470, status: 'Completed' },
      { id: 'REP-9038', date: '23 Nov 2026', customer: 'Arjun Nair', category: 'Shirts', items: 2, channel: 'Online Atelier', amount: 11980, status: 'Completed' },
      { id: 'REP-9037', date: '22 Nov 2026', customer: 'Nisha Bedi', category: 'Ethnic Wear', items: 1, channel: 'VIP Concierge', amount: 11490, status: 'Completed' }
    ]
  },
  'Last 30 Days': {
    periodLabel: '28 Oct – 26 Nov 2026',
    summary: {
      totalRevenue: 1742800,
      ordersCompleted: 142,
      unitsSold: 224,
      avgOrderValue: 12273,
      conversionRate: '4.1%',
      growthLabel: '+19.6% vs prior 30 days'
    },
    timeline: [
      { label: 'Wk 1', revenue: 368400, orders: 31, units: 48 },
      { label: 'Wk 2', revenue: 412900, orders: 34, units: 54 },
      { label: 'Wk 3', revenue: 459200, orders: 37, units: 59 },
      { label: 'Wk 4', revenue: 502300, orders: 40, units: 63 }
    ],
    byCategory: [
      { category: 'Dresses', revenue: 512000, units: 47, sharePct: 29.4, growth: '+22.1%' },
      { category: 'Formal Wear', revenue: 438500, units: 31, sharePct: 25.2, growth: '+17.8%' },
      { category: 'Accessories', revenue: 289400, units: 54, sharePct: 16.6, growth: '+24.3%' },
      { category: 'Shirts', revenue: 214900, units: 39, sharePct: 12.3, growth: '+11.5%' },
      { category: 'Ethnic Wear', revenue: 168200, units: 21, sharePct: 9.7, growth: '+29.4%' },
      { category: 'Jeans', revenue: 119800, units: 32, sharePct: 6.8, growth: '+8.9%' }
    ],
    byCity: [
      { city: 'Mumbai', orders: 56, revenue: 698200, sharePct: 40.1 },
      { city: 'New Delhi', orders: 39, revenue: 487500, sharePct: 28.0 },
      { city: 'Bengaluru', orders: 27, revenue: 321100, sharePct: 18.4 },
      { city: 'Hyderabad', orders: 20, revenue: 236000, sharePct: 13.5 }
    ],
    topPieces: [
      { sku: 'dress-001', name: 'Satin Column Evening Dress', category: 'Dresses', unitsSold: 29, revenue: 376710, marginPct: 68 },
      { sku: 'm-10', name: 'Double-Faced Wool Overcoat', category: 'Formal Wear', unitsSold: 11, revenue: 252890, marginPct: 66 },
      { sku: 'm-02', name: 'Italian Wool Suit Jacket', category: 'Formal Wear', unitsSold: 12, revenue: 227880, marginPct: 64 },
      { sku: 'wa-04', name: 'Soft Form Leather Shoulder Bag', category: 'Accessories', unitsSold: 19, revenue: 189810, marginPct: 71 },
      { sku: 'w-10', name: 'Textured Jacquard Co-ord', category: 'Ethnic Wear', unitsSold: 15, revenue: 172350, marginPct: 63 }
    ],
    ledger: [
      { id: 'REP-8994', date: '26 Nov 2026', customer: 'Ananya Sharma', category: 'Dresses', items: 2, channel: 'Online Atelier', amount: 22980, status: 'Completed' },
      { id: 'REP-8981', date: '22 Nov 2026', customer: 'Rohan Verma', category: 'Formal Wear', items: 2, channel: 'Online Atelier', amount: 24980, status: 'Completed' },
      { id: 'REP-8962', date: '18 Nov 2026', customer: 'Sana Merchant', category: 'Accessories', items: 3, channel: 'Mumbai Flagship', amount: 20970, status: 'Completed' },
      { id: 'REP-8948', date: '12 Nov 2026', customer: 'Devika Rao', category: 'Ethnic Wear', items: 2, channel: 'VIP Concierge', amount: 19480, status: 'Completed' },
      { id: 'REP-8930', date: '04 Nov 2026', customer: 'Vikram Singhania', category: 'Formal Wear', items: 1, channel: 'Online Atelier', amount: 22990, status: 'Completed' }
    ]
  },
  'Quarter to Date': {
    periodLabel: '01 Oct – 26 Nov 2026 (Q4)',
    summary: {
      totalRevenue: 3489600,
      ordersCompleted: 279,
      unitsSold: 446,
      avgOrderValue: 12507,
      conversionRate: '4.3%',
      growthLabel: '+23.1% vs Q3 pace'
    },
    timeline: [
      { label: 'Oct W1', revenue: 392000, orders: 32, units: 51 },
      { label: 'Oct W2', revenue: 418500, orders: 34, units: 55 },
      { label: 'Oct W3', revenue: 445000, orders: 36, units: 58 },
      { label: 'Oct W4', revenue: 491300, orders: 39, units: 62 },
      { label: 'Nov W1', revenue: 412000, orders: 33, units: 52 },
      { label: 'Nov W2', revenue: 438900, orders: 35, units: 56 },
      { label: 'Nov W3', revenue: 461400, orders: 36, units: 58 },
      { label: 'Nov W4', revenue: 430500, orders: 34, units: 54 }
    ],
    byCategory: [
      { category: 'Dresses', revenue: 1012400, units: 94, sharePct: 29.0, growth: '+25.4%' },
      { category: 'Formal Wear', revenue: 889200, units: 61, sharePct: 25.5, growth: '+21.0%' },
      { category: 'Accessories', revenue: 561000, units: 106, sharePct: 16.1, growth: '+27.8%' },
      { category: 'Ethnic Wear', revenue: 431000, units: 52, sharePct: 12.3, growth: '+31.2%' },
      { category: 'Shirts', revenue: 356000, units: 68, sharePct: 10.2, growth: '+14.1%' },
      { category: 'Casual Wear', revenue: 240000, units: 65, sharePct: 6.9, growth: '+10.6%' }
    ],
    byCity: [
      { city: 'Mumbai', orders: 109, revenue: 1384200, sharePct: 39.7 },
      { city: 'New Delhi', orders: 79, revenue: 988400, sharePct: 28.3 },
      { city: 'Bengaluru', orders: 54, revenue: 654000, sharePct: 18.7 },
      { city: 'Hyderabad', orders: 37, revenue: 463000, sharePct: 13.3 }
    ],
    topPieces: [
      { sku: 'dress-001', name: 'Satin Column Evening Dress', category: 'Dresses', unitsSold: 58, revenue: 753420, marginPct: 68 },
      { sku: 'm-10', name: 'Double-Faced Wool Overcoat', category: 'Formal Wear', unitsSold: 23, revenue: 528770, marginPct: 66 },
      { sku: 'm-02', name: 'Italian Wool Suit Jacket', category: 'Formal Wear', unitsSold: 24, revenue: 455760, marginPct: 64 },
      { sku: 'w-10', name: 'Textured Jacquard Co-ord', category: 'Ethnic Wear', unitsSold: 31, revenue: 356190, marginPct: 63 },
      { sku: 'wa-04', name: 'Soft Form Leather Shoulder Bag', category: 'Accessories', unitsSold: 34, revenue: 339660, marginPct: 71 }
    ],
    ledger: [
      { id: 'REP-8742', date: '24 Nov 2026', customer: 'Isha Ambani-Sethi', category: 'Dresses', items: 3, channel: 'VIP Concierge', amount: 38970, status: 'Completed' },
      { id: 'REP-8710', date: '15 Nov 2026', customer: 'Karan Johar-Mehta', category: 'Formal Wear', items: 2, channel: 'Mumbai Flagship', amount: 41980, status: 'Completed' },
      { id: 'REP-8689', date: '02 Nov 2026', customer: 'Nandita Bose', category: 'Ethnic Wear', items: 2, channel: 'Online Atelier', amount: 19480, status: 'Completed' },
      { id: 'REP-8640', date: '19 Oct 2026', customer: 'Siddharth Roy', category: 'Shirts', items: 3, channel: 'Online Atelier', amount: 17970, status: 'Completed' },
      { id: 'REP-8601', date: '08 Oct 2026', customer: 'Priya Menon', category: 'Accessories', items: 2, channel: 'Bengaluru Trunk', amount: 15980, status: 'Completed' }
    ]
  },
  'Full Year 2026': {
    periodLabel: '01 Jan – 26 Nov 2026 (YTD)',
    summary: {
      totalRevenue: 14280400,
      ordersCompleted: 1148,
      unitsSold: 1890,
      avgOrderValue: 12439,
      conversionRate: '3.9%',
      growthLabel: '+28.4% YoY'
    },
    timeline: [
      { label: 'Jan', revenue: 920000, orders: 74, units: 120 },
      { label: 'Feb', revenue: 980000, orders: 79, units: 129 },
      { label: 'Mar', revenue: 1120000, orders: 91, units: 148 },
      { label: 'Apr', revenue: 1185000, orders: 96, units: 155 },
      { label: 'May', revenue: 1240000, orders: 99, units: 162 },
      { label: 'Jun', revenue: 1190000, orders: 95, units: 158 },
      { label: 'Jul', revenue: 1295000, orders: 104, units: 170 },
      { label: 'Aug', revenue: 1380000, orders: 111, units: 184 },
      { label: 'Sep', revenue: 1480800, orders: 120, units: 198 },
      { label: 'Oct', revenue: 1746800, orders: 141, units: 226 },
      { label: 'Nov', revenue: 1742800, orders: 138, units: 240 }
    ],
    byCategory: [
      { category: 'Dresses', revenue: 4180000, units: 392, sharePct: 29.3, growth: '+31.0%' },
      { category: 'Formal Wear', revenue: 3560000, units: 248, sharePct: 24.9, growth: '+26.2%' },
      { category: 'Accessories', revenue: 2310000, units: 438, sharePct: 16.2, growth: '+34.5%' },
      { category: 'Shirts', revenue: 1580400, units: 296, sharePct: 11.1, growth: '+19.4%' },
      { category: 'Ethnic Wear', revenue: 1520000, units: 189, sharePct: 10.6, growth: '+36.8%' },
      { category: 'Trousers', revenue: 1130000, units: 327, sharePct: 7.9, growth: '+15.1%' }
    ],
    byCity: [
      { city: 'Mumbai', orders: 452, revenue: 5680400, sharePct: 39.8 },
      { city: 'New Delhi', orders: 324, revenue: 4042000, sharePct: 28.3 },
      { city: 'Bengaluru', orders: 221, revenue: 2678000, sharePct: 18.7 },
      { city: 'Hyderabad', orders: 151, revenue: 1880000, sharePct: 13.2 }
    ],
    topPieces: [
      { sku: 'dress-001', name: 'Satin Column Evening Dress', category: 'Dresses', unitsSold: 214, revenue: 2779860, marginPct: 68 },
      { sku: 'm-02', name: 'Italian Wool Suit Jacket', category: 'Formal Wear', unitsSold: 108, revenue: 2050920, marginPct: 64 },
      { sku: 'm-10', name: 'Double-Faced Wool Overcoat', category: 'Formal Wear', unitsSold: 86, revenue: 1977140, marginPct: 66 },
      { sku: 'wa-04', name: 'Soft Form Leather Shoulder Bag', category: 'Accessories', unitsSold: 142, revenue: 1418580, marginPct: 71 },
      { sku: 'wa-03', name: 'Aurelle No. 04 Eau de Parfum', category: 'Accessories', unitsSold: 219, revenue: 1311810, marginPct: 76 }
    ],
    ledger: [
      { id: 'REP-9041', date: '26 Nov 2026', customer: 'Meera Kapoor', category: 'Dresses', items: 2, channel: 'Online Atelier', amount: 22480, status: 'Completed' },
      { id: 'REP-8812', date: '11 Oct 2026', customer: 'Aarav Khanna', category: 'Formal Wear', items: 2, channel: 'New Delhi Trunk', amount: 41980, status: 'Completed' },
      { id: 'REP-8420', date: '18 Aug 2026', customer: 'Zoya Akhtar-Sen', category: 'Ethnic Wear', items: 3, channel: 'VIP Concierge', amount: 30970, status: 'Completed' },
      { id: 'REP-8104', date: '14 May 2026', customer: 'Rhea Kapoor', category: 'Accessories', items: 4, channel: 'Mumbai Flagship', amount: 28960, status: 'Completed' },
      { id: 'REP-7802', date: '21 Feb 2026', customer: 'Nikhil Kamath', category: 'Shirts', items: 3, channel: 'Bengaluru Trunk', amount: 17970, status: 'Completed' }
    ]
  }
}

export function getMockSalesReport(period: string): MockSalesReportDataset {
  return MOCK_SALES_REPORTS[period] || MOCK_SALES_REPORTS['Last 30 Days']
}
