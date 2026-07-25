import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Loader2, TrendingUp, TrendingDown } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { buyResource, sellResource } from '../src/lib/marketplace';
import { toast } from 'sonner';
import type { MarketplaceListing } from '../src/types/database.types';

interface MarketplaceModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: MarketplaceListing;
  onSuccess: (creditsEarned?: number) => void;
}

export function MarketplaceModal({ isOpen, onClose, item, onSuccess }: MarketplaceModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  const totalPrice = item.price * quantity;
  const estimatedCredits = Math.floor(totalPrice * (item.listing_type === 'buy' ? 0.05 : 0.15));

  const handleTransaction = async () => {
    setIsProcessing(true);
    try {
      // Pass the real Firestore document ID
      const request = { listingId: item.id, quantity };

      const result = item.listing_type === 'buy'
        ? await buyResource(request)
        : await sellResource(request);

      if (result.success) {
        toast.success('Transaction Successful!', {
          description: `${result.message}. You earned ${result.creditsEarned || 0} ReGenCredits!`,
        });
        onSuccess(result.creditsEarned);
        onClose();
      } else {
        toast.error('Transaction Failed', { description: result.message });
      }
    } catch (error) {
      toast.error('Transaction Error', {
        description: error instanceof Error ? error.message : 'An unexpected error occurred',
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const color = item.resource_type === 'water' ? 'from-blue-400 to-blue-600'
    : item.resource_type === 'electricity' ? 'from-yellow-400 to-amber-500'
      : item.resource_type === 'heat' ? 'from-orange-400 to-red-500'
        : 'from-green-400 to-emerald-600';

  const borderColor = item.resource_type === 'water' ? 'border-blue-200'
    : item.resource_type === 'electricity' ? 'border-yellow-200'
      : item.resource_type === 'heat' ? 'border-orange-200'
        : 'border-green-200';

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
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${color} flex items-center justify-center text-white shadow-lg`}>
                    {item.listing_type === 'buy' ? <TrendingUp className="w-6 h-6" /> : <TrendingDown className="w-6 h-6" />}
                  </div>
                  <h2 className="text-2xl text-slate-800">
                    {item.listing_type === 'buy' ? 'Buy' : 'Sell'}{' '}
                    <span className="bg-gradient-to-r from-yellow-500 to-amber-500 bg-clip-text text-transparent">Resource</span>
                  </h2>
                </div>
                <Button variant="ghost" size="sm" onClick={onClose} disabled={isProcessing} className="hover:bg-slate-100">
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {/* Resource Details */}
              <div className={`bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 mb-6 border-2 ${borderColor}`}>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 text-sm">Resource Type</span>
                    <span className="text-slate-800 font-semibold capitalize">{item.resource_type}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 text-sm">Source</span>
                    <span className="text-slate-800 text-sm">{item.description}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 text-sm">Available</span>
                    <span className="text-slate-800 font-medium">{item.quantity} {item.unit}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 text-sm">Price per {item.unit}</span>
                    <span className="text-amber-600 font-semibold">₹{item.price}</span>
                  </div>
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="mb-6">
                <label className="text-sm text-slate-700 font-medium mb-2 block">Select Quantity</label>
                <div className="flex items-center gap-3">
                  <Button variant="outline" size="sm" onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1 || isProcessing} className="w-10 h-10 p-0">-</Button>
                  <div className="flex-1 text-center">
                    <input type="number" value={quantity}
                      onChange={e => setQuantity(Math.min(item.quantity, Math.max(1, parseInt(e.target.value) || 1)))}
                      min={1} max={item.quantity} disabled={isProcessing}
                      className="w-full text-center text-2xl font-bold text-slate-800 bg-transparent border-0 focus:outline-none" />
                    <p className="text-xs text-slate-500">{item.unit}</p>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => setQuantity(Math.min(item.quantity, quantity + 1))}
                    disabled={quantity >= item.quantity || isProcessing} className="w-10 h-10 p-0">+</Button>
                </div>
                <div className="flex gap-2 mt-3">
                  {[25, 50, 75, 100].map(percent => {
                    const val = Math.floor(item.quantity * (percent / 100));
                    if (val < 1) return null;
                    return (
                      <Button key={percent} variant="outline" size="sm" onClick={() => setQuantity(val)}
                        disabled={isProcessing} className="flex-1 text-xs">{percent}%</Button>
                    );
                  })}
                </div>
              </div>

              {/* Transaction Summary */}
              <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-lg p-4 mb-6 border border-amber-200">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Total Price</span>
                    <span className="text-slate-800 font-semibold">₹{totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">ReGenCredits Earned</span>
                    <span className="text-green-600 font-semibold">+{estimatedCredits}</span>
                  </div>
                  <div className="h-px bg-amber-300 my-2" />
                  <div className="flex justify-between items-center">
                    <span className="text-slate-800 font-semibold">{item.listing_type === 'buy' ? 'You Pay' : 'You Earn'}</span>
                    <span className="text-2xl text-amber-600 font-bold">₹{totalPrice.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <Button variant="outline" onClick={onClose} disabled={isProcessing} className="flex-1 border-slate-300">Cancel</Button>
                <Button onClick={handleTransaction} disabled={isProcessing}
                  className={`flex-1 ${item.listing_type === 'buy' ? 'bg-gradient-to-r from-blue-500 to-cyan-500' : 'bg-gradient-to-r from-green-500 to-emerald-500'} text-white`}>
                  {isProcessing ? (
                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Processing...</>
                  ) : (
                    <>Confirm {item.listing_type === 'buy' ? 'Purchase' : 'Sale'}</>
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