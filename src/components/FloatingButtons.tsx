import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Activity, Globe, X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

type FloatingButtonsProps = {
  onNavigate: (page: 'home' | 'login' | 'about' | 'join' | 'platform') => void;
};

export default function FloatingButtons({ onNavigate }: FloatingButtonsProps) {
  const [activeModal, setActiveModal] = useState<'chat' | 'stats' | 'join' | null>(null);

  return (
    <>
      {/* Floating Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setActiveModal('chat')}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg"
        >
          <MessageCircle className="w-6 h-6 text-white" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setActiveModal('stats')}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg"
        >
          <Activity className="w-6 h-6 text-white" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setActiveModal('join')}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-violet-500 to-purple-600 flex items-center justify-center shadow-lg"
        >
          <Globe className="w-6 h-6 text-white" />
        </motion.button>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setActiveModal(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-white border border-slate-200 rounded-2xl p-6 shadow-2xl"
            >
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {activeModal === 'chat' && <ChatModal />}
              {activeModal === 'stats' && <StatsModal />}
              {activeModal === 'join' && <JoinModal onNavigate={onNavigate} setActiveModal={setActiveModal} />}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function ChatModal() {
  return (
    <div>
      <h3 className="text-2xl text-slate-800 mb-4">AI Support</h3>
      <p className="text-slate-600 mb-4">
        How can we help you today?
      </p>
      <div className="space-y-3 mb-4">
        <Input placeholder="Type your message..." className="bg-slate-50 border-slate-300 text-slate-800" />
      </div>
      <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
        Send Message
      </Button>
    </div>
  );
}

function StatsModal() {
  const stats = [
    { label: 'Energy Saved Today', value: '245 kWh', color: 'from-amber-500 to-orange-500' },
    { label: 'Water Recycled', value: '1,240 L', color: 'from-blue-500 to-cyan-500' },
    { label: 'CO₂ Offset', value: '89 kg', color: 'from-emerald-500 to-teal-500' },
    { label: 'Community Rank', value: '#12', color: 'from-violet-500 to-purple-500' },
  ];

  return (
    <div>
      <h3 className="text-2xl text-slate-800 mb-4">Live Statistics</h3>
      <p className="text-slate-600 mb-6">
        Real-time resource metrics
      </p>
      <div className="space-y-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-slate-50 border border-slate-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">{stat.label}</span>
              <span className={`text-xl bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                {stat.value}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function JoinModal({
  onNavigate,
  setActiveModal,
}: {
  onNavigate: (page: 'join') => void;
  setActiveModal: (modal: null) => void;
}) {
  return (
    <div>
      <h3 className="text-2xl text-slate-800 mb-4">Quick Join</h3>
      <p className="text-slate-600 mb-6">
        Enter your details to get started
      </p>
      <form className="space-y-4">
        <div>
          <Label htmlFor="quick-email" className="text-slate-700">Email Address</Label>
          <Input
            id="quick-email"
            type="email"
            placeholder="you@example.com"
            className="mt-1.5 bg-slate-50 border-slate-300 text-slate-800"
          />
        </div>
        <div>
          <Label htmlFor="resource-type" className="text-slate-700">Resource Type</Label>
          <Select>
            <SelectTrigger className="mt-1.5 bg-slate-50 border-slate-300 text-slate-800">
              <SelectValue placeholder="Select resource" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="water">💧 Water</SelectItem>
              <SelectItem value="electricity">⚡ Electricity</SelectItem>
              <SelectItem value="heat">🔥 Heat</SelectItem>
              <SelectItem value="waste">🗑️ Waste</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button
          type="button"
          onClick={() => {
            setActiveModal(null);
            onNavigate('join');
          }}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
        >
          Continue to Full Form
        </Button>
      </form>
    </div>
  );
}
