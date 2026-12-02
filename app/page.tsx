'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Edit3,
  Heart,
  LogOut,
  MapPin,
  Menu,
  Minus,
  Package,
  Plus,
  RefreshCw,
  RotateCcw,
  Ruler,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Star,
  Trash2,
  Truck,
  User,
  X
} from 'lucide-react'
import { AtelierLoader } from '@/components/AtelierLoader'
import { AdminConsole, AdminTab } from '@/components/admin/AdminConsole'
import {
  DEFAULT_DROPDOWN_SETTINGS,
  DEFAULT_STORE_SETTINGS,
  DROPDOWN_META,
  DropdownKey,
  DropdownSettings,
  DeliveryAddress,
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

const photo = (id: string, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`
const dressPics = [
  photo('photo-1566174053879-31528523f8ae'),
  photo('photo-1595777457583-95e059d581b8'),
  photo('photo-1539008835657-9e8e9680c956')
]

const HERO_SLIDES = [
  {
    image: photo('photo-1539109136881-3be0616acf4b', 2000),
    alt: 'Model wearing the AURELLE new season collection',
    eyebrow: 'THE NEW SEASON · 2025',
    caption: 'THE ART OF GETTING DRESSED — SPRING / SUMMER 25'
  },
  {
    image: photo('photo-1566174053879-31528523f8ae', 2000),
    alt: 'Fluid satin evening silhouette from AURELLE',
    eyebrow: 'UNISEX & EVENING EDIT',
    caption: 'FLUID DRAPES & LUMINOUS SATIN — ATELIER EDITION'
  },
  {
    image: photo('photo-1617137968427-85924c800a22', 2000),
    alt: 'Tailored wool outerwear and contemporary suiting',
    eyebrow: 'ARCHITECTURAL TAILORING',
    caption: 'CONSIDERED PROPORTIONS — CRAFTED FOR EVERY FORM'
  },
  {
    image: photo('photo-1515886657613-9f3515b0c78f', 2000),
    alt: 'Relaxed day-to-evening editorial look from AURELLE',
    eyebrow: 'ATELIER CAPSULE',
    caption: 'EFFORTLESS MOVEMENT — DESIGNED TO BE LIVED IN'
  }
]

const initialProducts: Product[] = [
  {id:'dress-001',name:'Satin Column Evening Dress',category:'Dresses',gender:'Women',description:'Cut from fluid, luminous satin, this floor-sweeping column dress is shaped with a softly draped neckline and a refined open back. An effortless statement for evenings that matter.',price:12990,original:16990,rating:4.9,reviews:42,featured:true,new:true,best:true,image:dressPics[0],variants:[{colorName:'Black',colorCode:'#181818',images:dressPics,sizes:['S','M','L','XL'],stock:15},{colorName:'Burgundy',colorCode:'#7b263b',images:[photo('photo-1595777457583-95e059d581b8'),dressPics[0],dressPics[2]],sizes:['S','M','L','XL'],stock:12},{colorName:'Emerald',colorCode:'#315846',images:[photo('photo-1539008835657-9e8e9680c956'),dressPics[1],dressPics[0]],sizes:['M','L','XL'],stock:8},{colorName:'Ivory',colorCode:'#e9dfcd',images:[photo('photo-1566174053879-31528523f8ae'),dressPics[2],dressPics[1]],sizes:['S','M','L'],stock:5}]},
  {id:'w-02',name:'The Relaxed Linen Blazer',category:'Formal Wear',gender:'Women',description:'An easy, softly tailored blazer in breathable European linen.',price:8990,original:10990,rating:4.8,reviews:28,new:true,best:true,image:photo('photo-1591369822096-ffd140ec948f'),variants:[{colorName:'Sand',colorCode:'#c6b69f',images:[photo('photo-1591369822096-ffd140ec948f'),photo('photo-1551232864-3f0890e580d9')],sizes:['XS','S','M','L'],stock:9},{colorName:'Black',colorCode:'#171717',images:[photo('photo-1551232864-3f0890e580d9'),photo('photo-1591369822096-ffd140ec948f')],sizes:['S','M','L','XL'],stock:6}]},
  {id:'w-03',name:'Sculpted Cotton Poplin Shirt',category:'Shirts',gender:'Women',description:'Crisp cotton poplin, thoughtfully shaped for a modern silhouette.',price:5490,original:6990,rating:4.7,reviews:16,new:true,image:photo('photo-1598554747436-c9293d6a588f'),variants:[{colorName:'White',colorCode:'#f4f2ed',images:[photo('photo-1598554747436-c9293d6a588f'),photo('photo-1598033129183-c4f50c736f10')],sizes:['XS','S','M','L','XL'],stock:20},{colorName:'Blue',colorCode:'#788da4',images:[photo('photo-1598033129183-c4f50c736f10'),photo('photo-1598554747436-c9293d6a588f')],sizes:['S','M','L'],stock:11}]},
  {id:'w-04',name:'The Everyday Straight Jean',category:'Jeans',gender:'Women',description:'A high-rise straight-leg jean with a beautifully lived-in feel.',price:6990,original:8990,rating:4.6,reviews:35,best:true,image:photo('photo-1541099649105-f69ad21f3246'),variants:[{colorName:'Indigo',colorCode:'#26364b',images:[photo('photo-1541099649105-f69ad21f3246'),photo('photo-1542272604-787c3835535d')],sizes:['XS','S','M','L','XL'],stock:12}]},
  {id:'w-05',name:'Soft Drape Midi Dress',category:'Dresses',gender:'Women',description:'A softly gathered midi dress designed for day-to-evening ease.',price:9490,original:11990,rating:4.8,reviews:21,new:true,image:photo('photo-1515886657613-9f3515b0c78f'),variants:[{colorName:'Rose',colorCode:'#bb8280',images:[photo('photo-1515886657613-9f3515b0c78f'),photo('photo-1539109136881-3be0616acf4b')],sizes:['S','M','L'],stock:8},{colorName:'Black',colorCode:'#171717',images:[photo('photo-1539109136881-3be0616acf4b'),photo('photo-1515886657613-9f3515b0c78f')],sizes:['XS','S','M','L'],stock:7}]},
  {id:'w-06',name:'Fine Rib Merino Knit',category:'Casual Wear',gender:'Women',description:'A fine-gauge merino knit with a clean, close-fitting shape.',price:6290,original:7990,rating:4.5,reviews:19,image:photo('photo-1576566588028-4147f3842f27'),variants:[{colorName:'Oat',colorCode:'#d2c6b1',images:[photo('photo-1576566588028-4147f3842f27'),photo('photo-1578587018452-892bacefd3f2')],sizes:['XS','S','M','L'],stock:14}]},
  {id:'w-07',name:'Fluid Wide-Leg Trousers',category:'Trousers',gender:'Women',description:'High-waisted tailoring with a long, fluid drape.',price:7490,original:9490,rating:4.7,reviews:13,best:true,image:photo('photo-1509631179647-0177331693ae'),variants:[{colorName:'Camel',colorCode:'#b38b64',images:[photo('photo-1509631179647-0177331693ae'),photo('photo-1483985988355-763728e1935b')],sizes:['S','M','L','XL'],stock:10}]},
  {id:'w-08',name:'Embroidered Cotton Kurta',category:'Ethnic Wear',gender:'Women',description:'Intricate tonal embroidery brings a quiet refinement to this cotton kurta.',price:7990,original:9990,rating:4.9,reviews:31,image:photo('photo-1583391733956-6c78276477e1'),variants:[{colorName:'Ivory',colorCode:'#e9e0d2',images:[photo('photo-1583391733956-6c78276477e1'),photo('photo-1610030469983-98e550d6193c')],sizes:['S','M','L','XL'],stock:13}]},
  {id:'w-09',name:'Silk Blend Wrap Blouse',category:'Shirts',gender:'Women',description:'A fluid silk-blend blouse with a gentle wrap front.',price:5990,original:7490,rating:4.6,reviews:17,image:photo('photo-1483985988355-763728e1935b'),variants:[{colorName:'Champagne',colorCode:'#d5c09b',images:[photo('photo-1483985988355-763728e1935b'),photo('photo-1529139574466-a303027c1d8b')],sizes:['XS','S','M','L'],stock:10}]},
  {id:'w-10',name:'Textured Jacquard Co-ord',category:'Ethnic Wear',gender:'Women',description:'A contemporary co-ord in richly textured jacquard.',price:11490,original:14490,rating:4.8,reviews:24,best:true,image:photo('photo-1610030469983-98e550d6193c'),variants:[{colorName:'Terracotta',colorCode:'#a55e48',images:[photo('photo-1610030469983-98e550d6193c'),photo('photo-1583391733956-6c78276477e1')],sizes:['S','M','L'],stock:7}]},
  {id:'m-01',name:'The Modern Oxford Shirt',category:'Shirts',gender:'Men',description:'An elevated essential in soft, tightly woven Oxford cotton.',price:5990,original:7490,rating:4.8,reviews:38,new:true,best:true,image:photo('photo-1598033129183-c4f50c736f10'),variants:[{colorName:'Sky',colorCode:'#9bb2c4',images:[photo('photo-1598033129183-c4f50c736f10'),photo('photo-1603252109303-2751441dd157')],sizes:['S','M','L','XL','XXL'],stock:17},{colorName:'White',colorCode:'#efeee9',images:[photo('photo-1603252109303-2751441dd157'),photo('photo-1598033129183-c4f50c736f10')],sizes:['S','M','L','XL'],stock:13}]},
  {id:'m-02',name:'Italian Wool Suit Jacket',category:'Formal Wear',gender:'Men',description:'Precision tailoring in a luxurious Italian wool blend.',price:18990,original:23990,rating:4.9,reviews:22,featured:true,image:photo('photo-1617137968427-85924c800a22'),variants:[{colorName:'Charcoal',colorCode:'#41403f',images:[photo('photo-1617137968427-85924c800a22'),photo('photo-1594938298603-c8148c4dae35')],sizes:['S','M','L','XL'],stock:6},{colorName:'Navy',colorCode:'#263244',images:[photo('photo-1594938298603-c8148c4dae35'),photo('photo-1617137968427-85924c800a22')],sizes:['M','L','XL','XXL'],stock:5}]},
  {id:'m-03',name:'The Premium Pima Tee',category:'T-Shirts',gender:'Men',description:'Made from exceptionally soft long-staple Pima cotton.',price:2990,original:3990,rating:4.7,reviews:46,best:true,image:photo('photo-1521572163474-6864f9cf17ab'),variants:[{colorName:'White',colorCode:'#f6f4ef',images:[photo('photo-1521572163474-6864f9cf17ab'),photo('photo-1503341504253-dff4815485f1')],sizes:['S','M','L','XL','XXL'],stock:24},{colorName:'Olive',colorCode:'#66705a',images:[photo('photo-1503341504253-dff4815485f1'),photo('photo-1521572163474-6864f9cf17ab')],sizes:['S','M','L','XL'],stock:16}]},
  {id:'m-04',name:'Tapered Travel Chino',category:'Trousers',gender:'Men',description:'A versatile, easy-moving chino with refined tapered proportions.',price:6490,original:7990,rating:4.6,reviews:27,new:true,image:photo('photo-1473966968600-fa801b869a1a'),variants:[{colorName:'Stone',colorCode:'#bdb4a6',images:[photo('photo-1473966968600-fa801b869a1a'),photo('photo-1515886657613-9f3515b0c78f')],sizes:['S','M','L','XL','XXL'],stock:19}]},
  {id:'m-05',name:'Washed Selvedge Denim',category:'Jeans',gender:'Men',description:'A classic straight fit in Japanese-inspired washed denim.',price:8990,original:10990,rating:4.8,reviews:34,best:true,image:photo('photo-1542272604-787c3835535d'),variants:[{colorName:'Indigo',colorCode:'#344458',images:[photo('photo-1542272604-787c3835535d'),photo('photo-1512436991641-6745cdb1723f')],sizes:['S','M','L','XL'],stock:11}]},
  {id:'m-06',name:'Linen Camp-Collar Shirt',category:'Casual Wear',gender:'Men',description:'Relaxed linen with a considered camp collar for warm days.',price:4990,original:6490,rating:4.5,reviews:18,new:true,image:photo('photo-1603252109303-2751441dd157'),variants:[{colorName:'Ecru',colorCode:'#e3d9c9',images:[photo('photo-1603252109303-2751441dd157'),photo('photo-1598033129183-c4f50c736f10')],sizes:['S','M','L','XL'],stock:13}]},
  {id:'m-07',name:'Structured Cotton Overshirt',category:'Casual Wear',gender:'Men',description:'A versatile layer in weighty, softly structured cotton twill.',price:7990,original:9990,rating:4.7,reviews:15,image:photo('photo-1515886657613-9f3515b0c78f'),variants:[{colorName:'Moss',colorCode:'#68705b',images:[photo('photo-1515886657613-9f3515b0c78f'),photo('photo-1529139574466-a303027c1d8b')],sizes:['M','L','XL','XXL'],stock:8}]},
  {id:'m-08',name:'Merino Quarter-Zip Knit',category:'Casual Wear',gender:'Men',description:'A fine merino layer with a polished quarter-zip neckline.',price:7490,original:9490,rating:4.8,reviews:20,image:photo('photo-1578587018452-892bacefd3f2'),variants:[{colorName:'Navy',colorCode:'#252d3a',images:[photo('photo-1578587018452-892bacefd3f2'),photo('photo-1576566588028-4147f3842f27')],sizes:['S','M','L','XL'],stock:10}]},
  {id:'m-09',name:'Textured Band-Collar Kurta',category:'Ethnic Wear',gender:'Men',description:'A modern take on traditional tailoring in a breathable cotton weave.',price:5990,original:7490,rating:4.7,reviews:26,image:photo('photo-1610030469983-98e550d6193c'),variants:[{colorName:'Ivory',colorCode:'#e6dfd1',images:[photo('photo-1610030469983-98e550d6193c'),photo('photo-1583391733956-6c78276477e1')],sizes:['S','M','L','XL','XXL'],stock:12}]},
  {id:'m-10',name:'Double-Faced Wool Overcoat',category:'Formal Wear',gender:'Men',description:'A timeless, clean-lined overcoat in warm double-faced wool.',price:22990,original:28990,rating:4.9,reviews:14,featured:true,image:photo('photo-1515886657613-9f3515b0c78f'),variants:[{colorName:'Camel',colorCode:'#ad8962',images:[photo('photo-1515886657613-9f3515b0c78f'),photo('photo-1617137968427-85924c800a22')],sizes:['M','L','XL'],stock:4}]},
  {id:'wa-01',name:'Sculpted Leather Slides',category:'Accessories',gender:'Women',description:'Minimal leather slides with a softly cushioned footbed and a sculpted, easy silhouette.',price:4990,original:6490,rating:4.7,reviews:18,new:true,image:photo('photo-1543163521-1bf539c55dd2'),variants:[{colorName:'Tan',colorCode:'#a57855',images:[photo('photo-1543163521-1bf539c55dd2'),photo('photo-1542291026-7eec264c27ff')],sizes:['S','M','L'],stock:14},{colorName:'Black',colorCode:'#191919',images:[photo('photo-1542291026-7eec264c27ff'),photo('photo-1543163521-1bf539c55dd2')],sizes:['S','M','L'],stock:9}]},
  {id:'wa-02',name:'The Everyday Leather Belt',category:'Accessories',gender:'Women',description:'A refined leather belt finished with a softly brushed gold-tone buckle.',price:3490,original:4490,rating:4.8,reviews:12,image:photo('photo-1624222247344-550fb8c664b1'),variants:[{colorName:'Cognac',colorCode:'#865b3e',images:[photo('photo-1624222247344-550fb8c664b1'),photo('photo-1591561954557-26941169b49e')],sizes:['S','M','L'],stock:11},{colorName:'Black',colorCode:'#191919',images:[photo('photo-1591561954557-26941169b49e'),photo('photo-1624222247344-550fb8c664b1')],sizes:['S','M','L'],stock:8}]},
  {id:'wa-03',name:'Aurelle No. 04 Eau de Parfum',category:'Accessories',gender:'Women',description:'A warm, intimate eau de parfum with notes of rose, amber and soft woods. Presented in a keepsake glass bottle.',price:5990,original:7490,rating:4.9,reviews:33,best:true,image:photo('photo-1594035910387-fea47794261f'),variants:[{colorName:'Rose Amber',colorCode:'#b98b79',images:[photo('photo-1594035910387-fea47794261f'),photo('photo-1541643600914-78b084683601')],sizes:['M'],stock:20}]},
  {id:'wa-04',name:'Soft Form Leather Shoulder Bag',category:'Accessories',gender:'Women',description:'A softly structured shoulder bag in supple leather, sized for everyday essentials.',price:9990,original:12990,rating:4.8,reviews:21,featured:true,image:photo('photo-1584917865442-de89df76afd3'),variants:[{colorName:'Chocolate',colorCode:'#5f4036',images:[photo('photo-1584917865442-de89df76afd3'),photo('photo-1591561954557-26941169b49e')],sizes:['M'],stock:7},{colorName:'Black',colorCode:'#191919',images:[photo('photo-1591561954557-26941169b49e'),photo('photo-1584917865442-de89df76afd3')],sizes:['M'],stock:5}]},
  {id:'ma-01',name:'Leather Poolside Slides',category:'Accessories',gender:'Men',description:'Lightweight leather slides with a cushioned sole for laid-back days and easy travel.',price:4490,original:5990,rating:4.6,reviews:19,new:true,image:photo('photo-1603487742131-4160ec999306'),variants:[{colorName:'Espresso',colorCode:'#4b392e',images:[photo('photo-1603487742131-4160ec999306'),photo('photo-1608256246200-53e635b5b65f')],sizes:['M','L','XL'],stock:13},{colorName:'Black',colorCode:'#191919',images:[photo('photo-1608256246200-53e635b5b65f'),photo('photo-1603487742131-4160ec999306')],sizes:['M','L','XL'],stock:10}]},
  {id:'ma-02',name:'Classic Grain Leather Belt',category:'Accessories',gender:'Men',description:'A wardrobe staple in full-grain leather, finished with a clean brushed-metal buckle.',price:3990,original:4990,rating:4.8,reviews:25,best:true,image:photo('photo-1624222247344-550fb8c664b1'),variants:[{colorName:'Dark Brown',colorCode:'#49352b',images:[photo('photo-1624222247344-550fb8c664b1'),photo('photo-1591561954557-26941169b49e')],sizes:['M','L','XL'],stock:12},{colorName:'Black',colorCode:'#191919',images:[photo('photo-1591561954557-26941169b49e'),photo('photo-1624222247344-550fb8c664b1')],sizes:['M','L','XL'],stock:9}]},
  {id:'ma-03',name:'Aurelle No. 01 Eau de Parfum',category:'Accessories',gender:'Men',description:'A quietly distinctive eau de parfum with notes of vetiver, cedar and black pepper.',price:6490,original:7990,rating:4.9,reviews:29,best:true,image:photo('photo-1541643600914-78b084683601'),variants:[{colorName:'Cedar Vetiver',colorCode:'#8c775b',images:[photo('photo-1541643600914-78b084683601'),photo('photo-1594035910387-fea47794261f')],sizes:['M'],stock:18}]},
  {id:'ma-04',name:'Pebble Leather Card Holder',category:'Accessories',gender:'Men',description:'A compact card holder cut from pebbled leather with four card slots and a central pocket.',price:2990,original:3790,rating:4.7,reviews:16,image:photo('photo-1627123424574-724758594e93'),variants:[{colorName:'Navy',colorCode:'#253248',images:[photo('photo-1627123424574-724758594e93'),photo('photo-1622560480605-d83c853bc5c3')],sizes:['M'],stock:15},{colorName:'Black',colorCode:'#191919',images:[photo('photo-1622560480605-d83c853bc5c3'),photo('photo-1627123424574-724758594e93')],sizes:['M'],stock:11}]}
]

const initialUsers: UserAccount[] = [
  {
    id: 'user-admin',
    name: 'Eleanor Vance',
    email: 'admin@aurelle.com',
    role: 'admin',
    phone: '+91 22 4890 1200',
    altPhone: '+91 98200 11223',
    dateOfBirth: '1988-06-14',
    genderPreference: 'Women',
    preferredSize: 'S',
    preferredContact: 'Email',
    country: 'India',
    styleNotes: 'Prefer natural silk and unlined tailoring.',
    address: '12, Pali Hill Studio',
    city: 'Mumbai, Maharashtra',
    postalCode: '400050',
    addresses: [
      {
        id: 'addr-admin-1',
        label: 'Atelier Studio',
        recipientName: 'Eleanor Vance',
        phone: '+91 22 4890 1200',
        street: '12, Pali Hill Studio',
        landmark: 'Near Pali Naka',
        city: 'Mumbai',
        state: 'Maharashtra',
        postalCode: '400050',
        country: 'India',
        isDefault: true
      }
    ],
    memberTier: 'Atelier Director',
    memberSince: 'January 2023'
  },
  {
    id: 'user-customer',
    name: 'Ananya Sharma',
    email: 'ananya@example.com',
    role: 'customer',
    phone: '+91 98201 44520',
    altPhone: '+91 98201 77810',
    dateOfBirth: '1994-09-22',
    genderPreference: 'Women',
    preferredSize: 'M',
    preferredContact: 'WhatsApp',
    country: 'India',
    styleNotes: 'Prefer relaxed silhouettes, breathable fabrics, and signature gift wrapping.',
    address: 'Flat 402, Sea Pearl, Bandra West',
    city: 'Mumbai, Maharashtra',
    postalCode: '400050',
    addresses: [
      {
        id: 'addr-cust-1',
        label: 'Home',
        recipientName: 'Ananya Sharma',
        phone: '+91 98201 44520',
        street: 'Flat 402, Sea Pearl, Bandra West',
        landmark: 'Opposite Carter Road Promenade',
        city: 'Mumbai',
        state: 'Maharashtra',
        postalCode: '400050',
        country: 'India',
        isDefault: true
      },
      {
        id: 'addr-cust-2',
        label: 'Work / Studio',
        recipientName: 'Ananya Sharma',
        phone: '+91 98201 77810',
        street: 'Suite 804, One BKC, Bandra Kurla Complex',
        landmark: 'C-Wing Reception',
        city: 'Mumbai',
        state: 'Maharashtra',
        postalCode: '400051',
        country: 'India',
        isDefault: false
      }
    ],
    memberTier: 'Atelier Privé VIP',
    memberSince: 'March 2024'
  }
]

const getUserAddresses = (user: UserAccount | null): DeliveryAddress[] => {
  if (!user) return []
  if (user.addresses && user.addresses.length > 0) return user.addresses
  if (!user.address && !user.city && !user.postalCode) return []
  return [
    {
      id: `addr-default-${user.id}`,
      label: 'Home',
      recipientName: user.name,
      phone: user.phone,
      street: user.address || '',
      city: user.city || '',
      postalCode: user.postalCode || '',
      country: user.country || 'India',
      isDefault: true
    }
  ]
}

const syncUserAddresses = (user: UserAccount, nextAddresses: DeliveryAddress[]): UserAccount => {
  const normalized = nextAddresses.length
    ? nextAddresses.some(a => a.isDefault)
      ? nextAddresses
      : nextAddresses.map((a, idx) => ({ ...a, isDefault: idx === 0 }))
    : []
  const def = normalized.find(a => a.isDefault) || normalized[0]
  return {
    ...user,
    addresses: normalized,
    address: def ? def.street : '',
    city: def ? [def.city, def.state].filter(Boolean).join(', ') : '',
    postalCode: def ? def.postalCode : ''
  }
}

const initialOrders: Order[] = [
  {
    id: 'AUR-92841',
    userId: 'user-customer',
    customerName: 'Ananya Sharma',
    customerEmail: 'ananya@example.com',
    customerPhone: '+91 98201 44520',
    shippingAddress: 'Flat 402, Sea Pearl, Bandra West',
    city: 'Mumbai',
    postalCode: '400050',
    items: [
      {
        productId: 'dress-001',
        productName: 'Satin Column Evening Dress',
        color: 'Black',
        size: 'M',
        qty: 1,
        price: 12990,
        image: dressPics[0]
      },
      {
        productId: 'wa-04',
        productName: 'Soft Form Leather Shoulder Bag',
        color: 'Chocolate',
        size: 'M',
        qty: 1,
        price: 9990,
        image: photo('photo-1584917865442-de89df76afd3')
      }
    ],
    totalAmount: 22980,
    status: 'In Transit',
    createdAt: '21 Nov 2026',
    trackingNumber: 'BD-9821440',
    courier: 'Blue Dart Apex Express',
    estimatedDelivery: '26 Nov 2026'
  },
  {
    id: 'AUR-84719',
    userId: 'user-customer',
    customerName: 'Ananya Sharma',
    customerEmail: 'ananya@example.com',
    customerPhone: '+91 98201 44520',
    shippingAddress: 'Flat 402, Sea Pearl, Bandra West',
    city: 'Mumbai',
    postalCode: '400050',
    items: [
      {
        productId: 'w-02',
        productName: 'The Relaxed Linen Blazer',
        color: 'Sand',
        size: 'S',
        qty: 1,
        price: 8990,
        image: photo('photo-1591369822096-ffd140ec948f')
      },
      {
        productId: 'wa-03',
        productName: 'Aurelle No. 04 Eau de Parfum',
        color: 'Rose Amber',
        size: 'M',
        qty: 1,
        price: 5990,
        image: photo('photo-1594035910387-fea47794261f')
      }
    ],
    totalAmount: 14980,
    status: 'Delivered',
    createdAt: '10 Nov 2026',
    trackingNumber: 'DEL-559102',
    courier: 'Delhivery Air Express',
    estimatedDelivery: '14 Nov 2026'
  },
  {
    id: 'AUR-77102',
    userId: 'user-rohan',
    customerName: 'Rohan Verma',
    customerEmail: 'rohan@example.com',
    customerPhone: '+91 98112 55431',
    shippingAddress: 'B-14, Vasant Vihar',
    city: 'New Delhi',
    postalCode: '110057',
    items: [
      {
        productId: 'm-01',
        productName: 'The Modern Oxford Shirt',
        color: 'Sky',
        size: 'L',
        qty: 1,
        price: 5990,
        image: photo('photo-1598033129183-c4f50c736f10')
      },
      {
        productId: 'm-02',
        productName: 'Italian Wool Suit Jacket',
        color: 'Navy',
        size: 'L',
        qty: 1,
        price: 18990,
        image: photo('photo-1594938298603-c8148c4dae35')
      }
    ],
    totalAmount: 24980,
    status: 'Processing',
    createdAt: '22 Nov 2026',
    trackingNumber: 'BD-440192',
    courier: 'Blue Dart Apex Express',
    estimatedDelivery: '28 Nov 2026'
  }
]

type CartLine = { productId: string; color: string; size: string; qty: number }

function ProductCard({
  p,
  onOpen,
  onWish,
  wished,
  showRatings = true
}: {
  p: Product
  onOpen: (id: string) => void
  onWish: (id: string) => void
  wished: boolean
  showRatings?: boolean
}) {
  return (
    <article className="product-card">
      <div
        className="product-photo"
        onClick={() => onOpen(p.id)}
        role="button"
        tabIndex={0}
        aria-label={`View ${p.name}`}
      >
        <img src={p.image} alt={p.name} />
        <button
          className={`wish-btn ${wished ? 'is-wished' : ''}`}
          onClick={e => {
            e.stopPropagation()
            onWish(p.id)
          }}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart size={18} fill={wished ? 'currentColor' : 'none'} />
        </button>
        {p.new && <span className="product-tag">NEW ARRIVAL</span>}
        <button
          className="quick-view"
          onClick={e => {
            e.stopPropagation()
            onOpen(p.id)
          }}
        >
          VIEW PIECE <ArrowRight size={14} />
        </button>
      </div>
      <div className="product-meta">
        <div>
          <span className="product-category">{p.category}</span>
          <h3 onClick={() => onOpen(p.id)}>{p.name}</h3>
        </div>
        {showRatings && (
          <span className="rating">
            <Star size={12} fill="currentColor" /> {p.rating}
          </span>
        )}
      </div>
      <div className="product-bottom">
        <div className="price-line">
          <b>{inr(p.price)}</b>
          <del>{inr(p.original)}</del>
        </div>
        <div className="swatches">
          {p.variants.map(v => (
            <span key={v.colorName} title={v.colorName} style={{ background: v.colorCode }} />
          ))}
        </div>
      </div>
    </article>
  )
}

function SizeGuideModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="size-modal-backdrop" onClick={onClose}>
      <div className="size-modal" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Size Guide">
        <div className="size-modal-header">
          <div>
            <p className="pdp-eyebrow">AURELLE ATELIER · SIZING REFERENCE</p>
            <h3>Garment Measurements Guide</h3>
          </div>
          <button className="size-modal-close" onClick={onClose} aria-label="Close size guide">
            <X size={20} />
          </button>
        </div>
        <div className="size-table-wrap">
          <table className="size-table">
            <thead>
              <tr>
                <th>SIZE</th>
                <th>BUST / CHEST (IN)</th>
                <th>WAIST (IN)</th>
                <th>HIPS (IN)</th>
                <th>LENGTH (IN)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><b>XS</b></td><td>32 - 34″</td><td>25 - 27″</td><td>35 - 37″</td><td>39″</td></tr>
              <tr><td><b>S</b></td><td>34 - 36″</td><td>27 - 29″</td><td>37 - 39″</td><td>40″</td></tr>
              <tr><td><b>M</b></td><td>36 - 38″</td><td>29 - 31″</td><td>39 - 41″</td><td>41″</td></tr>
              <tr><td><b>L</b></td><td>38 - 40″</td><td>31 - 33″</td><td>41 - 43″</td><td>42″</td></tr>
              <tr><td><b>XL</b></td><td>40 - 42″</td><td>33 - 35″</td><td>43 - 45″</td><td>42.5″</td></tr>
              <tr><td><b>XXL</b></td><td>42 - 44″</td><td>35 - 37″</td><td>45 - 47″</td><td>43″</td></tr>
            </tbody>
          </table>
        </div>
        <p className="size-modal-note">
          Measurements represent standard garment dimensions. All silhouettes are tailored with considered ease for movement. For bespoke sizing inquiries, please contact our studio.
        </p>
      </div>
    </div>
  )
}

function LiveTrackingModal({
  order,
  onClose,
  conciergePhone
}: {
  order: Order
  onClose: () => void
  conciergePhone: string
}) {
  const isDelivered = order.status === 'Delivered'
  const isTransit = order.status === 'In Transit' || isDelivered
  const isShipped = order.status === 'Shipped' || isTransit || isDelivered

  return (
    <div className="size-modal-backdrop" onClick={onClose}>
      <div className="track-modal" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Live Tracking">
        <div className="track-header">
          <div>
            <span className={`status-pill ${order.status.toLowerCase().replace(' ', '')}`}>
              {order.status.toUpperCase()}
            </span>
            <h3>Order {order.id} Tracking</h3>
            <p className="muted">Placed on {order.createdAt} · Courier: {order.courier}</p>
          </div>
          <button className="size-modal-close" onClick={onClose} aria-label="Close tracking">
            <X size={20} />
          </button>
        </div>

        <div className="track-info-banner">
          <div>
            <small>WAYBILL / TRACKING CODE</small>
            <b>{order.trackingNumber}</b>
          </div>
          <div>
            <small>ESTIMATED ARRIVAL</small>
            <b>{order.estimatedDelivery}</b>
          </div>
          <div>
            <small>DESTINATION</small>
            <b>{order.city}, {order.postalCode}</b>
          </div>
          <div>
            <small>CURRENT STATUS</small>
            <b style={{ color: 'var(--ink)' }}>{order.status}</b>
          </div>
        </div>

        <div className="track-timeline">
          <div className="timeline-step done">
            <div className="step-dot"><Check size={14} /></div>
            <div className="step-content">
              <h4>Order Confirmed</h4>
              <p>Your selection was verified and placed into tailoring queue.</p>
              <span>{order.createdAt} · Atelier Verification Completed</span>
            </div>
          </div>

          <div className={`timeline-step ${isShipped ? 'done' : 'active'}`}>
            <div className="step-dot">{isShipped ? <Check size={14} /> : <Package size={14} />}</div>
            <div className="step-content">
              <h4>Packaged with Care at Mumbai Atelier</h4>
              <p>Hand-wrapped in signature plastic-free luxury boxes with garment dustbags.</p>
              <span>{isShipped ? 'Completed · Quality Assurance Passed' : 'In Progress at Studio'}</span>
            </div>
          </div>

          <div className={`timeline-step ${isTransit ? 'done' : isShipped ? 'active' : ''}`}>
            <div className="step-dot">{isTransit ? <Check size={14} /> : <Truck size={14} />}</div>
            <div className="step-content">
              <h4>Dispatched with {order.courier}</h4>
              <p>In transit across air express cargo network towards {order.city}.</p>
              <span>{isTransit ? 'En route · Last scanned at regional logistics hub' : 'Pending courier dispatch'}</span>
            </div>
          </div>

          <div className={`timeline-step ${isDelivered ? 'done' : ''}`}>
            <div className="step-dot">{isDelivered ? <Check size={14} /> : <MapPin size={14} />}</div>
            <div className="step-content">
              <h4>Delivery to Your Doorstep</h4>
              <p>{order.shippingAddress}, {order.city}.</p>
              <span>{isDelivered ? `Delivered on ${order.estimatedDelivery}` : `Expected delivery by ${order.estimatedDelivery}`}</span>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--line)', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <small className="muted">Need concierge assistance? Call {conciergePhone}</small>
          <button className="button-dark" onClick={onClose} style={{ height: '36px', padding: '0 18px', fontSize: '9px' }}>
            CLOSE TRACKING
          </button>
        </div>
      </div>
    </div>
  )
}

function ProductDetailPage({
  p,
  color,
  setColor,
  gallery,
  setGallery,
  size,
  setSize,
  qty,
  setQty,
  onAddToCart,
  onToggleWish,
  isWished,
  openProductPage,
  go,
  setGender,
  notify,
  onOpenSizeGuide,
  openTabs,
  toggleTab,
  wishlist,
  allProducts,
  availableSizes,
  storeSettings
}: {
  p: Product
  color: number
  setColor: (n: number) => void
  gallery: number
  setGallery: (n: number) => void
  size: string
  setSize: (s: string) => void
  qty: number
  setQty: React.Dispatch<React.SetStateAction<number>>
  onAddToCart: (p: Product, c: number, s: string, q: number) => void
  onToggleWish: (id: string) => void
  isWished: boolean
  openProductPage: (id: string) => void
  go: (route: string) => void
  setGender: (g: string) => void
  notify: (msg: string) => void
  onOpenSizeGuide: () => void
  openTabs: Record<string, boolean>
  toggleTab: (k: string) => void
  wishlist: string[]
  allProducts: Product[]
  availableSizes: string[]
  storeSettings: StoreSettings
}) {
  const variant = p.variants[color] || p.variants[0]
  const images = variant.images && variant.images.length ? variant.images : [p.image]
  const currentImg = images[gallery] || images[0] || p.image
  const discountPct = Math.round(((p.original - p.price) / p.original) * 100)

  const fabricText = useMemo(() => {
    if (p.category === 'Dresses') return 'Cut from 100% fluid silk satin with a delicate luminous sheen. Sourced sustainably with certified OEKO-TEX® European dyes.'
    if (p.category === 'Formal Wear') return 'Crafted from 100% fine Italian virgin wool blend with a breathable cupro lining. Expertly structured for lasting form.'
    if (p.category === 'Shirts') return '100% Long-staple Egyptian cotton poplin with a silky smooth finish. Finished with natural mother-of-pearl buttons.'
    if (p.category === 'T-Shirts') return '100% Organic Pima cotton jersey (180 GSM). Pre-shrunk for enduring softness through repeated laundering.'
    if (p.category === 'Jeans') return '99% Japanese selvedge cotton denim, 1% elastane for authentic vintage drape and ease of movement.'
    if (p.category === 'Ethnic Wear') return 'Hand-spun and hand-woven chanderi cotton with intricate zari thread embroidery. Created in collaboration with master weavers.'
    if (p.category === 'Casual Wear') return '100% Extra-fine 19.5 micron merino wool knit / pure European washed linen.'
    if (p.category === 'Accessories') return '100% Full-grain vegetable tanned Italian calfskin with brushed antique brass hardware.'
    return 'Consciously sourced natural fibers and premium blends designed for durability, tactile pleasure, and effortless daily care.'
  }, [p.category])

  const fitText = useMemo(() => {
    if (p.gender === 'Women') {
      return 'Model is 5\'10" (178cm) with a 32" bust, 25" waist, and wears size S. Designed for an elegant, fluid drape that gently skims the silhouette.'
    }
    return 'Model is 6\'1" (185cm) with a 38" chest, 31" waist, and wears size M. Cut in a modern tailored silhouette with ease across the shoulders.'
  }, [p.gender])

  const careText = useMemo(() => {
    if (p.category === 'Formal Wear' || p.category === 'Dresses') {
      return 'Specialist dry clean only. Cool iron on reverse with a pressing cloth. Store on a contoured padded hanger.'
    }
    if (p.category === 'Accessories') {
      return 'Wipe clean with a soft dry cloth. Store in the complimentary flannel dustbag away from direct sunlight.'
    }
    return 'Machine wash cold on gentle cycle with similar shades. Line dry in shade. Warm iron if desired.'
  }, [p.category])

  const reviewsList = useMemo(() => [
    { name: 'Aditi Sharma', city: 'Mumbai', rating: 5, date: '12 Nov 2024', title: 'Flawless drape and feel', comment: 'The fabric quality and draping exceeded my expectations. Wore it for an evening occasion and received countless compliments.' },
    { name: 'Vikram Mehta', city: 'Bengaluru', rating: 5, date: '28 Oct 2024', title: 'Exceptional craftsmanship', comment: 'Understated elegance at its finest. The stitching and attention to detail make it worth every rupee.' },
    { name: 'Rhea Sen', city: 'New Delhi', rating: 4.8, date: '15 Oct 2024', title: 'Timeless luxury staple', comment: 'The cut is immaculate. It has quickly become one of the most reliable pieces in my collection.' }
  ], [])

  const relatedProducts = useMemo(() => {
    return allProducts
      .filter(item => item.id !== p.id && (item.gender === p.gender || item.category === p.category))
      .slice(0, 4)
  }, [p.id, p.gender, p.category, allProducts])

  const handleColorChange = (i: number) => {
    setColor(i)
    setGallery(0)
    const nextVar = p.variants[i]
    if (size && !nextVar.sizes.includes(size)) {
      setSize('')
      notify(`Size ${size} is unavailable in ${nextVar.colorName}. Please choose another size.`)
    }
  }

  const handleAdd = () => {
    if (!size) {
      notify('Please select a size')
      return
    }
    if (!variant.sizes.includes(size)) {
      notify('That size is unavailable in this colour')
      return
    }
    onAddToCart(p, color, size, qty)
  }

  return (
    <section className="product-page">
      <div className="pdp-nav-bar">
        <div className="breadcrumb">
          <button onClick={() => go('home')}>HOME</button>
          <span>/</span>
          <button onClick={() => go('shop')}>SHOP</button>
          <span>/</span>
          <button onClick={() => { setGender(p.gender); go('shop') }}>{p.gender.toUpperCase()}</button>
          <span>/</span>
          <b>{p.name.toUpperCase()}</b>
        </div>
        <button className="pdp-back-btn" onClick={() => go('shop')}>
          <ArrowLeft size={14} /> BACK TO SHOP
        </button>
      </div>

      <div className="pdp-layout">
        <div className="pdp-gallery-wrap">
          <div className="pdp-featured-photo">
            <img src={currentImg} alt={`${p.name} in ${variant.colorName}`} />
            <div className="pdp-photo-badges">
              {p.new && <span className="pdp-photo-badge">NEW ARRIVAL</span>}
              {p.best && <span className="pdp-photo-badge dark">BEST SELLER</span>}
            </div>
            <span className="pdp-photo-counter">
              0{gallery + 1} / 0{images.length}
            </span>
          </div>
          {images.length > 1 && (
            <div className="pdp-thumbnails">
              {images.map((im, i) => (
                <button
                  key={im + i}
                  className={`pdp-thumb-btn ${gallery === i ? 'is-active' : ''}`}
                  onClick={() => setGallery(i)}
                  aria-label={`View photo ${i + 1}`}
                >
                  <img src={im} alt={`${p.name} angle ${i + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="pdp-info">
          <p className="pdp-eyebrow">
            {storeSettings.storeName.toUpperCase()} ATELIER &nbsp;·&nbsp; {p.category.toUpperCase()} &nbsp;·&nbsp; {p.gender.toUpperCase()}
          </p>
          <h1 className="pdp-title">{p.name}</h1>

          {storeSettings.showProductRatings && (
            <div className="pdp-rating-strip">
              <div className="pdp-stars">
                <Star size={14} fill="currentColor" />
                <Star size={14} fill="currentColor" />
                <Star size={14} fill="currentColor" />
                <Star size={14} fill="currentColor" />
                <Star size={14} fill="currentColor" />
              </div>
              <span className="pdp-rating-val">{p.rating}</span>
              <span className="pdp-reviews-count">({p.reviews} verified reviews)</span>
              <button
                className="pdp-reviews-link"
                onClick={() => {
                  document.getElementById('pdp-reviews')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                Read Customer Reflections
              </button>
            </div>
          )}

          <div className="pdp-pricing-block">
            <div className="pdp-price-row">
              <span className="pdp-price-curr">{inr(p.price)}</span>
              <span className="pdp-price-orig">{inr(p.original)}</span>
              <span className="pdp-discount-pill">{discountPct}% OFF</span>
            </div>
            <p className="pdp-tax-note">
              {storeSettings.pricesIncludeTax
                ? 'Inclusive of all local taxes.'
                : `Applicable GST (${storeSettings.taxRatePct}%) calculated at checkout.`}{' '}
              Complimentary courier insured shipping on orders over {inr(storeSettings.freeShippingThreshold)}.
            </p>
          </div>

          <p className="pdp-desc">{p.description}</p>

          <div className="pdp-option-group">
            <div className="pdp-option-header">
              <div>COLOUR: <span>{variant.colorName}</span></div>
              <span>{p.variants.length} available colours</span>
            </div>
            <div className="pdp-color-swatches">
              {p.variants.map((v, i) => (
                <button
                  key={v.colorName}
                  className={`pdp-swatch-btn ${color === i ? 'is-selected' : ''}`}
                  style={{ background: v.colorCode }}
                  onClick={() => handleColorChange(i)}
                  aria-label={v.colorName}
                  title={v.colorName}
                />
              ))}
            </div>
          </div>

          <div className="pdp-option-group">
            <div className="pdp-option-header">
              <div>SELECT SIZE: {size && <span>Size {size}</span>}</div>
              <button className="pdp-size-guide-btn" onClick={onOpenSizeGuide}>
                <Ruler size={13} /> Size Guide
              </button>
            </div>
            <div className="pdp-sizes-grid">
              {Array.from(new Set([...availableSizes, ...variant.sizes])).map(s => {
                const available = variant.sizes.includes(s)
                return (
                  <button
                    key={s}
                    disabled={!available}
                    className={`pdp-size-btn ${size === s ? 'is-selected' : ''}`}
                    onClick={() => setSize(s)}
                  >
                    {s}
                  </button>
                )
              })}
            </div>
          </div>

          {storeSettings.showLowStockOnPdp && (
            <div className={`pdp-stock-banner ${variant.stock < storeSettings.lowStockThreshold ? 'low' : ''}`}>
              <span className="pdp-stock-dot" />
              <span>
                {variant.stock < storeSettings.lowStockThreshold
                  ? `Low stock: Only ${variant.stock} pieces remaining in ${variant.colorName}`
                  : `In stock: ${variant.stock} pieces crafted in ${variant.colorName}`}
              </span>
            </div>
          )}

          <div className="pdp-cta-wrap">
            <div className="pdp-qty-control">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} aria-label="Decrease quantity">
                <Minus size={14} />
              </button>
              <span>{qty}</span>
              <button onClick={() => setQty(q => q + 1)} aria-label="Increase quantity">
                <Plus size={14} />
              </button>
            </div>
            <button className="pdp-add-bag-btn" onClick={handleAdd}>
              ADD TO BAG &nbsp;·&nbsp; {inr(p.price * qty)} <ShoppingBag size={16} />
            </button>
          </div>

          <button
            className={`pdp-wish-cta ${isWished ? 'is-wished' : ''}`}
            onClick={() => onToggleWish(p.id)}
          >
            <Heart size={16} fill={isWished ? 'currentColor' : 'none'} />
            {isWished ? 'SAVED TO YOUR WISHLIST' : 'SAVE TO WISHLIST'}
          </button>

          <div className="pdp-perks-box">
            <div className="pdp-perk-item">
              <Truck size={18} />
              <div>
                <strong>Complimentary Express Delivery</strong>
                <p>
                  Delivered within {Math.max(1, storeSettings.estimatedDeliveryDays - 1)}–{storeSettings.estimatedDeliveryDays} business days across India on orders over {inr(storeSettings.freeShippingThreshold)}.
                </p>
              </div>
            </div>
            <div className="pdp-perk-item">
              <RotateCcw size={18} />
              <div>
                <strong>{storeSettings.returnWindowDays}-Day Doorstep Returns & Exchanges</strong>
                <p>Complimentary doorstep pick-up for unworn pieces with tags intact.</p>
              </div>
            </div>
            <div className="pdp-perk-item">
              <ShieldCheck size={18} />
              <div>
                <strong>Artisanal Craftsmanship</strong>
                <p>Ethically woven from premium natural fabrics, designed for longevity.</p>
              </div>
            </div>
          </div>

          <div className="pdp-accordions">
            <div className="pdp-acc-item">
              <button className="pdp-acc-trigger" onClick={() => toggleTab('details')}>
                DETAILS & SILHOUETTE {openTabs.details ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {openTabs.details && (
                <div className="pdp-acc-content">
                  <p>{p.description}</p>
                  <p>{fitText}</p>
                </div>
              )}
            </div>

            <div className="pdp-acc-item">
              <button className="pdp-acc-trigger" onClick={() => toggleTab('fabric')}>
                FABRIC & COMPOSITION {openTabs.fabric ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {openTabs.fabric && (
                <div className="pdp-acc-content">
                  <p>{fabricText}</p>
                </div>
              )}
            </div>

            <div className="pdp-acc-item">
              <button className="pdp-acc-trigger" onClick={() => toggleTab('care')}>
                CARE INSTRUCTIONS {openTabs.care ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {openTabs.care && (
                <div className="pdp-acc-content">
                  <p>{careText}</p>
                </div>
              )}
            </div>

            <div className="pdp-acc-item">
              <button className="pdp-acc-trigger" onClick={() => toggleTab('delivery')}>
                SHIPPING & POLICIES {openTabs.delivery ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {openTabs.delivery && (
                <div className="pdp-acc-content">
                  <p>All {storeSettings.storeName} orders are dispatched in signature plastic-free luxury packaging.</p>
                  <p>
                    Estimated delivery takes up to {storeSettings.estimatedDeliveryDays} business days. Express shipping is complimentary for orders above {inr(storeSettings.freeShippingThreshold)} (otherwise {inr(storeSettings.standardShippingFee)}).
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {storeSettings.showProductRatings && (
        <section className="pdp-reviews-section" id="pdp-reviews">
          <div className="pdp-reviews-header">
            <div>
              <p className="eyebrow">VERIFIED CLIENT REFLECTIONS</p>
              <h2>Customer Reviews</h2>
            </div>
            <div className="rating">
              <Star size={16} fill="currentColor" />
              <b style={{ fontSize: '16px', color: 'var(--ink)' }}>{p.rating}</b>
              <span style={{ color: '#777' }}>based on {p.reviews} verified purchases</span>
            </div>
          </div>
          <div className="pdp-reviews-grid">
            {reviewsList.map((r, idx) => (
              <article key={idx} className="pdp-review-card">
                <div>
                  <div className="pdp-review-card-stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} fill="currentColor" />
                    ))}
                  </div>
                  <h4>{r.title}</h4>
                  <p>"{r.comment}"</p>
                </div>
                <div className="pdp-review-card-author">
                  <b>{r.name} · {r.city}</b>
                  <span>{r.date}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {relatedProducts.length > 0 && (
        <section className="pdp-related-section">
          <div className="section-head">
            <div>
              <p className="eyebrow">CURATED RECOMMENDATIONS</p>
              <h2>Complete the Look</h2>
            </div>
            <button className="text-link" onClick={() => go('shop')}>
              VIEW ALL PIECES <ArrowRight size={16} />
            </button>
          </div>
          <div className="product-grid">
            {relatedProducts.map(rel => (
              <ProductCard
                key={rel.id}
                p={rel}
                onOpen={openProductPage}
                onWish={onToggleWish}
                wished={wishlist.includes(rel.id)}
                showRatings={storeSettings.showProductRatings}
              />
            ))}
          </div>
        </section>
      )}
    </section>
  )
}

export default function Home() {
  const [cart, setCart] = useState<CartLine[]>([])
  const [wishlist, setWishlist] = useState<string[]>([])
  const [ready, setReady] = useState(false)
  const [showLoader, setShowLoader] = useState(true)
  const [loaderLeaving, setLoaderLeaving] = useState(false)
  const [routeTransitioning, setRouteTransitioning] = useState(false)
  const [heroSlide, setHeroSlide] = useState(0)
  const [heroParallax, setHeroParallax] = useState({ x: 0, y: 0 })
  const [products, setProducts] = useState<Product[]>(initialProducts)
  const [orders, setOrders] = useState<Order[]>(initialOrders)
  const [allUsers, setAllUsers] = useState<UserAccount[]>(initialUsers)
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null)

  const [selectedProductId, setSelectedProductId] = useState<string>('dress-001')
  const [color, setColor] = useState(0)
  const [gallery, setGallery] = useState(0)
  const [size, setSize] = useState('')
  const [qty, setQty] = useState(1)
  const [toast, setToast] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [gender, setGender] = useState('All')
  const [sort, setSort] = useState('Featured')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [route, setRoute] = useState('home')
  const [filters, setFilters] = useState(false)
  const [showSizeGuide, setShowSizeGuide] = useState(false)
  const [trackingOrder, setTrackingOrder] = useState<Order | null>(null)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [openTabs, setOpenTabs] = useState<Record<string, boolean>>({
    details: true,
    fabric: true,
    care: false,
    delivery: false
  })

  // Auth form states
  const [authTab, setAuthTab] = useState<'signin' | 'register'>('signin')
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [regName, setRegName] = useState('')
  const [regEmail, setRegEmail] = useState('')
  const [regPassword, setRegPassword] = useState('')
  const [regPhone, setRegPhone] = useState('')
  const [regAddress, setRegAddress] = useState('')
  const [regCity, setRegCity] = useState('')
  const [regPostal, setRegPostal] = useState('')

  // Customer Portal tab & forms
  const [portalTab, setPortalTab] = useState<'orders' | 'profile' | 'addresses' | 'wishlist'>('orders')

  // Profile Details controlled form state
  const [profName, setProfName] = useState('')
  const [profPhone, setProfPhone] = useState('')
  const [profAltPhone, setProfAltPhone] = useState('')
  const [profDob, setProfDob] = useState('')
  const [profGenderPref, setProfGenderPref] = useState('Women')
  const [profSize, setProfSize] = useState('M')
  const [profContact, setProfContact] = useState('Email')
  const [profCountry, setProfCountry] = useState('India')
  const [profStyleNotes, setProfStyleNotes] = useState('')

  // Multiple Delivery Addresses state
  const [showAddressForm, setShowAddressForm] = useState(false)
  const [editingAddressId, setEditingAddressId] = useState<string | null>(null)
  const [addrLabel, setAddrLabel] = useState('Home')
  const [addrRecipient, setAddrRecipient] = useState('')
  const [addrPhone, setAddrPhone] = useState('')
  const [addrStreet, setAddrStreet] = useState('')
  const [addrLandmark, setAddrLandmark] = useState('')
  const [addrCity, setAddrCity] = useState('')
  const [addrState, setAddrState] = useState('')
  const [addrPostal, setAddrPostal] = useState('')
  const [addrCountry, setAddrCountry] = useState('India')
  const [addrIsDefault, setAddrIsDefault] = useState(false)

  // Checkout controlled fields
  const [selectedCheckoutAddressId, setSelectedCheckoutAddressId] = useState<string>('')
  const [coName, setCoName] = useState('')
  const [coEmail, setCoEmail] = useState('')
  const [coPhone, setCoPhone] = useState('')
  const [coAddr, setCoAddr] = useState('')
  const [coCity, setCoCity] = useState('')
  const [coPin, setCoPin] = useState('')

  // Admin tabs & global settings
  const [adminTab, setAdminTab] = useState<AdminTab>('dashboard')
  const [reportSection, setReportSection] = useState<ReportSection>('timeline')
  const [settingsSection, setSettingsSection] = useState<SettingsSection>('storefront')
  const [dropdownSettings, setDropdownSettings] = useState<DropdownSettings>(DEFAULT_DROPDOWN_SETTINGS)
  const [storeSettings, setStoreSettings] = useState<StoreSettings>(DEFAULT_STORE_SETTINGS)
  const [checkoutCourier, setCheckoutCourier] = useState(DEFAULT_DROPDOWN_SETTINGS.couriers[0])
  const [promoInput, setPromoInput] = useState('')
  const [appliedPromoCode, setAppliedPromoCode] = useState('')

  // Add Product Form state
  const [newProdName, setNewProdName] = useState('')
  const [newProdCategory, setNewProdCategory] = useState('Dresses')
  const [newProdGender, setNewProdGender] = useState('Women')
  const [newProdPrice, setNewProdPrice] = useState(7990)
  const [newProdOriginal, setNewProdOriginal] = useState(9990)
  const [newProdDesc, setNewProdDesc] = useState('')
  const [newProdImg, setNewProdImg] = useState(PRESET_COLLECTION_IMAGES[0].url)
  const [newProdColorName, setNewProdColorName] = useState('Noir')
  const [newProdColorCode, setNewProdColorCode] = useState('#191919')
  const [newProdStock, setNewProdStock] = useState(15)
  const [newProdSizes, setNewProdSizes] = useState<string[]>(['S', 'M', 'L'])
  const [newProdIsNew, setNewProdIsNew] = useState(true)
  const [newProdIsBest, setNewProdIsBest] = useState(false)
  const [newProdIsFeatured, setNewProdIsFeatured] = useState(true)

  useEffect(() => {
    try {
      const storedCart = localStorage.getItem('velora-cart')
      if (storedCart) setCart(JSON.parse(storedCart))

      const storedWishlist = localStorage.getItem('velora-wishlist')
      if (storedWishlist) setWishlist(JSON.parse(storedWishlist))

      const storedProds = localStorage.getItem('velora-products')
      if (storedProds) setProducts(JSON.parse(storedProds))

      const storedOrders = localStorage.getItem('velora-orders')
      if (storedOrders) setOrders(JSON.parse(storedOrders))

      const storedUsers = localStorage.getItem('velora-users')
      if (storedUsers) setAllUsers(JSON.parse(storedUsers))

      const storedUser = localStorage.getItem('velora-user')
      if (storedUser) setCurrentUser(JSON.parse(storedUser))

      const storedDropdowns = localStorage.getItem('velora-dropdown-settings')
      if (storedDropdowns) {
        const parsed = JSON.parse(storedDropdowns) as Partial<DropdownSettings>
        setDropdownSettings({
          categories: Array.isArray(parsed.categories) && parsed.categories.length ? parsed.categories : DEFAULT_DROPDOWN_SETTINGS.categories,
          genders: Array.isArray(parsed.genders) && parsed.genders.length ? parsed.genders : DEFAULT_DROPDOWN_SETTINGS.genders,
          orderStatuses: Array.isArray(parsed.orderStatuses) && parsed.orderStatuses.length ? parsed.orderStatuses : DEFAULT_DROPDOWN_SETTINGS.orderStatuses,
          sortOptions: Array.isArray(parsed.sortOptions) && parsed.sortOptions.length ? parsed.sortOptions : DEFAULT_DROPDOWN_SETTINGS.sortOptions,
          sizes: Array.isArray(parsed.sizes) && parsed.sizes.length ? parsed.sizes : DEFAULT_DROPDOWN_SETTINGS.sizes,
          couriers: Array.isArray(parsed.couriers) && parsed.couriers.length ? parsed.couriers : DEFAULT_DROPDOWN_SETTINGS.couriers,
          reportPeriods: Array.isArray(parsed.reportPeriods) && parsed.reportPeriods.length ? parsed.reportPeriods : DEFAULT_DROPDOWN_SETTINGS.reportPeriods
        })
      }

      const storedStoreSettings = localStorage.getItem('velora-store-settings')
      if (storedStoreSettings) {
        const parsed = JSON.parse(storedStoreSettings) as Partial<StoreSettings>
        setStoreSettings({ ...DEFAULT_STORE_SETTINGS, ...parsed })
      }
    } catch {}
    setReady(true)

    const sync = () => {
      const parts = (window.location.pathname || '').split('/').filter(Boolean)
      const r = parts[0] || 'home'
      setRoute(r)
      if (r === 'admin') {
        const sub = parts[1] as AdminTab | undefined
        const validTabs: AdminTab[] = ['dashboard', 'orders', 'report', 'products', 'settings']
        const nextTab = sub && validTabs.includes(sub) ? sub : 'dashboard'
        setAdminTab(nextTab)
        if (nextTab === 'report') {
          const sec = parts[2] as ReportSection | undefined
          const validSecs = REPORT_SECTIONS.map(s => s.id)
          setReportSection(sec && validSecs.includes(sec) ? sec : 'timeline')
        }
        if (nextTab === 'settings') {
          const sec = parts[2] as SettingsSection | undefined
          const validSecs = SETTINGS_SECTIONS.map(s => s.id)
          setSettingsSection(sec && validSecs.includes(sec) ? sec : 'storefront')
        }
      }
      if (r === 'product' && parts[1]) {
        setSelectedProductId(parts[1])
        setColor(0)
        setGallery(0)
        setSize('')
        setQty(1)
      }
    }

    sync()
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  useEffect(() => {
    if (ready) localStorage.setItem('velora-cart', JSON.stringify(cart))
  }, [cart, ready])

  useEffect(() => {
    if (ready) localStorage.setItem('velora-wishlist', JSON.stringify(wishlist))
  }, [wishlist, ready])

  useEffect(() => {
    if (ready) localStorage.setItem('velora-products', JSON.stringify(products))
  }, [products, ready])

  useEffect(() => {
    if (ready) localStorage.setItem('velora-orders', JSON.stringify(orders))
  }, [orders, ready])

  useEffect(() => {
    if (ready) localStorage.setItem('velora-users', JSON.stringify(allUsers))
  }, [allUsers, ready])

  useEffect(() => {
    if (ready) {
      if (currentUser) localStorage.setItem('velora-user', JSON.stringify(currentUser))
      else localStorage.removeItem('velora-user')
    }
  }, [currentUser, ready])

  useEffect(() => {
    if (currentUser) {
      setProfName(currentUser.name || '')
      setProfPhone(currentUser.phone || '')
      setProfAltPhone(currentUser.altPhone || '')
      setProfDob(currentUser.dateOfBirth || '')
      setProfGenderPref(currentUser.genderPreference || 'Women')
      setProfSize(currentUser.preferredSize || 'M')
      setProfContact(currentUser.preferredContact || 'Email')
      setProfCountry(currentUser.country || 'India')
      setProfStyleNotes(currentUser.styleNotes || '')

      const userAddrs = getUserAddresses(currentUser)
      const def = userAddrs.find(a => a.isDefault) || userAddrs[0]
      setSelectedCheckoutAddressId(def?.id || '')
      setCoName(def?.recipientName || currentUser.name || '')
      setCoEmail(currentUser.email || '')
      setCoPhone(def?.phone || currentUser.phone || '')
      setCoAddr(def?.street || currentUser.address || '')
      setCoCity(def ? [def.city, def.state].filter(Boolean).join(', ') : currentUser.city || '')
      setCoPin(def?.postalCode || currentUser.postalCode || '')
    } else {
      setSelectedCheckoutAddressId('')
      setCoName('')
      setCoEmail('')
      setCoPhone('+91 ')
      setCoAddr('')
      setCoCity('')
      setCoPin('')
    }
  }, [currentUser])

  useEffect(() => {
    if (ready) {
      localStorage.setItem('velora-dropdown-settings', JSON.stringify(dropdownSettings))
    }
  }, [dropdownSettings, ready])

  useEffect(() => {
    if (ready) {
      localStorage.setItem('velora-store-settings', JSON.stringify(storeSettings))
    }
  }, [storeSettings, ready])

  useEffect(() => {
    if (!ready) return
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const leaveDelay = reduced ? 150 : 1450
    const unmountDelay = reduced ? 320 : 2050
    const t1 = window.setTimeout(() => setLoaderLeaving(true), leaveDelay)
    const t2 = window.setTimeout(() => setShowLoader(false), unmountDelay)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [ready])

  useEffect(() => {
    if (route !== 'home') return
    const timer = window.setInterval(() => {
      setHeroSlide(prev => (prev + 1) % HERO_SLIDES.length)
    }, 5200)
    return () => window.clearInterval(timer)
  }, [route])

  const navigate = (path: string) => {
    setRouteTransitioning(true)
    window.setTimeout(() => setRouteTransitioning(false), 520)
    history.pushState({}, '', path)
    const parts = path.split('/').filter(Boolean)
    const r = parts[0] || 'home'
    setRoute(r)
    if (r === 'admin') {
      const sub = parts[1] as AdminTab | undefined
      const validTabs: AdminTab[] = ['dashboard', 'orders', 'report', 'products', 'settings']
      const nextTab = sub && validTabs.includes(sub) ? sub : 'dashboard'
      setAdminTab(nextTab)
      if (nextTab === 'report') {
        const sec = parts[2] as ReportSection | undefined
        const validSecs = REPORT_SECTIONS.map(s => s.id)
        setReportSection(sec && validSecs.includes(sec) ? sec : 'timeline')
      }
      if (nextTab === 'settings') {
        const sec = parts[2] as SettingsSection | undefined
        const validSecs = SETTINGS_SECTIONS.map(s => s.id)
        setSettingsSection(sec && validSecs.includes(sec) ? sec : 'storefront')
      }
    }
    if (r === 'product' && parts[1]) {
      setSelectedProductId(parts[1])
    }
    setMobileMenu(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectAdminTab = (tab: AdminTab, section?: SettingsSection | ReportSection) => {
    setAdminTab(tab)
    if (tab === 'report') {
      const targetSec = (section as ReportSection | undefined) || reportSection || 'timeline'
      setReportSection(targetSec)
      history.pushState({}, '', `/admin/report/${targetSec}`)
    } else if (tab === 'settings') {
      const targetSec = (section as SettingsSection | undefined) || settingsSection || 'storefront'
      setSettingsSection(targetSec)
      history.pushState({}, '', `/admin/settings/${targetSec}`)
    } else {
      const targetPath = tab === 'dashboard' ? '/admin' : `/admin/${tab}`
      history.pushState({}, '', targetPath)
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectReportSection = (section: ReportSection) => {
    handleSelectAdminTab('report', section)
  }

  const handleSelectSettingsSection = (section: SettingsSection) => {
    handleSelectAdminTab('settings', section)
  }

  const notify = (s: string) => {
    setToast(s)
    window.setTimeout(() => setToast(''), 2400)
  }

  const handleUpdateDropdown = (key: DropdownKey, nextValues: string[], message?: string) => {
    setDropdownSettings(prev => ({ ...prev, [key]: nextValues }))
    if (message) notify(message)
  }

  const handleRenameDropdownOption = (key: DropdownKey, oldValue: string, newValue: string) => {
    setDropdownSettings(prev => ({
      ...prev,
      [key]: prev[key].map(item => (item === oldValue ? newValue : item))
    }))

    if (key === 'categories') {
      setProducts(prev => prev.map(p => (p.category === oldValue ? { ...p, category: newValue } : p)))
      if (category === oldValue) setCategory(newValue)
      if (newProdCategory === oldValue) setNewProdCategory(newValue)
      if (editingProduct?.category === oldValue) setEditingProduct({ ...editingProduct, category: newValue })
    } else if (key === 'genders') {
      setProducts(prev => prev.map(p => (p.gender === oldValue ? { ...p, gender: newValue } : p)))
      if (gender === oldValue) setGender(newValue)
      if (newProdGender === oldValue) setNewProdGender(newValue)
      if (editingProduct?.gender === oldValue) setEditingProduct({ ...editingProduct, gender: newValue })
    } else if (key === 'orderStatuses') {
      setOrders(prev => prev.map(o => (o.status === oldValue ? { ...o, status: newValue } : o)))
    } else if (key === 'sortOptions') {
      if (sort === oldValue) setSort(newValue)
    } else if (key === 'sizes') {
      setProducts(prev =>
        prev.map(p => ({
          ...p,
          variants: p.variants.map(v => ({
            ...v,
            sizes: v.sizes.map(sz => (sz === oldValue ? newValue : sz))
          }))
        }))
      )
      setNewProdSizes(prev => prev.map(sz => (sz === oldValue ? newValue : sz)))
      if (size === oldValue) setSize(newValue)
    } else if (key === 'couriers') {
      setOrders(prev => prev.map(o => (o.courier === oldValue ? { ...o, courier: newValue } : o)))
      if (checkoutCourier === oldValue) setCheckoutCourier(newValue)
    }

    notify(`Updated "${oldValue}" to "${newValue}" everywhere`)
  }

  const handleResetDropdown = (key: DropdownKey) => {
    setDropdownSettings(prev => ({ ...prev, [key]: [...DEFAULT_DROPDOWN_SETTINGS[key]] }))
    notify(`${DROPDOWN_META[key].title} reset to defaults`)
  }

  const handleResetAllDropdowns = () => {
    setDropdownSettings({
      categories: [...DEFAULT_DROPDOWN_SETTINGS.categories],
      genders: [...DEFAULT_DROPDOWN_SETTINGS.genders],
      orderStatuses: [...DEFAULT_DROPDOWN_SETTINGS.orderStatuses],
      sortOptions: [...DEFAULT_DROPDOWN_SETTINGS.sortOptions],
      sizes: [...DEFAULT_DROPDOWN_SETTINGS.sizes],
      couriers: [...DEFAULT_DROPDOWN_SETTINGS.couriers],
      reportPeriods: [...DEFAULT_DROPDOWN_SETTINGS.reportPeriods]
    })
    notify('All dropdowns restored to factory defaults')
  }

  const handleUpdateStoreSettings = (next: StoreSettings, message?: string) => {
    setStoreSettings(next)
    if (message) notify(message)
  }

  const handleResetStoreSettings = () => {
    setStoreSettings(DEFAULT_STORE_SETTINGS)
    notify('Store settings restored to factory defaults')
  }

  const handleImportConfiguration = (payload: {
    storeSettings?: Partial<StoreSettings>
    dropdownSettings?: Partial<DropdownSettings>
  }) => {
    if (payload.storeSettings) {
      setStoreSettings(prev => ({ ...prev, ...payload.storeSettings }))
    }
    if (payload.dropdownSettings) {
      const p = payload.dropdownSettings
      setDropdownSettings(prev => ({
        categories: Array.isArray(p.categories) && p.categories.length ? p.categories : prev.categories,
        genders: Array.isArray(p.genders) && p.genders.length ? p.genders : prev.genders,
        orderStatuses: Array.isArray(p.orderStatuses) && p.orderStatuses.length ? p.orderStatuses : prev.orderStatuses,
        sortOptions: Array.isArray(p.sortOptions) && p.sortOptions.length ? p.sortOptions : prev.sortOptions,
        sizes: Array.isArray(p.sizes) && p.sizes.length ? p.sizes : prev.sizes,
        couriers: Array.isArray(p.couriers) && p.couriers.length ? p.couriers : prev.couriers,
        reportPeriods: Array.isArray(p.reportPeriods) && p.reportPeriods.length ? p.reportPeriods : prev.reportPeriods
      }))
    }
    notify('Store configuration imported and applied live')
  }

  const handleResetDemoData = () => {
    setProducts(initialProducts)
    setOrders(initialOrders)
    notify('Catalog and order history restored to demo defaults')
  }

  const shown = useMemo(() => {
    let list = products.filter(
      p =>
        (gender === 'All' || p.gender === gender) &&
        (category === 'All' || p.category === category) &&
        (!search ||
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.category.toLowerCase().includes(search.toLowerCase()))
    )
    if (sort === 'Price: Low to High') list.sort((a, b) => a.price - b.price)
    if (sort === 'Price: High to Low') list.sort((a, b) => b.price - a.price)
    if (sort === 'New Arrivals') list.sort((a, b) => Number(!!b.new) - Number(!!a.new))
    if (sort === 'Best Sellers') list.sort((a, b) => Number(!!b.best) - Number(!!a.best))
    return list
  }, [gender, category, search, sort, products])

  const openProductPage = (id: string) => {
    setSelectedProductId(id)
    setColor(0)
    setGallery(0)
    setSize('')
    setQty(1)
    navigate(`/product/${id}`)
  }

  const addCart = (p: Product, c: number, s: string, q = qty) => {
    if (!s) {
      notify('Please select a size')
      return
    }
    const v = p.variants[c]
    if (!v.sizes.includes(s)) {
      notify('That size is unavailable in this colour')
      return
    }
    setCart(prev => {
      const found = prev.find(x => x.productId === p.id && x.color === v.colorName && x.size === s)
      return found
        ? prev.map(x => (x === found ? { ...x, qty: x.qty + q } : x))
        : [...prev, { productId: p.id, color: v.colorName, size: s, qty: q }]
    })
    notify(`${p.name} (${v.colorName}, ${s}) added to your bag`)
  }

  const toggleWish = (id: string) => {
    setWishlist(w => {
      const isWished = w.includes(id)
      notify(isWished ? 'Removed from wishlist' : 'Saved to wishlist')
      return isWished ? w.filter(x => x !== id) : [...w, id]
    })
  }

  const toggleTab = (key: string) => {
    setOpenTabs(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const go = (r: string) => navigate(r === 'home' ? '/' : `/${r}`)

  // Auth actions
  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault()
    const emailLower = loginEmail.trim().toLowerCase()
    const existing = allUsers.find(u => u.email.toLowerCase() === emailLower)

    if (existing) {
      setCurrentUser(existing)
      notify(`Welcome back, ${existing.name}!`)
      if (existing.role === 'admin') go('admin')
      else go('account')
      return
    }

    // Role detection based on admin keyword or standard email
    if (emailLower.includes('admin') || emailLower === 'admin@aurelle.com') {
      const adminAcc: UserAccount = {
        id: 'admin-' + Date.now(),
        name: 'Eleanor Vance',
        email: emailLower,
        role: 'admin',
        phone: '+91 22 4890 1200',
        country: 'India',
        address: '12, Pali Hill Studio',
        city: 'Mumbai',
        postalCode: '400050',
        addresses: [
          {
            id: 'addr-' + Date.now(),
            label: 'Atelier Studio',
            recipientName: 'Eleanor Vance',
            phone: '+91 22 4890 1200',
            street: '12, Pali Hill Studio',
            city: 'Mumbai',
            postalCode: '400050',
            country: 'India',
            isDefault: true
          }
        ],
        memberTier: 'Atelier Director',
        memberSince: '2024'
      }
      setAllUsers(prev => [adminAcc, ...prev])
      setCurrentUser(adminAcc)
      notify('Logged in as Atelier Administrator')
      go('admin')
    } else {
      const custName = emailLower.split('@')[0].toUpperCase()
      const customerAcc: UserAccount = {
        id: 'user-' + Date.now(),
        name: custName,
        email: emailLower,
        role: 'customer',
        phone: '+91 98201 00000',
        country: 'India',
        address: 'Signature Residence',
        city: 'Mumbai',
        postalCode: '400050',
        addresses: [
          {
            id: 'addr-' + Date.now(),
            label: 'Home',
            recipientName: custName,
            phone: '+91 98201 00000',
            street: 'Signature Residence',
            city: 'Mumbai',
            postalCode: '400050',
            country: 'India',
            isDefault: true
          }
        ],
        memberTier: 'Atelier Privé Member',
        memberSince: '2026'
      }
      setAllUsers(prev => [customerAcc, ...prev])
      setCurrentUser(customerAcc)
      notify(`Welcome to Aurelle, ${customerAcc.name}`)
      go('account')
    }
  }

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    if (!regEmail || !regName) {
      notify('Please enter your full name and email')
      return
    }
    const street = regAddress || '101, Horizon Crest'
    const city = regCity || 'Mumbai'
    const postal = regPostal || '400050'
    const phone = regPhone || '+91 98200 12345'
    const newAcc: UserAccount = {
      id: 'cust-' + Date.now(),
      name: regName,
      email: regEmail.trim(),
      role: 'customer',
      phone,
      country: 'India',
      address: street,
      city,
      postalCode: postal,
      addresses: [
        {
          id: 'addr-' + Date.now(),
          label: 'Home',
          recipientName: regName,
          phone,
          street,
          city,
          postalCode: postal,
          country: 'India',
          isDefault: true
        }
      ],
      memberTier: 'Atelier Privé Member',
      memberSince: 'November 2026'
    }
    setAllUsers(prev => [newAcc, ...prev])
    setCurrentUser(newAcc)
    notify(`Account created successfully. Welcome, ${newAcc.name}!`)
    go('account')
  }

  const quickDemoLogin = (role: 'customer' | 'admin') => {
    if (role === 'admin') {
      const admin = allUsers.find(u => u.role === 'admin') || initialUsers[0]
      setCurrentUser(admin)
      notify('Logged in as Administrator (Eleanor Vance)')
      go('admin')
    } else {
      const cust = allUsers.find(u => u.role === 'customer') || initialUsers[1]
      setCurrentUser(cust)
      notify('Logged in as Customer (Ananya Sharma)')
      go('account')
    }
  }

  const handleLogout = () => {
    setCurrentUser(null)
    notify('You have signed out of your account')
    go('home')
  }

  // User account address helpers
  const savedAddresses = useMemo(() => getUserAddresses(currentUser), [currentUser])

  const commitUserAddresses = (nextAddresses: DeliveryAddress[], toastMsg: string) => {
    if (!currentUser) return
    const updated = syncUserAddresses(currentUser, nextAddresses)
    setCurrentUser(updated)
    setAllUsers(prev => prev.map(u => (u.id === updated.id ? updated : u)))
    notify(toastMsg)
  }

  const resetAddressForm = () => {
    setShowAddressForm(false)
    setEditingAddressId(null)
    setAddrLabel('Home')
    setAddrRecipient(currentUser?.name || '')
    setAddrPhone(currentUser?.phone || '')
    setAddrStreet('')
    setAddrLandmark('')
    setAddrCity('')
    setAddrState('')
    setAddrPostal('')
    setAddrCountry(currentUser?.country || 'India')
    setAddrIsDefault(false)
  }

  const openNewAddressForm = () => {
    setEditingAddressId(null)
    setAddrLabel(savedAddresses.length === 0 ? 'Home' : 'Work / Studio')
    setAddrRecipient(currentUser?.name || '')
    setAddrPhone(currentUser?.phone || '')
    setAddrStreet('')
    setAddrLandmark('')
    setAddrCity('')
    setAddrState('')
    setAddrPostal('')
    setAddrCountry(currentUser?.country || 'India')
    setAddrIsDefault(savedAddresses.length === 0)
    setShowAddressForm(true)
  }

  const openEditAddressForm = (addr: DeliveryAddress) => {
    setEditingAddressId(addr.id)
    setAddrLabel(addr.label || 'Home')
    setAddrRecipient(addr.recipientName || '')
    setAddrPhone(addr.phone || '')
    setAddrStreet(addr.street || '')
    setAddrLandmark(addr.landmark || '')
    setAddrCity(addr.city || '')
    setAddrState(addr.state || '')
    setAddrPostal(addr.postalCode || '')
    setAddrCountry(addr.country || 'India')
    setAddrIsDefault(addr.isDefault)
    setShowAddressForm(true)
  }

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault()
    if (!currentUser) {
      notify('Please sign in to manage delivery addresses')
      return
    }
    const id = editingAddressId || `addr-${Date.now()}`
    const shouldBeDefault = addrIsDefault || savedAddresses.length === 0
    const nextEntry: DeliveryAddress = {
      id,
      label: addrLabel.trim() || 'Address',
      recipientName: addrRecipient.trim() || currentUser.name,
      phone: addrPhone.trim() || currentUser.phone,
      street: addrStreet.trim(),
      landmark: addrLandmark.trim() || undefined,
      city: addrCity.trim(),
      state: addrState.trim() || undefined,
      postalCode: addrPostal.trim(),
      country: addrCountry.trim() || 'India',
      isDefault: shouldBeDefault
    }

    const baseList = editingAddressId
      ? savedAddresses.map(a => (a.id === editingAddressId ? nextEntry : a))
      : [...savedAddresses, nextEntry]

    const finalList = shouldBeDefault
      ? baseList.map(a => ({ ...a, isDefault: a.id === id }))
      : baseList

    commitUserAddresses(
      finalList,
      editingAddressId ? 'Delivery address updated' : 'New delivery address added'
    )
    resetAddressForm()
  }

  const handleSetDefaultAddress = (id: string) => {
    const next = savedAddresses.map(a => ({ ...a, isDefault: a.id === id }))
    commitUserAddresses(next, 'Default delivery address updated')
  }

  const handleDeleteAddress = (id: string) => {
    const next = savedAddresses.filter(a => a.id !== id)
    commitUserAddresses(next, 'Delivery address removed')
    if (editingAddressId === id) resetAddressForm()
  }

  const applyCheckoutAddress = (addr: DeliveryAddress) => {
    setSelectedCheckoutAddressId(addr.id)
    setCoName(addr.recipientName || currentUser?.name || '')
    setCoPhone(addr.phone || currentUser?.phone || '')
    setCoAddr(addr.street)
    setCoCity([addr.city, addr.state].filter(Boolean).join(', '))
    setCoPin(addr.postalCode)
  }

  // Admin order status update
  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders(prev =>
      prev.map(ord => (ord.id === orderId ? { ...ord, status: newStatus } : ord))
    )
    notify(`Order ${orderId} updated to ${newStatus}`)
  }

  // Admin add new product
  const handleAddNewProduct = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newProdName.trim()) {
      notify('Please enter a product name')
      return
    }

    const resolvedCategory = dropdownSettings.categories.includes(newProdCategory)
      ? newProdCategory
      : dropdownSettings.categories[0] || newProdCategory
    const resolvedGender = dropdownSettings.genders.includes(newProdGender)
      ? newProdGender
      : dropdownSettings.genders[0] || newProdGender

    const newPiece: Product = {
      id: `piece-${Date.now().toString().slice(-5)}`,
      name: newProdName.trim(),
      category: resolvedCategory,
      gender: resolvedGender,
      price: Number(newProdPrice) || 5990,
      original: Number(newProdOriginal) || 7990,
      description: newProdDesc || 'An elevated essential crafted with pure intention and fine natural materials.',
      rating: 5.0,
      reviews: 1,
      image: newProdImg,
      featured: newProdIsFeatured,
      new: newProdIsNew,
      best: newProdIsBest,
      variants: [
        {
          colorName: newProdColorName || 'Standard',
          colorCode: newProdColorCode || '#191919',
          images: [newProdImg],
          sizes: newProdSizes.length ? newProdSizes : dropdownSettings.sizes.slice(0, 3),
          stock: Number(newProdStock) || 12
        }
      ]
    }

    setProducts(prev => [newPiece, ...prev])
    notify(`"${newPiece.name}" published to catalog!`)
    handleSelectAdminTab('products')
    setNewProdName('')
    setNewProdDesc('')
  }

  // Admin edit product
  const handleSaveProductEdit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingProduct) return
    setProducts(prev =>
      prev.map(p => (p.id === editingProduct.id ? editingProduct : p))
    )
    notify(`"${editingProduct.name}" details updated successfully`)
    setEditingProduct(null)
  }

  // Admin delete product
  const handleDeleteProduct = (id: string, name: string) => {
    if (confirm(`Are you sure you want to remove "${name}" from the collection?`)) {
      setProducts(prev => prev.filter(p => p.id !== id))
      notify(`"${name}" removed from catalog`)
    }
  }

  // Re-order pieces
  const reorderOrderItems = (order: Order) => {
    order.items.forEach(item => {
      setCart(prev => {
        const found = prev.find(
          x => x.productId === item.productId && x.color === item.color && x.size === item.size
        )
        return found
          ? prev.map(x => (x === found ? { ...x, qty: x.qty + item.qty } : x))
          : [...prev, { productId: item.productId, color: item.color, size: item.size, qty: item.qty }]
      })
    })
    notify(`Re-ordered ${order.items.length} pieces. Added to your bag.`)
    go('cart')
  }

  // Stats calculation
  const cartCount = cart.reduce((n, x) => n + x.qty, 0)
  const subtotal = cart.reduce(
    (n, x) => n + (products.find(p => p.id === x.productId)?.price || 0) * x.qty,
    0
  )
  const promoIsValid =
    storeSettings.enablePromoCodes &&
    Boolean(appliedPromoCode) &&
    appliedPromoCode.trim().toUpperCase() === storeSettings.promoCode.trim().toUpperCase()
  const promoDiscountAmount = promoIsValid
    ? Math.round(subtotal * (Math.max(0, Math.min(90, storeSettings.promoDiscountPct)) / 100))
    : 0
  const discountedSubtotal = Math.max(0, subtotal - promoDiscountAmount)
  const shippingFee =
    discountedSubtotal >= storeSettings.freeShippingThreshold ? 0 : storeSettings.standardShippingFee
  const taxAmount =
    !storeSettings.pricesIncludeTax && storeSettings.taxRatePct > 0
      ? Math.round(discountedSubtotal * (storeSettings.taxRatePct / 100))
      : 0
  const grandTotal = discountedSubtotal + shippingFee + taxAmount

  const featured = products.filter(p => p.featured || p.new).slice(0, 4)

  const adminStats = useMemo(() => {
    const totalRev = orders.reduce((sum, o) => sum + o.totalAmount, 0)
    const lowStock = products.filter(p => p.variants.some(v => v.stock < storeSettings.lowStockThreshold)).length
    return {
      revenue: totalRev,
      ordersCount: orders.length,
      productCount: products.length,
      lowStockCount: lowStock
    }
  }, [orders, products, storeSettings.lowStockThreshold])

  const showMaintenanceScreen =
    storeSettings.maintenanceMode && route !== 'admin' && route !== 'login'

  // Customer orders
  const myOrders = useMemo(() => {
    if (!currentUser) return orders.filter(o => o.customerEmail === 'ananya@example.com')
    if (currentUser.role === 'admin') return orders
    return orders.filter(
      o => o.userId === currentUser.id || o.customerEmail.toLowerCase() === currentUser.email.toLowerCase()
    )
  }, [orders, currentUser])

  const collection = (title: string, eyebrow: string, list: Product[]) => (
    <section className="section-wrap">
      <div className="section-head">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
        </div>
        <button className="text-link" onClick={() => go('shop')}>
          VIEW ALL <ArrowRight size={16} />
        </button>
      </div>
      <div className="product-grid">
        {list.map(p => (
          <ProductCard
            key={p.id}
            p={p}
            onOpen={openProductPage}
            onWish={toggleWish}
            wished={wishlist.includes(p.id)}
            showRatings={storeSettings.showProductRatings}
          />
        ))}
      </div>
    </section>
  )

  return (
    <main>
      {showLoader && <AtelierLoader leaving={loaderLeaving} />}
      {routeTransitioning && <div className="atelier-route-loom" aria-hidden="true" />}

      {route !== 'admin' && (
        <>
          {storeSettings.showAnnouncementBar && storeSettings.announcementText.trim() && (
            <div className="announcement">
              {storeSettings.announcementText}
            </div>
          )}

          <header className="site-header">
            <button className="mobile-menu" aria-label="Open menu" onClick={() => setMobileMenu(!mobileMenu)}>
              {mobileMenu ? <X /> : <Menu />}
            </button>
            <button className="wordmark" onClick={() => go('home')}>
              {storeSettings.storeName}<span>®</span>
            </button>
            <nav className={mobileMenu ? 'nav-links open' : 'nav-links'}>
              <button onClick={() => go('home')}>Home</button>
              <button onClick={() => { setGender('All'); go('shop') }}>Shop</button>
              <button onClick={() => { setGender('Men'); go('shop') }}>Men</button>
              <button onClick={() => { setGender('Women'); go('shop') }}>Women</button>
              <button onClick={() => { setSort('New Arrivals'); go('shop') }}>New Arrivals</button>
              <button onClick={() => go('about')}>Our Story</button>
              <button onClick={() => go('contact')}>Contact</button>
              {currentUser ? (
                <button onClick={() => go(currentUser.role === 'admin' ? 'admin' : 'account')}>My Account</button>
              ) : (
                <button onClick={() => go('login')}>Sign In</button>
              )}
            </nav>
            <div className="header-actions">
              <button
                aria-label="Search"
                onClick={() => {
                  go('shop')
                  document.getElementById('shop-search')?.focus()
                }}
              >
                <Search size={19} />
              </button>
              <button aria-label="Wishlist" onClick={() => go('wishlist')}>
                <Heart size={19} />
                <span className="action-count">{wishlist.length || ''}</span>
              </button>
              <button aria-label="Shopping bag" onClick={() => go('cart')}>
                <ShoppingBag size={19} />
                <span className="action-count">{cartCount || ''}</span>
              </button>
              {currentUser ? (
                <button className="header-user-btn" onClick={() => go(currentUser.role === 'admin' ? 'admin' : 'account')} title="Account">
                  <User size={18} />
                  <span style={{ fontSize: '11px', fontWeight: 600 }}>{currentUser.name.split(' ')[0]}</span>
                </button>
              ) : (
                <button className="header-user-btn" onClick={() => go('login')} title="Sign In">
                  <User size={18} />
                  <span style={{ fontSize: '11px' }}>Sign In</span>
                </button>
              )}
            </div>
          </header>
        </>
      )}

      {/* MAINTENANCE MODE SCREEN */}
      {showMaintenanceScreen && (
        <section className="empty-state" style={{ minHeight: '62vh' }}>
          <p className="eyebrow">{storeSettings.storeName.toUpperCase()} ATELIER · PRIVATE CURATION</p>
          <h2>We are preparing the next season.</h2>
          <p style={{ maxWidth: '520px' }}>{storeSettings.maintenanceMessage}</p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
            {currentUser?.role === 'admin' ? (
              <button className="button-dark" onClick={() => go('admin')}>
                OPEN ADMIN CONSOLE <ArrowRight size={15} />
              </button>
            ) : (
              <button className="button-dark" onClick={() => go('login')}>
                ADMIN SIGN IN <ArrowRight size={15} />
              </button>
            )}
          </div>
        </section>
      )}

      {/* HOME PAGE */}
      {!showMaintenanceScreen && route === 'home' && (
        <>
          <section
            className="hero"
            onMouseMove={e => {
              const rect = e.currentTarget.getBoundingClientRect()
              const x = ((e.clientX - rect.left) / rect.width - 0.5) * -14
              const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10
              setHeroParallax({ x, y })
            }}
            onMouseLeave={() => setHeroParallax({ x: 0, y: 0 })}
          >
            {/* Animated Background Slideshow with Ken Burns Motion & Parallax */}
            <div
              className="hero-bg-stage"
              style={{ transform: `translate3d(${heroParallax.x}px, ${heroParallax.y}px, 0)` }}
            >
              {HERO_SLIDES.map((slide, idx) => (
                <div
                  key={slide.image}
                  className={`hero-slide ${heroSlide === idx ? 'is-active' : ''}`}
                  aria-hidden={heroSlide !== idx}
                >
                  <img
                    className="hero-image"
                    src={slide.image}
                    alt={slide.alt}
                  />
                </div>
              ))}
            </div>

            {/* Ambient Breathing Gold Glow & Floating Atelier Silk Threads */}
            <div className="hero-ambient-glow" aria-hidden="true" />
            <svg
              className="hero-silk-lines"
              viewBox="0 0 1440 690"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <path
                className="hero-silk-path p1"
                d="M-60 480 C 320 340, 740 580, 1500 260"
                stroke="rgba(196, 167, 125, 0.24)"
                strokeWidth="1.2"
              />
              <path
                className="hero-silk-path p2"
                d="M-40 180 C 420 290, 960 90, 1500 410"
                stroke="rgba(255, 255, 255, 0.14)"
                strokeWidth="1"
              />
              <circle className="hero-mote m1" cx="980" cy="190" r="2.2" fill="rgba(196, 167, 125, 0.55)" />
              <circle className="hero-mote m2" cx="1180" cy="410" r="1.8" fill="rgba(255, 255, 255, 0.45)" />
              <circle className="hero-mote m3" cx="840" cy="500" r="2.5" fill="rgba(196, 167, 125, 0.45)" />
            </svg>

            <div className="hero-overlay" />
            <div className="hero-copy">
              <p className="eyebrow light">{HERO_SLIDES[heroSlide].eyebrow}</p>
              <h1>Style that speaks.<br /><i>Elegance that lasts.</i></h1>
              <p>Considered pieces for the moments that become memories.</p>
              <div className="hero-actions">
                <button className="button-light" onClick={() => { setGender('Women'); go('shop') }}>
                  SHOP WOMEN <ArrowRight size={16} />
                </button>
                <button className="button-outline-light" onClick={() => { setGender('Men'); go('shop') }}>
                  SHOP MEN <ArrowRight size={16} />
                </button>
              </div>
            </div>

            <div className="hero-controls">
              <div className="hero-dots" role="tablist" aria-label="Hero backdrop slides">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.caption}
                    type="button"
                    role="tab"
                    aria-selected={heroSlide === idx}
                    aria-label={`Show look ${idx + 1}`}
                    className={`hero-dot ${heroSlide === idx ? 'is-active' : ''}`}
                    onClick={() => setHeroSlide(idx)}
                  />
                ))}
              </div>
              <span className="hero-index">
                0{heroSlide + 1} / 0{HERO_SLIDES.length}
              </span>
            </div>
            <span className="hero-caption">{HERO_SLIDES[heroSlide].caption}</span>
            <div key={heroSlide} className="hero-slide-progress" aria-hidden="true" />
          </section>

          <section className="category-intro">
            <div>
              <p className="eyebrow">A STUDY IN MODERN DRESSING</p>
              <h2>Pieces to keep.<br /><i>Stories to tell.</i></h2>
            </div>
            <p>
              Quietly confident design, considered materials and a point of view that feels entirely your own. Meet
              the wardrobe, reimagined.
            </p>
          </section>

          <section className="category-grid">
            {[
              { name: 'Women', label: 'HER WARDROBE', img: 'photo-1483985988355-763728e1935b' },
              { name: 'Men', label: 'HIS WARDROBE', img: 'photo-1617137968427-85924c800a22' },
              { name: 'Dresses', label: 'THE OCCASION EDIT', img: 'photo-1566174053879-31528523f8ae' },
              { name: 'Accessories', label: 'THE FINISHING TOUCH', img: 'photo-1594035910387-fea47794261f' }
            ].map(c => (
              <button
                key={c.name}
                className="category-card"
                onClick={() => {
                  if (c.name === 'Men' || c.name === 'Women') setGender(c.name)
                  else setCategory(c.name)
                  go('shop')
                }}
              >
                <img src={photo(c.img, 900)} alt={c.name} />
                <span className="category-label">
                  <small>{c.label}</small>
                  <b>{c.name}</b>
                  <span>DISCOVER <ArrowRight size={14} /></span>
                </span>
              </button>
            ))}
          </section>

          {collection('The latest, considered.', 'JUST LANDED', featured)}

          <section className="campaign">
            <img src={photo('photo-1529139574466-a303027c1d8b', 1500)} alt="The new season, styled with intention" />
            <div className="campaign-copy">
              <p className="eyebrow light">A AURELLE POINT OF VIEW</p>
              <h2>Less, but<br /><i>so much more.</i></h2>
              <p>Discover pieces that make getting dressed feel like coming home.</p>
              <button className="button-light" onClick={() => go('shop')}>
                EXPLORE THE COLLECTION <ArrowRight size={16} />
              </button>
            </div>
          </section>

          {collection(
            'The pieces you return to.',
            'THE AURELLE EDIT',
            products.filter(p => p.best).slice(0, 4)
          )}

          <section className="story-band">
            <div className="story-image">
              <img src={photo('photo-1524504388940-b1c1722653e1', 900)} alt="A portrait capturing the spirit of AURELLE" />
            </div>
            <div>
              <p className="eyebrow">A LITTLE ABOUT US</p>
              <h2>Made for the way<br />you <i>move through life.</i></h2>
              <p>
                We believe in a wardrobe that asks less of you. Thoughtfully made clothing, honest materials and enduring
                silhouettes—designed to be worn, loved, and worn again.
              </p>
              <button className="text-link" onClick={() => go('about')}>
                GET TO KNOW US <ArrowRight size={16} />
              </button>
            </div>
          </section>

          <section className="quote-section">
            <p className="eyebrow">KIND WORDS, WORN WELL</p>
            <div className="quote-stars">★★★★★</div>
            <blockquote>“The kind of dress you reach for before you even know where you’re going. It just feels like me.”</blockquote>
            <p className="quote-credit">ANANYA S. &nbsp;·&nbsp; VERIFIED AURELLE CUSTOMER</p>
          </section>

          <section className="newsletter">
            <div>
              <p className="eyebrow">A NOTE FROM AURELLE</p>
              <h2>Good things, <i>occasionally.</i></h2>
              <p>First looks, considered stories, and a little something for your next order.</p>
            </div>
            <form
              onSubmit={e => {
                e.preventDefault()
                notify('You’re on the list. See you soon.')
              }}
            >
              <label className="sr-only" htmlFor="newsletter-email">Email address</label>
              <input id="newsletter-email" type="email" placeholder="Your email address" required />
              <button aria-label="Subscribe"><ArrowRight /></button>
              <small>By subscribing, you agree to receive occasional notes from AURELLE.</small>
            </form>
          </section>
        </>
      )}

      {/* SHOP PAGE */}
      {!showMaintenanceScreen && route === 'shop' && (
        <section className="shop-page">
          <div className="breadcrumb">
            <button onClick={() => go('home')}>HOME</button>
            <span>/</span>
            <b>SHOP</b>
          </div>
          <div className="shop-title">
            <div>
              <p className="eyebrow">THE AURELLE COLLECTION</p>
              <h1>{gender === 'All' ? 'Shop all' : `${gender}’s collection`}</h1>
              <p className="muted">Considered essentials, made to be lived in.</p>
            </div>
            <span className="muted">{shown.length} PIECES</span>
          </div>

          <div className="shop-toolbar">
            <button className="filter-toggle" onClick={() => setFilters(!filters)}>
              <SlidersHorizontal size={16} /> FILTER & SORT
            </button>
            <div className="search-field">
              <Search size={16} />
              <input
                id="shop-search"
                placeholder="Search the collection"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              {search && (
                <button onClick={() => setSearch('')} aria-label="Clear search">
                  <X size={15} />
                </button>
              )}
            </div>
            <select
              value={dropdownSettings.sortOptions.includes(sort) ? sort : dropdownSettings.sortOptions[0] || 'Featured'}
              onChange={e => setSort(e.target.value)}
              aria-label="Sort products"
            >
              {dropdownSettings.sortOptions.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          {filters && (
            <div className="filters-row">
              <label>
                COLLECTION{' '}
                <select
                  value={category === 'All' || dropdownSettings.categories.includes(category) ? category : 'All'}
                  onChange={e => setCategory(e.target.value)}
                >
                  {['All', ...dropdownSettings.categories].map(x => (
                    <option key={x} value={x}>{x}</option>
                  ))}
                </select>
              </label>
              <label>
                FOR{' '}
                <select
                  value={gender === 'All' || dropdownSettings.genders.includes(gender) ? gender : 'All'}
                  onChange={e => setGender(e.target.value)}
                >
                  {['All', ...dropdownSettings.genders].map(g => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </label>
              <button
                onClick={() => {
                  setCategory('All')
                  setGender('All')
                  setSearch('')
                }}
              >
                CLEAR FILTERS
              </button>
            </div>
          )}

          {shown.length ? (
            <div className="product-grid shop-grid">
              {shown.map(p => (
                <ProductCard
                  key={p.id}
                  p={p}
                  onOpen={openProductPage}
                  onWish={toggleWish}
                  wished={wishlist.includes(p.id)}
                  showRatings={storeSettings.showProductRatings}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p className="eyebrow">NOTHING HERE JUST YET</p>
              <h2>No pieces found.</h2>
              <p>Try another search or browse the full collection.</p>
              <button
                className="button-dark"
                onClick={() => {
                  setCategory('All')
                  setGender('All')
                  setSearch('')
                }}
              >
                VIEW ALL PIECES
              </button>
            </div>
          )}
        </section>
      )}

      {/* PRODUCT DETAILS PAGE (PAGE-LIKE STYLE) */}
      {!showMaintenanceScreen && route === 'product' && (() => {
        const activeProduct = products.find(p => p.id === selectedProductId)
        if (!activeProduct) {
          return (
            <section className="empty-state">
              <p className="eyebrow">PIECE NOT FOUND</p>
              <h2>We couldn't locate this piece.</h2>
              <p>The piece may have been archived or moved to our previous collection.</p>
              <button className="button-dark" onClick={() => go('shop')}>
                EXPLORE THE COLLECTION
              </button>
            </section>
          )
        }
        return (
          <ProductDetailPage
            p={activeProduct}
            color={color}
            setColor={setColor}
            gallery={gallery}
            setGallery={setGallery}
            size={size}
            setSize={setSize}
            qty={qty}
            setQty={setQty}
            onAddToCart={addCart}
            onToggleWish={toggleWish}
            isWished={wishlist.includes(activeProduct.id)}
            openProductPage={openProductPage}
            go={go}
            setGender={setGender}
            notify={notify}
            onOpenSizeGuide={() => setShowSizeGuide(true)}
            openTabs={openTabs}
            toggleTab={toggleTab}
            wishlist={wishlist}
            allProducts={products}
            availableSizes={dropdownSettings.sizes}
            storeSettings={storeSettings}
          />
        )
      })()}

      {/* LOGIN / SIGNUP PAGE (UNIFIED FOR CUSTOMER & ADMIN) */}
      {route === 'login' && (
        <section className="auth-page">
          <div className="auth-card">
            <div className="auth-header">
              <p className="eyebrow">AURELLE ACCOUNT ACCESS</p>
              <h1>{authTab === 'signin' ? 'Welcome Back.' : 'Join the Atelier.'}</h1>
              <p className="muted">
                {authTab === 'signin'
                  ? 'Sign in to access your order history, live tracking, and saved preferences.'
                  : 'Create a personal profile for seamless checkout and live order updates.'}
              </p>
            </div>

            <div className="demo-accounts-box">
              <div className="demo-accounts-title">
                <CheckCircle2 size={14} /> ONE-CLICK DEMO ACCESS (MOCK DATA)
              </div>
              <div className="demo-btn-group">
                <button
                  type="button"
                  className="demo-login-btn"
                  onClick={() => quickDemoLogin('customer')}
                >
                  <b>Customer Demo</b>
                  <span>Ananya Sharma · Past Orders & Tracking</span>
                </button>
                <button
                  type="button"
                  className="demo-login-btn"
                  onClick={() => quickDemoLogin('admin')}
                >
                  <b>Administrator Demo</b>
                  <span>Eleanor Vance · Full Catalog & Order Controls</span>
                </button>
              </div>
            </div>

            <div className="auth-tabs">
              <button
                className={`auth-tab-btn ${authTab === 'signin' ? 'active' : ''}`}
                onClick={() => setAuthTab('signin')}
              >
                SIGN IN
              </button>
              <button
                className={`auth-tab-btn ${authTab === 'register' ? 'active' : ''}`}
                onClick={() => setAuthTab('register')}
              >
                CREATE ACCOUNT
              </button>
            </div>

            {authTab === 'signin' ? (
              <form onSubmit={handleSignIn}>
                <div className="form-group">
                  <label htmlFor="auth-email">EMAIL ADDRESS</label>
                  <input
                    id="auth-email"
                    type="email"
                    required
                    placeholder="you@example.com or admin@aurelle.com"
                    value={loginEmail}
                    onChange={e => setLoginEmail(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="auth-pass">PASSWORD</label>
                  <input
                    id="auth-pass"
                    type="password"
                    required
                    placeholder="Enter any mock password"
                    value={loginPassword}
                    onChange={e => setLoginPassword(e.target.value)}
                  />
                </div>
                <button className="auth-submit-btn" type="submit">
                  SIGN IN TO AURELLE <ArrowRight size={16} />
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegister}>
                <div className="form-group">
                  <label htmlFor="reg-name">FULL NAME</label>
                  <input
                    id="reg-name"
                    required
                    placeholder="e.g. Maya Patel"
                    value={regName}
                    onChange={e => setRegName(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="reg-email">EMAIL ADDRESS</label>
                  <input
                    id="reg-email"
                    type="email"
                    required
                    placeholder="maya@example.com"
                    value={regEmail}
                    onChange={e => setRegEmail(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="reg-pass">PASSWORD</label>
                  <input
                    id="reg-pass"
                    type="password"
                    required
                    placeholder="Choose a password"
                    value={regPassword}
                    onChange={e => setRegPassword(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="reg-phone">PHONE NUMBER</label>
                  <input
                    id="reg-phone"
                    placeholder="+91 98200 12345"
                    value={regPhone}
                    onChange={e => setRegPhone(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="reg-addr">DELIVERY ADDRESS</label>
                  <input
                    id="reg-addr"
                    placeholder="Apartment, Street name"
                    value={regAddress}
                    onChange={e => setRegAddress(e.target.value)}
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                  <div className="form-group">
                    <label htmlFor="reg-city">CITY</label>
                    <input
                      id="reg-city"
                      placeholder="City"
                      value={regCity}
                      onChange={e => setRegCity(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="reg-postal">PIN CODE</label>
                    <input
                      id="reg-postal"
                      placeholder="400050"
                      value={regPostal}
                      onChange={e => setRegPostal(e.target.value)}
                    />
                  </div>
                </div>
                <button className="auth-submit-btn" type="submit">
                  CREATE CUSTOMER PROFILE <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>
        </section>
      )}

      {/* CUSTOMER PORTAL & ORDER TRACKING */}
      {!showMaintenanceScreen && route === 'account' && (
        <section className="account-page">
          <div className="client-hero">
            <div>
              <span className="tier-pill">
                <CheckCircle2 size={13} /> {currentUser?.memberTier || 'Atelier Privé Member'}
              </span>
              <h1>Welcome back, {currentUser?.name || 'Ananya Sharma'}</h1>
              <p className="muted">
                Member since {currentUser?.memberSince || '2024'} &nbsp;·&nbsp; {currentUser?.email || 'ananya@example.com'}
              </p>
            </div>
            <div className="client-stats">
              <div className="client-stat-item">
                <b>{myOrders.length}</b>
                <span>Orders Placed</span>
              </div>
              <div className="client-stat-item">
                <b>{wishlist.length}</b>
                <span>Saved Items</span>
              </div>
              <div className="client-stat-item">
                <b>FREE</b>
                <span>Express Courier</span>
              </div>
              <div>
                <button
                  className="table-action-btn"
                  onClick={handleLogout}
                  style={{ height: '36px', padding: '0 14px' }}
                >
                  <LogOut size={13} /> Sign Out
                </button>
              </div>
            </div>
          </div>

          <div className="portal-nav-tabs">
            <button
              className={`portal-nav-btn ${portalTab === 'orders' ? 'active' : ''}`}
              onClick={() => setPortalTab('orders')}
            >
              <Package size={15} /> ORDERS & LIVE TRACKING ({myOrders.length})
            </button>
            <button
              className={`portal-nav-btn ${portalTab === 'profile' ? 'active' : ''}`}
              onClick={() => setPortalTab('profile')}
            >
              <User size={15} /> PROFILE DETAILS
            </button>
            <button
              className={`portal-nav-btn ${portalTab === 'addresses' ? 'active' : ''}`}
              onClick={() => setPortalTab('addresses')}
            >
              <MapPin size={15} /> DELIVERY ADDRESSES ({savedAddresses.length})
            </button>
            <button
              className={`portal-nav-btn ${portalTab === 'wishlist' ? 'active' : ''}`}
              onClick={() => setPortalTab('wishlist')}
            >
              <Heart size={15} /> SAVED PIECES ({wishlist.length})
            </button>
          </div>

          {/* Orders & Tracking Tab */}
          {portalTab === 'orders' && (
            <div>
              {!myOrders.length ? (
                <div className="empty-state">
                  <Package size={36} />
                  <h2>No orders yet.</h2>
                  <p>When you select and order pieces, track their journey from our atelier to your home right here.</p>
                  <button className="button-dark" onClick={() => go('shop')}>
                    DISCOVER THE COLLECTION
                  </button>
                </div>
              ) : (
                <div className="order-cards-list">
                  {myOrders.map(order => (
                    <article className="order-card" key={order.id}>
                      <div className="order-card-header">
                        <div className="order-id-group">
                          <Package size={18} />
                          <b>ORDER #{order.id}</b>
                          <span className={`status-pill ${order.status.toLowerCase().replace(' ', '')}`}>
                            {order.status.toUpperCase()}
                          </span>
                        </div>
                        <div className="order-card-meta">
                          <span>Date: <b>{order.createdAt}</b></span>
                          <span>Total: <b>{inr(order.totalAmount)}</b></span>
                          <span>Courier: <b>{order.courier}</b></span>
                        </div>
                      </div>

                      <div className="order-items-grid">
                        {order.items.map((item, idx) => (
                          <div className="order-item-chip" key={idx}>
                            <img src={item.image} alt={item.productName} />
                            <div className="order-item-chip-info">
                              <h4>{item.productName}</h4>
                              <p>{item.color} · Size {item.size} · Qty {item.qty}</p>
                              <b>{inr(item.price)}</b>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="order-card-footer">
                        <div className="order-destination">
                          <MapPin size={13} style={{ display: 'inline', marginRight: '4px' }} />
                          Delivering to: <b>{order.shippingAddress}, {order.city} ({order.postalCode})</b>
                        </div>
                        <div className="order-card-actions">
                          <button
                            className="button-dark"
                            style={{ height: '38px', padding: '0 16px', fontSize: '9px' }}
                            onClick={() => setTrackingOrder(order)}
                          >
                            <Truck size={14} /> TRACK SHIPMENT
                          </button>
                          <button
                            className="table-action-btn"
                            style={{ height: '38px', padding: '0 14px' }}
                            onClick={() => reorderOrderItems(order)}
                          >
                            <RefreshCw size={13} /> RE-ORDER PIECES
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Profile Details Tab */}
          {portalTab === 'profile' && (
            <div className="admin-card" style={{ maxWidth: '780px' }}>
              <div className="admin-card-head">
                <div>
                  <h2>Personal Profile</h2>
                  <p className="muted" style={{ margin: '6px 0 0' }}>
                    Manage your contact details, fit profile, and atelier styling preferences.
                  </p>
                </div>
              </div>
              <form
                onSubmit={e => {
                  e.preventDefault()
                  if (!currentUser) {
                    notify('Please sign in to save profile changes')
                    return
                  }
                  const updated: UserAccount = {
                    ...currentUser,
                    name: profName.trim() || currentUser.name,
                    phone: profPhone.trim() || currentUser.phone,
                    altPhone: profAltPhone.trim() || undefined,
                    dateOfBirth: profDob || undefined,
                    genderPreference: profGenderPref || undefined,
                    preferredSize: profSize || undefined,
                    preferredContact: profContact || undefined,
                    country: profCountry.trim() || undefined,
                    styleNotes: profStyleNotes.trim() || undefined
                  }
                  setCurrentUser(updated)
                  setAllUsers(prev => prev.map(u => (u.id === updated.id ? updated : u)))
                  notify('Profile details updated successfully')
                }}
              >
                <div className="admin-grid-2">
                  <div className="form-group">
                    <label htmlFor="prof-name">FULL NAME</label>
                    <input
                      id="prof-name"
                      value={profName}
                      onChange={e => setProfName(e.target.value)}
                      placeholder="Your full name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="prof-email">EMAIL ADDRESS</label>
                    <input
                      id="prof-email"
                      value={currentUser?.email || 'ananya@example.com'}
                      disabled
                      style={{ background: '#f8f8f8' }}
                    />
                    <small className="muted">Email is linked to your order history.</small>
                  </div>
                </div>

                <div className="admin-grid-2">
                  <div className="form-group">
                    <label htmlFor="prof-phone">PRIMARY PHONE NUMBER</label>
                    <input
                      id="prof-phone"
                      type="tel"
                      value={profPhone}
                      onChange={e => setProfPhone(e.target.value)}
                      placeholder="+91 98201 44520"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="prof-alt-phone">ALTERNATE PHONE NUMBER</label>
                    <input
                      id="prof-alt-phone"
                      type="tel"
                      value={profAltPhone}
                      onChange={e => setProfAltPhone(e.target.value)}
                      placeholder="+91 98201 00000 (Optional)"
                    />
                  </div>
                </div>

                <div className="admin-grid-2">
                  <div className="form-group">
                    <label htmlFor="prof-dob">DATE OF BIRTH</label>
                    <input
                      id="prof-dob"
                      type="date"
                      value={profDob}
                      onChange={e => setProfDob(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="prof-country">COUNTRY / REGION</label>
                    <input
                      id="prof-country"
                      value={profCountry}
                      onChange={e => setProfCountry(e.target.value)}
                      placeholder="India"
                    />
                  </div>
                </div>

                <div className="admin-grid-3">
                  <div className="form-group">
                    <label htmlFor="prof-gender-pref">STYLE COLLECTION</label>
                    <select
                      id="prof-gender-pref"
                      value={profGenderPref}
                      onChange={e => setProfGenderPref(e.target.value)}
                    >
                      {['Women', 'Men', 'Unisex / Both'].map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="prof-size">PREFERRED GARMENT SIZE</label>
                    <select
                      id="prof-size"
                      value={profSize}
                      onChange={e => setProfSize(e.target.value)}
                    >
                      {dropdownSettings.sizes.map(sz => (
                        <option key={sz} value={sz}>{sz}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="prof-contact">PREFERRED CONTACT</label>
                    <select
                      id="prof-contact"
                      value={profContact}
                      onChange={e => setProfContact(e.target.value)}
                    >
                      {['Email', 'WhatsApp', 'Phone Call', 'SMS'].map(ch => (
                        <option key={ch} value={ch}>{ch}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="prof-notes">TAILORING & STYLING NOTES</label>
                  <textarea
                    id="prof-notes"
                    rows={3}
                    value={profStyleNotes}
                    onChange={e => setProfStyleNotes(e.target.value)}
                    placeholder="Share sleeve/hem preferences, fabric sensitivities, or gift packaging notes..."
                  />
                </div>

                <button className="button-dark" type="submit">
                  SAVE PROFILE CHANGES
                </button>
              </form>
            </div>
          )}

          {/* Delivery Addresses Tab */}
          {portalTab === 'addresses' && (
            <div className="addresses-section">
              <div className="addresses-toolbar">
                <div>
                  <h2>Saved Delivery Addresses</h2>
                  <p className="muted" style={{ margin: '4px 0 0' }}>
                    Save multiple destinations for home, studio, or gifting and select your default for express checkout.
                  </p>
                </div>
                {!showAddressForm && (
                  <button className="button-dark" type="button" onClick={openNewAddressForm}>
                    <Plus size={14} /> ADD NEW ADDRESS
                  </button>
                )}
              </div>

              {showAddressForm && (
                <div className="admin-card" style={{ maxWidth: '780px', marginBottom: '26px' }}>
                  <div className="admin-card-head">
                    <h2>{editingAddressId ? 'Edit Delivery Address' : 'Add New Delivery Address'}</h2>
                    <button
                      type="button"
                      className="table-action-btn"
                      onClick={resetAddressForm}
                    >
                      <X size={13} /> CANCEL
                    </button>
                  </div>
                  <form onSubmit={handleSaveAddress}>
                    <div className="form-group">
                      <label htmlFor="addr-label">ADDRESS LABEL</label>
                      <div className="address-label-chips">
                        {['Home', 'Work / Studio', 'Weekend Residence', 'Gift Recipient'].map(preset => (
                          <button
                            key={preset}
                            type="button"
                            className={`address-label-chip ${addrLabel === preset ? 'active' : ''}`}
                            onClick={() => setAddrLabel(preset)}
                          >
                            {preset}
                          </button>
                        ))}
                      </div>
                      <input
                        id="addr-label"
                        value={addrLabel}
                        onChange={e => setAddrLabel(e.target.value)}
                        placeholder="e.g. Home, Studio, Parents House"
                        required
                      />
                    </div>

                    <div className="admin-grid-2">
                      <div className="form-group">
                        <label htmlFor="addr-recipient">RECIPIENT FULL NAME</label>
                        <input
                          id="addr-recipient"
                          value={addrRecipient}
                          onChange={e => setAddrRecipient(e.target.value)}
                          placeholder="Full name for delivery"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="addr-phone">DELIVERY PHONE NUMBER</label>
                        <input
                          id="addr-phone"
                          type="tel"
                          value={addrPhone}
                          onChange={e => setAddrPhone(e.target.value)}
                          placeholder="+91 98201 44520"
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="addr-street">STREET ADDRESS & APARTMENT</label>
                      <input
                        id="addr-street"
                        value={addrStreet}
                        onChange={e => setAddrStreet(e.target.value)}
                        placeholder="Flat / House No., Building, Street"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="addr-landmark">LANDMARK / DELIVERY INSTRUCTIONS (OPTIONAL)</label>
                      <input
                        id="addr-landmark"
                        value={addrLandmark}
                        onChange={e => setAddrLandmark(e.target.value)}
                        placeholder="e.g. Opposite sea promenade, leave with concierge"
                      />
                    </div>

                    <div className="admin-grid-2">
                      <div className="form-group">
                        <label htmlFor="addr-city">CITY</label>
                        <input
                          id="addr-city"
                          value={addrCity}
                          onChange={e => setAddrCity(e.target.value)}
                          placeholder="Mumbai"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="addr-state">STATE / PROVINCE</label>
                        <input
                          id="addr-state"
                          value={addrState}
                          onChange={e => setAddrState(e.target.value)}
                          placeholder="Maharashtra"
                        />
                      </div>
                    </div>

                    <div className="admin-grid-2">
                      <div className="form-group">
                        <label htmlFor="addr-pin">PIN / POSTAL CODE</label>
                        <input
                          id="addr-pin"
                          value={addrPostal}
                          onChange={e => setAddrPostal(e.target.value)}
                          placeholder="400050"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="addr-country">COUNTRY</label>
                        <input
                          id="addr-country"
                          value={addrCountry}
                          onChange={e => setAddrCountry(e.target.value)}
                          placeholder="India"
                          required
                        />
                      </div>
                    </div>

                    <label className="address-default-check">
                      <input
                        type="checkbox"
                        checked={addrIsDefault}
                        onChange={e => setAddrIsDefault(e.target.checked)}
                      />
                      <span>Set as default delivery address for checkout</span>
                    </label>

                    <div className="address-form-actions">
                      <button className="button-dark" type="submit">
                        {editingAddressId ? 'UPDATE ADDRESS' : 'SAVE NEW ADDRESS'}
                      </button>
                      <button className="table-action-btn" type="button" onClick={resetAddressForm}>
                        CANCEL
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {savedAddresses.length > 0 ? (
                <div className="address-cards-grid">
                  {savedAddresses.map(addr => (
                    <article
                      key={addr.id}
                      className={`address-card ${addr.isDefault ? 'is-default' : ''}`}
                    >
                      <div className="address-card-head">
                        <div className="address-card-badges">
                          <span className="address-label-badge">{addr.label}</span>
                          {addr.isDefault && (
                            <span className="address-default-badge">
                              <CheckCircle2 size={11} /> DEFAULT
                            </span>
                          )}
                        </div>
                        <div className="address-card-actions">
                          <button
                            type="button"
                            className="table-action-btn"
                            onClick={() => openEditAddressForm(addr)}
                            title="Edit address"
                          >
                            <Edit3 size={12} /> EDIT
                          </button>
                          <button
                            type="button"
                            className="table-action-btn danger"
                            onClick={() => handleDeleteAddress(addr.id)}
                            title="Remove address"
                          >
                            <Trash2 size={12} /> REMOVE
                          </button>
                        </div>
                      </div>
                      <h3>{addr.recipientName}</h3>
                      <p className="address-card-lines">
                        {addr.street}
                        {addr.landmark ? <><br /><span className="muted">{addr.landmark}</span></> : null}
                        <br />
                        {[addr.city, addr.state].filter(Boolean).join(', ')} — {addr.postalCode}
                        {addr.country ? <><br />{addr.country}</> : null}
                      </p>
                      <div className="address-card-foot">
                        <span className="muted">Phone: <b>{addr.phone}</b></span>
                        {!addr.isDefault && (
                          <button
                            type="button"
                            className="text-link"
                            onClick={() => handleSetDefaultAddress(addr.id)}
                          >
                            SET AS DEFAULT
                          </button>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                !showAddressForm && (
                  <div className="empty-state">
                    <MapPin size={36} />
                    <h2>No delivery addresses saved.</h2>
                    <p>Add your home, studio, or preferred destination for faster checkout.</p>
                    <button className="button-dark" type="button" onClick={openNewAddressForm}>
                      <Plus size={14} /> ADD YOUR FIRST ADDRESS
                    </button>
                  </div>
                )
              )}
            </div>
          )}

          {/* Wishlist Tab */}
          {portalTab === 'wishlist' && (
            <div>
              {wishlist.length ? (
                <div className="product-grid shop-grid">
                  {products
                    .filter(p => wishlist.includes(p.id))
                    .map(p => (
                      <ProductCard
                        key={p.id}
                        p={p}
                        onOpen={openProductPage}
                        onWish={toggleWish}
                        wished
                      />
                    ))}
                </div>
              ) : (
                <div className="empty-state">
                  <Heart size={36} />
                  <h2>Your wishlist is quiet.</h2>
                  <p>Save pieces you admire by tapping the heart icon while exploring.</p>
                  <button className="button-dark" onClick={() => go('shop')}>
                    EXPLORE COLLECTION
                  </button>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* ADMIN CONSOLE */}
      {route === 'admin' && (
        <AdminConsole
          adminTab={adminTab}
          onSelectTab={handleSelectAdminTab}
          reportSection={reportSection}
          onSelectReportSection={handleSelectReportSection}
          settingsSection={settingsSection}
          onSelectSettingsSection={handleSelectSettingsSection}
          currentUser={currentUser}
          products={products}
          orders={orders}
          adminStats={adminStats}
          dropdownSettings={dropdownSettings}
          storeSettings={storeSettings}
          onUpdateStoreSettings={handleUpdateStoreSettings}
          onResetStoreSettings={handleResetStoreSettings}
          onImportConfiguration={handleImportConfiguration}
          onResetDemoData={handleResetDemoData}
          onUpdateDropdown={handleUpdateDropdown}
          onRenameDropdownOption={handleRenameDropdownOption}
          onResetDropdown={handleResetDropdown}
          onResetAllDropdowns={handleResetAllDropdowns}
          updateOrderStatus={updateOrderStatus}
          setTrackingOrder={setTrackingOrder}
          setEditingProduct={setEditingProduct}
          handleDeleteProduct={handleDeleteProduct}
          newProdName={newProdName}
          setNewProdName={setNewProdName}
          newProdCategory={newProdCategory}
          setNewProdCategory={setNewProdCategory}
          newProdGender={newProdGender}
          setNewProdGender={setNewProdGender}
          newProdPrice={newProdPrice}
          setNewProdPrice={setNewProdPrice}
          newProdOriginal={newProdOriginal}
          setNewProdOriginal={setNewProdOriginal}
          newProdDesc={newProdDesc}
          setNewProdDesc={setNewProdDesc}
          newProdImg={newProdImg}
          setNewProdImg={setNewProdImg}
          newProdColorName={newProdColorName}
          setNewProdColorName={setNewProdColorName}
          newProdColorCode={newProdColorCode}
          setNewProdColorCode={setNewProdColorCode}
          newProdStock={newProdStock}
          setNewProdStock={setNewProdStock}
          newProdSizes={newProdSizes}
          setNewProdSizes={setNewProdSizes}
          newProdIsNew={newProdIsNew}
          setNewProdIsNew={setNewProdIsNew}
          newProdIsBest={newProdIsBest}
          setNewProdIsBest={setNewProdIsBest}
          newProdIsFeatured={newProdIsFeatured}
          setNewProdIsFeatured={setNewProdIsFeatured}
          handleAddNewProduct={handleAddNewProduct}
          go={go}
          handleLogout={handleLogout}
          notify={notify}
        />
      )}

      {/* CART PAGE */}
      {!showMaintenanceScreen && route === 'cart' && (
        <section className="content-page">
          <div className="breadcrumb">
            <button onClick={() => go('home')}>HOME</button>
            <span>/</span>
            <b>YOUR BAG</b>
          </div>
          <div className="cart-head-bar">
            <div>
              <p className="eyebrow">YOUR SELECTION</p>
              <h1>Your bag <span className="muted">({cartCount})</span></h1>
            </div>
            {cart.length > 0 && (
              <button className="text-link" onClick={() => go('shop')}>
                <ArrowLeft size={15} /> CONTINUE SHOPPING
              </button>
            )}
          </div>
          {!cart.length ? (
            <div className="empty-state">
              <ShoppingBag size={34} />
              <h2>Your bag is taking a moment.</h2>
              <p>There’s nothing here just yet. Find something you’ll love.</p>
              <button className="button-dark" onClick={() => go('shop')}>
                DISCOVER THE COLLECTION
              </button>
            </div>
          ) : (
            <div className="cart-layout">
              <div>
                {cart.map((line, i) => {
                  const p = products.find(x => x.id === line.productId)!
                  const v = p?.variants.find(x => x.colorName === line.color) || p?.variants[0]
                  if (!p || !v) return null
                  return (
                    <article className="cart-line" key={`${line.productId}-${line.color}-${line.size}`}>
                      <img
                        src={v.images[0] || p.image}
                        alt={`${p.name}, ${line.color}`}
                        onClick={() => openProductPage(p.id)}
                        style={{ cursor: 'pointer' }}
                      />
                      <div className="cart-info">
                        <span className="product-category">{p.category}</span>
                        <h3 onClick={() => openProductPage(p.id)} style={{ cursor: 'pointer' }}>
                          {p.name}
                        </h3>
                        <p>{line.color} &nbsp;·&nbsp; Size {line.size}</p>
                        <b>{inr(p.price)}</b>
                        <div className="qty-control">
                          <button
                            aria-label="Decrease quantity"
                            onClick={() =>
                              setCart(c =>
                                c.map((x, j) => (j === i ? { ...x, qty: Math.max(1, x.qty - 1) } : x))
                              )
                            }
                          >
                            <Minus size={14} />
                          </button>
                          {line.qty}
                          <button
                            aria-label="Increase quantity"
                            onClick={() =>
                              setCart(c => c.map((x, j) => (j === i ? { ...x, qty: x.qty + 1 } : x)))
                            }
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                      <button className="remove-btn" onClick={() => setCart(c => c.filter((_, j) => j !== i))}>
                        REMOVE
                      </button>
                    </article>
                  )
                })}
              </div>
              <aside className="order-summary">
                <p className="eyebrow">ORDER SUMMARY</p>
                {storeSettings.enablePromoCodes && (
                  <form
                    className="promo-code-row"
                    onSubmit={e => {
                      e.preventDefault()
                      const code = promoInput.trim().toUpperCase()
                      if (!code) return
                      if (code === storeSettings.promoCode.trim().toUpperCase()) {
                        setAppliedPromoCode(code)
                        notify(`Privilege code ${code} applied (${storeSettings.promoDiscountPct}% off)`)
                      } else {
                        notify('Invalid privilege code')
                      }
                    }}
                  >
                    <input
                      value={promoInput}
                      onChange={e => setPromoInput(e.target.value)}
                      placeholder={`Privilege code (e.g. ${storeSettings.promoCode})`}
                      aria-label="Privilege code"
                    />
                    <button type="submit" className="table-action-btn">APPLY</button>
                  </form>
                )}
                <div>
                  <span>Subtotal</span>
                  <b>{inr(subtotal)}</b>
                </div>
                {promoDiscountAmount > 0 && (
                  <div>
                    <span>
                      Privilege ({appliedPromoCode})
                      <button
                        type="button"
                        onClick={() => {
                          setAppliedPromoCode('')
                          setPromoInput('')
                        }}
                        style={{ marginLeft: '6px', border: 0, background: 'none', textDecoration: 'underline', cursor: 'pointer', fontSize: '10px', color: '#888' }}
                      >
                        Remove
                      </button>
                    </span>
                    <b style={{ color: '#2e7d32' }}>−{inr(promoDiscountAmount)}</b>
                  </div>
                )}
                <div>
                  <span>Shipping</span>
                  <b>{shippingFee === 0 ? 'Complimentary' : inr(shippingFee)}</b>
                </div>
                {!storeSettings.pricesIncludeTax && taxAmount > 0 && (
                  <div>
                    <span>Estimated GST ({storeSettings.taxRatePct}%)</span>
                    <b>{inr(taxAmount)}</b>
                  </div>
                )}
                <div className="summary-total">
                  <span>Total</span>
                  <b>{inr(grandTotal)}</b>
                </div>
                <button className="button-dark full" onClick={() => go('checkout')}>
                  PROCEED TO CHECKOUT <ArrowRight size={16} />
                </button>
                <small>Complimentary shipping on orders over {inr(storeSettings.freeShippingThreshold)}.</small>
              </aside>
            </div>
          )}
        </section>
      )}

      {/* WISHLIST PAGE */}
      {!showMaintenanceScreen && route === 'wishlist' && (
        <section className="content-page">
          <div className="breadcrumb">
            <button onClick={() => go('home')}>HOME</button>
            <span>/</span>
            <b>YOUR WISHLIST</b>
          </div>
          <p className="eyebrow">SAVED FOR ANOTHER DAY</p>
          <h1>Your wishlist <span className="muted">({wishlist.length})</span></h1>
          {wishlist.length ? (
            <div className="product-grid shop-grid">
              {products
                .filter(p => wishlist.includes(p.id))
                .map(p => (
                  <ProductCard
                    key={p.id}
                    p={p}
                    onOpen={openProductPage}
                    onWish={toggleWish}
                    wished
                    showRatings={storeSettings.showProductRatings}
                  />
                ))}
            </div>
          ) : (
            <div className="empty-state">
              <Heart size={34} />
              <h2>A place for the pieces you love.</h2>
              <p>Tap the heart on any piece to save it here.</p>
              <button className="button-dark" onClick={() => go('shop')}>
                EXPLORE THE COLLECTION
              </button>
            </div>
          )}
        </section>
      )}

      {/* CHECKOUT PAGE */}
      {!showMaintenanceScreen && route === 'checkout' && (
        <section className="content-page">
          <div className="breadcrumb">
            <button onClick={() => go('home')}>HOME</button>
            <span>/</span>
            <b>CHECKOUT</b>
          </div>
          <p className="eyebrow">A FRONTEND CHECKOUT DEMONSTRATION</p>
          <h1>Almost yours.</h1>
          <p className="muted">Orders generate a live mock order with trackable status and automatic account sync.</p>
          {!storeSettings.allowGuestCheckout && !currentUser ? (
            <div className="empty-state">
              <ShieldCheck size={34} />
              <h2>Sign in required for checkout.</h2>
              <p>Guest checkout is currently disabled by store administration. Please sign in or create an account to place your order.</p>
              <button className="button-dark" onClick={() => go('login')}>
                SIGN IN TO CONTINUE <ArrowRight size={15} />
              </button>
            </div>
          ) : (
          <div className="checkout-grid">
            <form
              className="checkout-form"
              onSubmit={e => {
                e.preventDefault()
                const nameInp = coName.trim() || currentUser?.name || 'Valued Guest'
                const emailInp = coEmail.trim() || currentUser?.email || 'guest@example.com'
                const phoneInp = coPhone.trim() || currentUser?.phone || '+91 98201 00000'
                const addrInp = coAddr.trim() || currentUser?.address || '12, Ocean View'
                const cityInp = coCity.trim() || currentUser?.city || 'Mumbai'
                const pinInp = coPin.trim() || currentUser?.postalCode || '400050'
                const prefix = (storeSettings.orderIdPrefix || 'AUR').trim().toUpperCase() || 'AUR'
                const initialStatus = dropdownSettings.orderStatuses.includes(storeSettings.defaultOrderStatus)
                  ? storeSettings.defaultOrderStatus
                  : dropdownSettings.orderStatuses[0] || 'Processing'
                const deliveryDays = Math.max(1, storeSettings.estimatedDeliveryDays || 4)

                const newOrder: Order = {
                  id: `${prefix}-${Math.floor(10000 + Math.random() * 90000)}`,
                  userId: currentUser?.id || 'guest-' + Date.now(),
                  customerName: nameInp,
                  customerEmail: emailInp,
                  customerPhone: phoneInp,
                  shippingAddress: addrInp,
                  city: cityInp,
                  postalCode: pinInp,
                  items: cart.map(line => {
                    const pr = products.find(x => x.id === line.productId)!
                    const vr = pr?.variants.find(x => x.colorName === line.color) || pr?.variants[0]
                    return {
                      productId: pr?.id || line.productId,
                      productName: pr?.name || 'Atelier Garment',
                      color: line.color,
                      size: line.size,
                      qty: line.qty,
                      price: pr?.price || 5990,
                      image: vr?.images[0] || pr?.image || dressPics[0]
                    }
                  }),
                  totalAmount: grandTotal,
                  status: initialStatus,
                  createdAt: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
                  trackingNumber: `BD-${Math.floor(1000000 + Math.random() * 9000000)}`,
                  courier: dropdownSettings.couriers.includes(checkoutCourier) ? checkoutCourier : dropdownSettings.couriers[0] || 'Blue Dart Apex Express',
                  estimatedDelivery: new Date(Date.now() + deliveryDays * 86400000).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
                }

                if (storeSettings.autoDecrementStock) {
                  setProducts(prev =>
                    prev.map(prod => {
                      const matchingLines = cart.filter(line => line.productId === prod.id)
                      if (!matchingLines.length) return prod
                      return {
                        ...prod,
                        variants: prod.variants.map(v => {
                          const qtyOrdered = matchingLines
                            .filter(l => l.color === v.colorName)
                            .reduce((s, l) => s + l.qty, 0)
                          if (!qtyOrdered) return v
                          return { ...v, stock: Math.max(0, v.stock - qtyOrdered) }
                        })
                      }
                    })
                  )
                }

                setOrders(prev => [newOrder, ...prev])
                setCart([])
                setAppliedPromoCode('')
                setPromoInput('')
                notify(`Order #${newOrder.id} confirmed! Live tracking is active.`)
                if (currentUser) go('account')
                else go('home')
              }}
            >
              <h2>Delivery details</h2>
              {currentUser && savedAddresses.length > 0 && (
                <div className="checkout-saved-addresses">
                  <span className="checkout-saved-label">SAVED ADDRESSES</span>
                  <div className="checkout-address-pills">
                    {savedAddresses.map(addr => (
                      <button
                        key={addr.id}
                        type="button"
                        className={`checkout-address-pill ${selectedCheckoutAddressId === addr.id ? 'active' : ''}`}
                        onClick={() => applyCheckoutAddress(addr)}
                      >
                        <b>{addr.label}{addr.isDefault ? ' · Default' : ''}</b>
                        <span>{addr.street}, {addr.city}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div className="input-grid">
                <label>
                  Full name
                  <input
                    id="co-name"
                    required
                    value={coName}
                    onChange={e => setCoName(e.target.value)}
                    placeholder="Your full name"
                  />
                </label>
                <label>
                  Email address
                  <input
                    id="co-email"
                    required
                    type="email"
                    value={coEmail}
                    onChange={e => setCoEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                </label>
                <label>
                  Phone number
                  <input
                    id="co-phone"
                    required
                    type="tel"
                    value={coPhone}
                    onChange={e => setCoPhone(e.target.value)}
                    placeholder="+91"
                  />
                </label>
                <label>
                  Postal code
                  <input
                    id="co-pin"
                    required
                    value={coPin}
                    onChange={e => setCoPin(e.target.value)}
                    placeholder="PIN code"
                  />
                </label>
                <label className="wide">
                  Address
                  <input
                    id="co-addr"
                    required
                    value={coAddr}
                    onChange={e => {
                      setSelectedCheckoutAddressId('')
                      setCoAddr(e.target.value)
                    }}
                    placeholder="Street, building, apartment"
                  />
                </label>
                <label>
                  City
                  <input
                    id="co-city"
                    required
                    value={coCity}
                    onChange={e => {
                      setSelectedCheckoutAddressId('')
                      setCoCity(e.target.value)
                    }}
                    placeholder="City"
                  />
                </label>
                <label>
                  Courier partner
                  <select
                    value={dropdownSettings.couriers.includes(checkoutCourier) ? checkoutCourier : dropdownSettings.couriers[0] || ''}
                    onChange={e => setCheckoutCourier(e.target.value)}
                    style={{ border: '1px solid var(--line)', padding: '12px', background: '#fff' }}
                  >
                    {dropdownSettings.couriers.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </label>
              </div>
              <button className="button-dark full" type="submit">
                PLACE DEMO ORDER & VIEW TRACKING <ArrowRight size={16} />
              </button>
            </form>
            <aside className="order-summary">
              <p className="eyebrow">YOUR ORDER</p>
              {cart.map((l, i) => {
                const p = products.find(x => x.id === l.productId)!
                return (
                  <div key={i}>
                    <span>{p?.name} · {l.color} / {l.size} × {l.qty}</span>
                    <b>{inr((p?.price || 0) * l.qty)}</b>
                  </div>
                )
              })}
              {promoDiscountAmount > 0 && (
                <div>
                  <span>Privilege ({appliedPromoCode})</span>
                  <b style={{ color: '#2e7d32' }}>−{inr(promoDiscountAmount)}</b>
                </div>
              )}
              <div>
                <span>Shipping</span>
                <b>{shippingFee === 0 ? 'Complimentary' : inr(shippingFee)}</b>
              </div>
              {!storeSettings.pricesIncludeTax && taxAmount > 0 && (
                <div>
                  <span>GST ({storeSettings.taxRatePct}%)</span>
                  <b>{inr(taxAmount)}</b>
                </div>
              )}
              <div className="summary-total">
                <span>Total</span>
                <b>{inr(grandTotal)}</b>
              </div>
              <small>Demonstration order. Adds live order to your profile and admin console.</small>
            </aside>
          </div>
          )}
        </section>
      )}

      {/* ABOUT PAGE */}
      {!showMaintenanceScreen && route === 'about' && (
        <section className="editorial-page">
          <div className="about-hero">
            <img src={photo('photo-1524504388940-b1c1722653e1', 1600)} alt="Portrait from the AURELLE editorial" />
            <div>
              <p className="eyebrow light">THE AURELLE STORY</p>
              <h1>Wear what<br /><i>feels like you.</i></h1>
            </div>
          </div>
          <div className="about-copy">
            <p className="eyebrow">A MORE PERSONAL KIND OF STYLE</p>
            <h2>Not more. Just <i>better.</i></h2>
            <p>
              AURELLE began with a simple thought: getting dressed should feel less like keeping up and more like coming
              home to yourself. We create thoughtful, enduring pieces for real lives—pieces that find their way into
              your everyday and stay there.
            </p>
            <div className="values-grid">
              <div>
                <span>01</span>
                <h3>Considered by design</h3>
                <p>Every line, fabric and finish has a reason to be here.</p>
              </div>
              <div>
                <span>02</span>
                <h3>Made for the long run</h3>
                <p>We choose materials and silhouettes worth returning to.</p>
              </div>
              <div>
                <span>03</span>
                <h3>Always, more personal</h3>
                <p>Style has no rules. The best wardrobe is unmistakably yours.</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CONTACT PAGE */}
      {!showMaintenanceScreen && route === 'contact' && (
        <section className="content-page contact-page">
          <div className="breadcrumb">
            <button onClick={() => go('home')}>HOME</button>
            <span>/</span>
            <b>CONTACT</b>
          </div>
          <p className="eyebrow">WE’RE HERE FOR YOU</p>
          <h1>Let’s talk.</h1>
          <p className="muted">A question about a piece, an order, or just want to say hello? We’d love to hear from you.</p>
          <div className="checkout-grid">
            <form
              className="checkout-form"
              onSubmit={e => {
                e.preventDefault()
                notify('Thank you — your message has been noted.')
              }}
            >
              <h2>Send us a note</h2>
              <div className="input-grid">
                <label>Name<input required placeholder="Your name" defaultValue={currentUser?.name || ''} /></label>
                <label>Email<input required type="email" placeholder="you@example.com" defaultValue={currentUser?.email || ''} /></label>
                <label className="wide">Subject<input required placeholder="How can we help?" /></label>
                <label className="wide">Message<textarea required rows={5} placeholder="Write your message..." /></label>
              </div>
              <button className="button-dark">
                SEND YOUR NOTE <ArrowRight size={16} />
              </button>
              <p className="muted">This demo form does not send an email.</p>
            </form>
            <aside className="contact-details">
              <p className="eyebrow">COME SAY HELLO</p>
              <h3>{storeSettings.storeName} Studio</h3>
              <p>{storeSettings.studioAddress}</p>
              <p>{storeSettings.conciergePhone}<br />{storeSettings.supportEmail}</p>
              <div className="map-frame">
                <iframe
                  title="Map of Pali Hill, Mumbai"
                  src="https://maps.google.com/maps?q=Pali%20Hill%20Mumbai&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </aside>
          </div>
        </section>
      )}

      {/* 404 UNKNOWN ROUTE */}
      {!showMaintenanceScreen && !['about', 'contact', 'checkout', 'wishlist', 'cart', 'shop', 'home', 'product', 'login', 'account', 'admin'].includes(route) && (
        <section className="empty-state">
          <h2>That page has wandered off.</h2>
          <button className="button-dark" onClick={() => go('home')}>
            BACK HOME
          </button>
        </section>
      )}

      {/* FOOTER */}
      {route !== 'admin' && (
        <footer className="footer">
          <div className="footer-main">
            <div>
              <button className="wordmark footer-logo" onClick={() => go('home')}>
                {storeSettings.storeName}<span>®</span>
              </button>
              <p>{storeSettings.storeTagline}</p>
              <div className="social-links">
                <a href="https://instagram.com" aria-label="Instagram">IG</a>
                <a href="https://pinterest.com" aria-label="Pinterest">PI</a>
              </div>
            </div>
            <div>
              <b>THE COLLECTION</b>
              <button onClick={() => { setGender('Women'); go('shop') }}>Women</button>
              <button onClick={() => { setGender('Men'); go('shop') }}>Men</button>
              <button onClick={() => { setSort('New Arrivals'); go('shop') }}>New arrivals</button>
              <button onClick={() => go('shop')}>All pieces</button>
            </div>
            <div>
              <b>CLIENT SERVICES</b>
              <button onClick={() => go(currentUser ? 'account' : 'login')}>My profile & orders</button>
              <button onClick={() => go(currentUser ? 'account' : 'login')}>Track active orders</button>
              <button onClick={() => go('contact')}>Contact atelier</button>
              <button onClick={() => go('cart')}>Your bag</button>
            </div>
            <div>
              <b>THE AURELLE WORLD</b>
              <button onClick={() => go('about')}>Our story</button>
              <button onClick={() => go('wishlist')}>Wishlist</button>
              {currentUser?.role === 'admin' ? (
                <button onClick={() => go('admin')} style={{ color: 'var(--gold)', fontWeight: 600 }}>
                  Admin Dashboard
                </button>
              ) : (
                <button onClick={() => go('login')}>Admin Sign In</button>
              )}
              <span>{storeSettings.studioLocation}</span>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2025 {storeSettings.storeName.toUpperCase()} STUDIO. MADE WITH INTENTION.</span>
            <span>INDIA &nbsp;·&nbsp; INR ₹</span>
            <span>PRIVACY &nbsp; TERMS</span>
          </div>
        </footer>
      )}

      {/* SIZE GUIDE MODAL */}
      {showSizeGuide && <SizeGuideModal onClose={() => setShowSizeGuide(false)} />}

      {/* LIVE ORDER TRACKING MODAL */}
      {trackingOrder && (
        <LiveTrackingModal
          order={trackingOrder}
          onClose={() => setTrackingOrder(null)}
          conciergePhone={storeSettings.conciergePhone}
        />
      )}

      {/* ADMIN PRODUCT EDIT MODAL */}
      {editingProduct && (
        <div className="size-modal-backdrop" onClick={() => setEditingProduct(null)}>
          <div className="edit-modal" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Edit Product">
            <div className="edit-modal-head">
              <div>
                <span className="pdp-eyebrow">UPDATE PRODUCT SPECIFICATIONS</span>
                <h3>Edit Piece: {editingProduct.name}</h3>
              </div>
              <button className="size-modal-close" onClick={() => setEditingProduct(null)}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveProductEdit}>
              <div className="form-group">
                <label>PIECE NAME</label>
                <input
                  required
                  value={editingProduct.name}
                  onChange={e => setEditingProduct({ ...editingProduct, name: e.target.value })}
                />
              </div>

              <div className="admin-grid-2">
                <div className="form-group">
                  <label>COLLECTION CATEGORY</label>
                  <select
                    value={editingProduct.category}
                    onChange={e => setEditingProduct({ ...editingProduct, category: e.target.value })}
                  >
                    {!dropdownSettings.categories.includes(editingProduct.category) && (
                      <option value={editingProduct.category}>{editingProduct.category}</option>
                    )}
                    {dropdownSettings.categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>GENDER</label>
                  <select
                    value={editingProduct.gender}
                    onChange={e => setEditingProduct({ ...editingProduct, gender: e.target.value })}
                  >
                    {!dropdownSettings.genders.includes(editingProduct.gender) && (
                      <option value={editingProduct.gender}>{editingProduct.gender}</option>
                    )}
                    {dropdownSettings.genders.map(g => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="admin-grid-2">
                <div className="form-group">
                  <label>OFFERING PRICE (₹)</label>
                  <input
                    type="number"
                    required
                    value={editingProduct.price}
                    onChange={e => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                  />
                </div>
                <div className="form-group">
                  <label>ORIGINAL PRICE (₹)</label>
                  <input
                    type="number"
                    required
                    value={editingProduct.original}
                    onChange={e => setEditingProduct({ ...editingProduct, original: Number(e.target.value) })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>EDITORIAL DESCRIPTION</label>
                <textarea
                  rows={3}
                  value={editingProduct.description}
                  onChange={e => setEditingProduct({ ...editingProduct, description: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>INVENTORY AVAILABILITY (STOCK PER VARIANT)</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {editingProduct.variants.map((v, vIdx) => (
                    <div
                      key={vIdx}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        background: '#faf8f5',
                        padding: '10px 14px',
                        border: '1px solid var(--line)'
                      }}
                    >
                      <span style={{ fontSize: '11px', fontWeight: 600 }}>{v.colorName}</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontSize: '10px', color: '#666' }}>Units:</span>
                        <input
                          type="number"
                          style={{ width: '80px', padding: '6px', fontSize: '12px' }}
                          value={v.stock}
                          onChange={e => {
                            const newStock = Number(e.target.value)
                            const updatedVars = [...editingProduct.variants]
                            updatedVars[vIdx] = { ...updatedVars[vIdx], stock: newStock }
                            setEditingProduct({ ...editingProduct, variants: updatedVars })
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
                <button
                  type="button"
                  className="table-action-btn"
                  onClick={() => setEditingProduct(null)}
                >
                  CANCEL
                </button>
                <button className="button-dark" type="submit">
                  SAVE PRODUCT UPDATES
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="toast" role="status">
          <Check size={16} />
          {toast}
        </div>
      )}
    </main>
  )
}
