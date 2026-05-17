import { Task, PipelineStage, activity, KPI } from '../types';

export const TASKS: Task[] = [
  {
    id: '1',
    title: 'Follow up Pengiriman Coklat Bubuk 500g',
    client: 'Mandiri Sejahtera',
    deadline: '2026-05-20',
    countdown: '2 hari lagi',
    priority: 'High',
    status: 'Pending',
    assignedTo: 'Julian Dubois',
    notes: 'Follow up perihal pengiriman batch cocoa powder bulan Juni.',
    crmStage: 'Negotiation'
  },
  {
    id: '2',
    title: 'Penawaran Produk Paket Bundling Spesial Velococoa',
    client: 'Gourmet Pastry Hub',
    deadline: '2026-05-18',
    countdown: '1 hari lagi',
    priority: 'Medium',
    status: 'In Progress',
    assignedTo: 'Julian Dubois',
    crmStage: 'Quotation Sent'
  },
  {
    id: '3',
    title: 'Invoice Tagihan Bahan Baku',
    client: 'International Hotel Group',
    deadline: '2026-05-19',
    countdown: 'Besok',
    priority: 'High',
    status: 'Pending',
    assignedTo: 'Julian Dubois',
    crmStage: 'Waiting Payment'
  },
];

export const PIPELINE: PipelineStage[] = [
  {
    id: 'new',
    name: 'New Lead',
    deals: [
      { 
        id: 'd1', 
        companyName: 'Velococoa Prospect A', 
        contactPerson: 'Bpk. Budi',
        phone: '+62 812 0000 1111',
        whatsapp: '+62 812 0000 1111',
        email: 'budi@velococoa.client.id',
        address: 'Jakarta Selatan',
        value: 'Rp 45.000.000', 
        status: 'Warm', 
        owner: 'Amara',
        lastContacted: '2026-05-10',
        history: []
      },
    ],
  },
];

export const KPIS: KPI[] = [
  { label: 'Revenue', value: 'Rp 1.284.300.000', trend: '+12.5%', isPositive: true, icon: 'DollarSign' },
  { label: 'New Leads', value: '48', trend: '+5.2%', isPositive: true, icon: 'Users' },
  { label: 'Conversion', value: '24.8%', trend: '-1.2%', isPositive: false, icon: 'Target' },
  { label: 'Active Deals', value: '156', trend: '+8.4%', isPositive: true, icon: 'Briefcase' },
];

export const RECENT_ACTIVITIES: activity[] = [
  { id: 'a1', text: 'Mandiri Sejahtera meminta penawaran Coklat Bubuk 500g', time: '10 menit lalu', icon: 'FileText' },
  { id: 'a2', text: 'Gourmet Pastry Hub menyelesaikan pembayaran Hampers Akhir Tahun Korporat', time: '1 jam lalu', icon: 'CheckCircle' },
  { id: 'a3', text: 'Lead baru dari kampanye email Paket Coklat Premium', time: '3 jam lalu', icon: 'Mail' },
  { id: 'a4', text: 'Kampanye pemasaran mencapai 120 penerima', time: '5 jam lalu', icon: 'Send' },
];

export const MARKETING_DATA = [
  { name: 'Nov', leads: 400, conv: 240 },
  { name: 'Dec', leads: 850, conv: 520 }, // High due to hampers
  { name: 'Jan', leads: 420, conv: 210 },
  { name: 'Feb', leads: 500, conv: 280 }, // Valentine's
  { name: 'Mar', leads: 600, conv: 350 },
  { name: 'Apr', leads: 750, conv: 420 },
];

export const CHANNEL_DATA = [
  { name: 'B2B Outreach', value: 500 },
  { name: 'Instagram Ads', value: 350 },
  { name: 'Email Newsletters', value: 200 },
  { name: 'SEO & Organic', value: 150 },
];

export const SALES_TARGET_DATA = [
  { month: 'Nov', revenue: 120000000, target: 100000000 },
  { month: 'Dec', revenue: 350000000, target: 250000000 },
  { month: 'Jan', revenue: 150000000, target: 180000000 },
  { month: 'Feb', revenue: 280000000, target: 200000000 },
  { month: 'Mar', revenue: 220000000, target: 200000000 },
  { month: 'Apr', revenue: 310000000, target: 250000000 },
];
