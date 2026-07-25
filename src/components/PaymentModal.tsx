import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CreditCard, Smartphone, Building2, Coins, Loader2, Download } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import type { PaymentMethod } from '../src/lib/payments';
import { processBillPayment, checkRegenCreditsBalance } from '../src/lib/payments';
import { generateBillReceipt } from '../src/lib/receipts';
import { toast } from 'sonner';
import type { Bill } from '../src/types/database.types';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  bill: {
    id: string;
    resource: string;
    units: number;
    unitLabel: string;
    cost: number;
    date: string;
  };
  onSuccess: (updatedBill: Bill) => void;
}

const METHOD_LABELS: Record<PaymentMethod, string> = {
  credit_card: 'Credit Card',
  debit_card: 'Debit Card',
  upi: 'UPI',
  net_banking: 'Net Banking',
  regen_credits: 'ReGenCredits',
};

export function PaymentModal({ isOpen, onClose, bill, onSuccess }: PaymentModalProps) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('credit_card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [regenCreditsBalance, setRegenCreditsBalance] = useState(0);
  const [canUseRegenCredits, setCanUseRegenCredits] = useState(false);

  useEffect(() => {
    if (isOpen) {
      checkRegenCreditsBalance(bill.cost).then(({ sufficient, balance }) => {
        setCanUseRegenCredits(sufficient);
        setRegenCreditsBalance(balance);
      });
    }
  }, [isOpen, bill.cost]);

  const paymentMethods: { id: PaymentMethod; label: string; icon: any; disabled?: boolean }[] = [
    { id: 'credit_card', label: 'Credit Card', icon: CreditCard },
    { id: 'debit_card', label: 'Debit Card', icon: CreditCard },
    { id: 'upi', label: 'UPI', icon: Smartphone },
    { id: 'net_banking', label: 'Net Banking', icon: Building2 },
    { id: 'regen_credits', label: `ReGenCredits (₹${regenCreditsBalance})`, icon: Coins, disabled: !canUseRegenCredits },
  ];

  const handlePayment = async () => {
    setIsProcessing(true);
    try {
      const result = await processBillPayment({
        billId: bill.id,
        amount: bill.cost,
        method: selectedMethod,
      });

      if (result.success && result.bill) {
        toast.success('Payment Successful!', { description: result.message });
        onSuccess(result.bill);

        // Auto-generate and download receipt
        try {
          await generateBillReceipt(result.bill, result.transactionId || `TXN${Date.now()}`, METHOD_LABELS[selectedMethod]);
          toast.success('Receipt downloaded!', { description: `Saved as ReGenX_Receipt_${bill.id.substring(0, 8)}.pdf` });
        } catch {
          toast.error('Could not generate receipt — payment still successful');
        }

        onClose();
      } else {
        toast.error('Payment Failed', { description: result.message });
      }
    } catch (error) {
      toast.error('Payment Error', {
        description: error instanceof Error ? error.message : 'An unexpected error occurred',
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
          <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }} transition={{ type: 'spring', duration: 0.5 }}
            className="relative z-10 w-full max-w-md my-8">
            <Card className="bg-white/95 backdrop-blur-xl border-amber-200 shadow-2xl p-6 max-h-[calc(100vh-4rem)] overflow-y-auto">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl text-slate-800">
                  Complete <span className="bg-gradient-to-r from-yellow-500 to-amber-500 bg-clip-text text-transparent">Payment</span>
                </h2>
                <Button variant="ghost" size="sm" onClick={onClose} disabled={isProcessing} className="hover:bg-slate-100">
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {/* Bill Summary */}
              <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-lg p-4 mb-6 border border-amber-200">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Bill ID</span>
                    <span className="text-slate-800 font-medium">{bill.id.substring(0, 8)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Resource Type</span>
                    <span className="text-slate-800 font-medium">{bill.resource}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Units Consumed</span>
                    <span className="text-slate-800 font-medium">{bill.units} {bill.unitLabel}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Billing Month</span>
                    <span className="text-slate-800 font-medium">{bill.date}</span>
                  </div>
                  <div className="h-px bg-amber-300 my-2" />
                  <div className="flex justify-between items-center">
                    <span className="text-slate-800 font-semibold">Total Amount</span>
                    <span className="text-2xl text-amber-600 font-bold">₹{bill.cost}</span>
                  </div>
                </div>
              </div>

              {/* Receipt Note */}
              <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg mb-5 text-xs text-green-700">
                <Download className="w-4 h-4 flex-shrink-0" />
                A PDF receipt will be automatically downloaded after successful payment.
              </div>

              {/* Payment Methods */}
              <div className="space-y-3 mb-6">
                <label className="text-sm text-slate-700 font-medium">Select Payment Method</label>
                {paymentMethods.map(method => {
                  const Icon = method.icon;
                  const isSelected = selectedMethod === method.id;
                  const isDisabled = method.disabled || isProcessing;
                  return (
                    <motion.button key={method.id}
                      onClick={() => !isDisabled && setSelectedMethod(method.id)}
                      disabled={isDisabled}
                      className={`w-full p-4 rounded-lg border-2 transition-all flex items-center gap-3 ${isSelected ? 'border-amber-500 bg-amber-50' : isDisabled ? 'border-slate-200 bg-slate-50 opacity-50 cursor-not-allowed' : 'border-slate-200 bg-white hover:border-amber-300 hover:bg-amber-50/30'}`}
                      whileHover={!isDisabled ? { scale: 1.02 } : {}}
                      whileTap={!isDisabled ? { scale: 0.98 } : {}}>
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isSelected ? 'bg-gradient-to-r from-yellow-500 to-amber-500 text-white' : 'bg-slate-100 text-slate-600'}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className={`text-sm font-medium ${isSelected ? 'text-slate-800' : 'text-slate-600'}`}>{method.label}</p>
                        {method.id === 'regen_credits' && !canUseRegenCredits && (
                          <p className="text-xs text-red-500 mt-1">Insufficient balance (need ₹{bill.cost})</p>
                        )}
                      </div>
                      {isSelected && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-white" />
                        </motion.div>
                      )}
                    </motion.button>
                  );
                })}
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <Button variant="outline" onClick={onClose} disabled={isProcessing} className="flex-1 border-slate-300">Cancel</Button>
                <Button onClick={handlePayment} disabled={isProcessing}
                  className="flex-1 bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600 text-white">
                  {isProcessing ? (
                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Processing...</>
                  ) : (
                    `Pay ₹${bill.cost}`
                  )}
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}