import { motion } from 'motion/react';
import { Droplet, Zap, Flame, Recycle, Download, CheckCircle, Clock, CreditCard, Loader2, ShoppingCart, TrendingUp } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useState, useEffect } from 'react';
import { PaymentModal } from './PaymentModal';
import { generateBillReceipt, generateMarketplaceReceipt } from '../src/lib/receipts';
import { getUserMarketplacePayments } from '../src/lib/marketplace';
import { toast } from 'sonner';
import { db } from '../src/lib/firebaseClient';
import { getCurrentUser } from '../src/lib/auth';
import { collection, query, where, getDocs, addDoc } from 'firebase/firestore';
import type { Bill as DBBill } from '../src/types/database.types';

// ─── Resource helpers ────────────────────────────────────────────────────────
const RESOURCE_ICONS: Record<string, any> = {
  Water: Droplet, Electricity: Zap, Heat: Flame, 'Waste Processing': Recycle,
  water: Droplet, electricity: Zap, heat: Flame, waste: Recycle,
};
const RESOURCE_COLORS: Record<string, string> = {
  Water: 'from-blue-400 to-blue-600', Electricity: 'from-yellow-400 to-amber-500',
  Heat: 'from-orange-400 to-red-500', 'Waste Processing': 'from-green-400 to-emerald-600',
  water: 'from-blue-400 to-blue-600', electricity: 'from-yellow-400 to-amber-500',
  heat: 'from-orange-400 to-red-500', waste: 'from-green-400 to-emerald-600',
};
const DEMO_BILLS = [
  { bill_type: 'Water', amount: 450, units_consumed: 450, period_start: '2025-10-01', period_end: '2025-10-31', due_date: '2025-10-15', status: 'paid' as const },
  { bill_type: 'Electricity', amount: 1120, units_consumed: 280, period_start: '2025-10-01', period_end: '2025-10-31', due_date: '2025-10-20', status: 'pending' as const },
  { bill_type: 'Heat', amount: 600, units_consumed: 150, period_start: '2025-10-01', period_end: '2025-10-31', due_date: '2025-10-12', status: 'paid' as const },
  { bill_type: 'Waste Processing', amount: 340, units_consumed: 85, period_start: '2025-10-01', period_end: '2025-10-31', due_date: '2025-10-18', status: 'pending' as const },
];

// ─── Types ───────────────────────────────────────────────────────────────────
interface MarketplacePaymentEntry {
  id: string;
  type: 'purchase' | 'sale';
  resource_type: string;
  quantity: number;
  unit: string;
  price_per_unit: number;
  amount: number;
  credits_earned: number;
  status: string;
  description: string;
  transaction_id: string;
  created_at: string;
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function BillsPage() {
  const [bills, setBills] = useState<DBBill[]>([]);
  const [marketplacePayments, setMarketplacePayments] = useState<MarketplacePaymentEntry[]>([]);
  const [selectedBill, setSelectedBill] = useState<DBBill | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'bills' | 'marketplace'>('bills');

  useEffect(() => { loadAll(); }, []);

  const loadAll = async () => {
    setLoading(true);
    try {
      const user = await getCurrentUser();
      if (!user) { setLoading(false); return; }

      // Load utility bills
      const billsRef = collection(db, 'bills');
      // No orderBy — avoids composite index requirement on fresh Firebase project
      const q = query(billsRef, where('user_id', '==', user.uid));
      const snap = await getDocs(q);
      if (snap.empty) {
        const now = new Date().toISOString();
        const seeded: DBBill[] = [];
        for (const demo of DEMO_BILLS) {
          const docRef = await addDoc(billsRef, { ...demo, user_id: user.uid, currency: 'INR', provider: 'ReGenX Grid', created_at: now, updated_at: now });
          seeded.push({ ...demo, id: docRef.id, user_id: user.uid, currency: 'INR', provider: 'ReGenX Grid', created_at: now, updated_at: now });
        }
        setBills(seeded);
      } else {
        setBills(snap.docs.map(d => ({ ...d.data(), id: d.id } as DBBill)));
      }

      // Load marketplace payments
      const mp = await getUserMarketplacePayments() as MarketplacePaymentEntry[];
      setMarketplacePayments(mp);
    } catch (err) {
      console.error('Error loading bills:', err);
      toast.error('Failed to load payment data');
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentSuccess = (updatedBill: DBBill) => {
    setBills(prev => prev.map(b => b.id === updatedBill.id ? updatedBill : b));
  };

  const handleDownloadBillReceipt = async (bill: DBBill) => {
    try {
      await generateBillReceipt(bill, bill.payment_reference || `TXN${Date.now()}`, bill.payment_method || 'Card');
      toast.success('Receipt downloaded!');
    } catch { toast.error('Failed to generate receipt'); }
  };

  const handleDownloadMarketplaceReceipt = async (mp: MarketplacePaymentEntry) => {
    try {
      await generateMarketplaceReceipt(mp);
      toast.success('Receipt downloaded!');
    } catch { toast.error('Failed to generate receipt'); }
  };

  const totalDue = bills.filter(b => b.status === 'pending').reduce((s, b) => s + b.amount, 0);
  const totalPaid = bills.filter(b => b.status === 'paid').reduce((s, b) => s + b.amount, 0);
  const totalMarketplace = marketplacePayments.reduce((s, m) => s + m.amount, 0);

  const chartData = [
    { month: 'May', bills: 2400, marketplace: 0 },
    { month: 'Jun', bills: 2200, marketplace: 0 },
    { month: 'Jul', bills: 2600, marketplace: 0 },
    { month: 'Aug', bills: 2300, marketplace: 0 },
    { month: 'Sep', bills: 2500, marketplace: 0 },
    { month: 'Oct', bills: totalPaid + totalDue, marketplace: totalMarketplace },
  ];

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <h1 className="text-4xl text-slate-800 mb-2">
          Bills & <span className="bg-gradient-to-r from-yellow-500 via-amber-500 to-blue-600 bg-clip-text text-transparent">Payments</span>
        </h1>
        <p className="text-slate-600">Manage your utility bills and marketplace transaction history</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Due This Month', value: `₹${totalDue.toLocaleString()}`, icon: Clock, gradient: 'from-red-500 to-orange-500' },
          { label: 'Bills Paid', value: `₹${totalPaid.toLocaleString()}`, icon: CheckCircle, gradient: 'from-green-500 to-emerald-500' },
          { label: 'Marketplace Spend', value: `₹${totalMarketplace.toLocaleString()}`, icon: ShoppingCart, gradient: 'from-blue-500 to-cyan-500' },
          { label: 'Total Activity', value: `₹${(totalDue + totalPaid + totalMarketplace).toLocaleString()}`, icon: TrendingUp, gradient: 'from-yellow-500 to-amber-500' },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div key={stat.label} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 * (i + 1), duration: 0.6 }}>
              <Card className={`bg-gradient-to-br ${stat.gradient} border-0 text-white p-6 shadow-2xl relative overflow-hidden`}>
                <motion.div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 3, repeat: Infinity }} />
                <div className="relative z-10">
                  <Icon className="w-8 h-8 mb-3" />
                  <p className="text-sm opacity-90 mb-1">{stat.label}</p>
                  <p className="text-3xl">{stat.value}</p>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-amber-200">
        <button
          onClick={() => setActiveTab('bills')}
          className={`px-6 py-3 text-sm font-medium transition-all border-b-2 ${activeTab === 'bills' ? 'border-amber-500 text-amber-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
          Utility Bills ({bills.length})
        </button>
        <button
          onClick={() => setActiveTab('marketplace')}
          className={`px-6 py-3 text-sm font-medium transition-all border-b-2 ${activeTab === 'marketplace' ? 'border-amber-500 text-amber-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
          Marketplace Transactions ({marketplacePayments.length})
        </button>
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
          <span className="ml-3 text-slate-600">Loading payment data from Firebase...</span>
        </div>
      ) : activeTab === 'bills' ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {bills.map((bill, i) => (
            <BillCard key={bill.id} bill={bill} delay={i * 0.1}
              onPayClick={() => { setSelectedBill(bill); setShowPaymentModal(true); }}
              onDownloadReceipt={handleDownloadBillReceipt} />
          ))}
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {marketplacePayments.length === 0 ? (
            <div className="col-span-2 text-center py-16 text-slate-500">
              <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>No marketplace transactions yet.</p>
              <p className="text-xs mt-1">Go to the Marketplace to buy or sell resources.</p>
            </div>
          ) : marketplacePayments.map((mp, i) => (
            <MarketplacePaymentCard key={mp.id} payment={mp} delay={i * 0.1}
              onDownloadReceipt={handleDownloadMarketplaceReceipt} />
          ))}
        </motion.div>
      )}

      {/* Chart */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.6 }}>
        <Card className="bg-white/80 backdrop-blur-xl border-amber-200 shadow-xl p-6">
          <h2 className="text-2xl text-slate-800 mb-6">Bills vs Marketplace Spend (Last 6 Months)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <defs>
                <linearGradient id="billsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.4} />
                </linearGradient>
                <linearGradient id="mktGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.4} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f59e0b20" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip contentStyle={{ backgroundColor: 'rgba(255,255,255,0.95)', border: '1px solid #fbbf24', borderRadius: '8px' }} />
              <Legend />
              <Bar dataKey="bills" fill="url(#billsGradient)" name="Utility Bills (₹)" radius={[8, 8, 0, 0]} />
              <Bar dataKey="marketplace" fill="url(#mktGradient)" name="Marketplace (₹)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </motion.div>

      {/* Payment Modal */}
      {showPaymentModal && selectedBill && (
        <PaymentModal
          isOpen={showPaymentModal}
          bill={{ id: selectedBill.id, resource: selectedBill.bill_type, units: selectedBill.units_consumed || 0, unitLabel: selectedBill.bill_type === 'Water' ? 'L' : selectedBill.bill_type === 'Electricity' || selectedBill.bill_type === 'Heat' ? 'kWh' : 'kg', cost: selectedBill.amount, date: selectedBill.due_date }}
          onClose={() => setShowPaymentModal(false)}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
}

// ─── Bill Card ────────────────────────────────────────────────────────────────
function BillCard({ bill, delay, onPayClick, onDownloadReceipt }: { bill: DBBill; delay: number; onPayClick: () => void; onDownloadReceipt: (b: DBBill) => void }) {
  const Icon = RESOURCE_ICONS[bill.bill_type] || CreditCard;
  const color = RESOURCE_COLORS[bill.bill_type] || 'from-slate-400 to-slate-600';
  return (
    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay, duration: 0.5 }} whileHover={{ scale: 1.02, y: -2 }}>
      <Card className="bg-white/80 backdrop-blur-xl border-amber-200 shadow-lg hover:shadow-2xl transition-all p-5 relative overflow-hidden">
        <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${color} opacity-5 rounded-full blur-2xl`} />
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${color} flex items-center justify-center text-white shadow-lg`}><Icon className="w-6 h-6" /></div>
              <div><h3 className="text-slate-800">{bill.bill_type}</h3><p className="text-xs text-slate-500">{bill.due_date}</p></div>
            </div>
            <Badge className={bill.status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}>
              {bill.status === 'paid' ? <><CheckCircle className="w-3 h-3 mr-1 inline" />Paid</> : <><Clock className="w-3 h-3 mr-1 inline" />Pending</>}
            </Badge>
          </div>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm"><span className="text-slate-600">Units Consumed</span><span className="text-slate-800">{bill.units_consumed || '—'}</span></div>
            <div className="flex justify-between"><span className="text-slate-600">Total Cost</span><span className="text-xl text-slate-800">₹{bill.amount}</span></div>
          </div>
          {bill.status === 'pending' ? (
            <Button className="w-full bg-gradient-to-r from-yellow-500 to-amber-500 text-white" onClick={onPayClick}>Pay Now</Button>
          ) : (
            <Button variant="outline" className="w-full border-slate-300 text-slate-600 hover:bg-slate-50" onClick={() => onDownloadReceipt(bill)}>
              <Download className="w-4 h-4 mr-2" /> Download Receipt
            </Button>
          )}
        </div>
      </Card>
    </motion.div>
  );
}

// ─── Marketplace Payment Card ─────────────────────────────────────────────────
function MarketplacePaymentCard({ payment, delay, onDownloadReceipt }: { payment: MarketplacePaymentEntry; delay: number; onDownloadReceipt: (mp: MarketplacePaymentEntry) => void }) {
  const Icon = RESOURCE_ICONS[payment.resource_type] || ShoppingCart;
  const color = RESOURCE_COLORS[payment.resource_type] || 'from-slate-400 to-slate-600';
  const isSale = payment.type === 'sale';

  return (
    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay, duration: 0.5 }} whileHover={{ scale: 1.02, y: -2 }}>
      <Card className="bg-white/80 backdrop-blur-xl border-amber-200 shadow-lg hover:shadow-2xl transition-all p-5 relative overflow-hidden">
        <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${color} opacity-5 rounded-full blur-2xl`} />
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${color} flex items-center justify-center text-white shadow-lg`}><Icon className="w-6 h-6" /></div>
              <div>
                <h3 className="text-slate-800 capitalize">{payment.resource_type}</h3>
                <p className="text-xs text-slate-500">{new Date(payment.created_at).toLocaleDateString('en-IN')}</p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <Badge className={isSale ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}>
                {isSale ? 'Sale' : 'Purchase'}
              </Badge>
              <Badge className="bg-emerald-100 text-emerald-700 text-xs">
                <CheckCircle className="w-3 h-3 mr-1 inline" />Completed
              </Badge>
            </div>
          </div>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm"><span className="text-slate-600">Quantity</span><span className="text-slate-800">{payment.quantity} {payment.unit}</span></div>
            <div className="flex justify-between text-sm"><span className="text-slate-600">Price per unit</span><span className="text-slate-800">₹{payment.price_per_unit}</span></div>
            <div className="flex justify-between text-sm"><span className="text-slate-600">ReGenCredits Earned</span><span className="text-amber-600">+{payment.credits_earned}</span></div>
            <div className="flex justify-between">
              <span className="text-slate-600">{isSale ? 'You Earned' : 'You Paid'}</span>
              <span className="text-xl text-slate-800">₹{payment.amount}</span>
            </div>
          </div>
          <Button variant="outline" className="w-full border-slate-300 text-slate-600 hover:bg-slate-50" onClick={() => onDownloadReceipt(payment)}>
            <Download className="w-4 h-4 mr-2" /> Download Receipt
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}