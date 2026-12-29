import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Activity, Globe, X, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { toast } from 'sonner';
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
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-40">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setActiveModal('chat')}
          aria-label="Open AI Support Chat"
          className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg hover:shadow-xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <MessageCircle className="w-6 h-6 text-white" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setActiveModal('stats')}
          aria-label="View Live Grid Statistics"
          className="w-14 h-14 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg hover:shadow-xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          <Activity className="w-6 h-6 text-white" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setActiveModal('join')}
          aria-label="Quick Join ReGenX Network"
          className="w-14 h-14 rounded-full bg-gradient-to-r from-violet-500 to-purple-600 flex items-center justify-center shadow-lg hover:shadow-xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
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
              className="relative w-full max-w-md bg-white/95 backdrop-blur-xl border border-slate-200 rounded-2xl p-6 shadow-2xl"
            >
              <button
                onClick={() => setActiveModal(null)}
                aria-label="Close modal"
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
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Array<{ sender: 'ai' | 'user'; text: string }>>([
    { sender: 'ai', text: 'Hello! I am ReGenX AI Support. How can I help you optimize your resources today?' },
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const userText = message;
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setMessage('');

    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        { sender: 'ai', text: `Thanks for your question! ReGenX helps you trade water, electricity, heat, and waste in Hyderabad. Visit the Platform page or register to get started!` },
      ]);
    }, 800);
  };

  return (
    <div>
      <h3 className="text-xl font-bold text-slate-800 mb-2">AI Resource Assistant</h3>
      <p className="text-xs text-slate-600 mb-4">
        Ask anything about resource trading, ReGenCredits, or grid connectivity.
      </p>

      <div className="h-48 overflow-y-auto space-y-3 mb-4 p-3 bg-slate-50 border border-slate-200 rounded-xl">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] text-xs p-3 rounded-xl ${
                msg.sender === 'user'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-br-none'
                  : 'bg-white border border-slate-200 text-slate-700 rounded-bl-none shadow-sm'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSend} className="flex gap-2">
        <Input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask a question..."
          className="bg-slate-50 border-slate-300 text-xs text-slate-800 flex-1"
        />
        <Button
          type="submit"
          size="sm"
          className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
        >
          <Send className="w-3.5 h-3.5" />
        </Button>
      </form>
    </div>
  );
}

function StatsModal() {
  const stats = [
    { label: 'Energy Saved Today', value: '2,845 kWh', color: 'from-amber-500 to-orange-500' },
    { label: 'Water Recycled', value: '15,240 L', color: 'from-blue-500 to-cyan-500' },
    { label: 'CO₂ Offset', value: '1,240 kg', color: 'from-emerald-500 to-teal-500' },
    { label: 'Active Connected Nodes', value: '156 Buildings', color: 'from-violet-500 to-purple-500' },
  ];

  return (
    <div>
      <h3 className="text-xl font-bold text-slate-800 mb-1">Live Hyderabad Grid Metrics</h3>
      <p className="text-xs text-slate-600 mb-4">
        Real-time telemetry aggregated across connected nodes
      </p>
      <div className="space-y-3">
        {stats.map((stat, index) => (
          <div key={index} className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-600 font-medium">{stat.label}</span>
              <span className={`text-lg font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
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
  const [quickEmail, setQuickEmail] = useState('');

  return (
    <div>
      <h3 className="text-xl font-bold text-slate-800 mb-1">Quick Registration</h3>
      <p className="text-xs text-slate-600 mb-4">
        Enter your email to begin connecting your building to ReGenX
      </p>
      <form className="space-y-4">
        <div>
          <Label htmlFor="quick-email" className="text-xs text-slate-700 font-medium">Email Address</Label>
          <Input
            id="quick-email"
            type="email"
            value={quickEmail}
            onChange={(e) => setQuickEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1 bg-slate-50 border-slate-300 text-xs text-slate-800"
          />
        </div>
        <div>
          <Label htmlFor="resource-type" className="text-xs text-slate-700 font-medium">Primary Resource</Label>
          <Select defaultValue="water">
            <SelectTrigger className="mt-1 bg-slate-50 border-slate-300 text-xs text-slate-800">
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
            toast.info('Complete the form to finish joining ReGenX');
          }}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-xs py-5"
        >
          Continue Registration
        </Button>
      </form>
    </div>
  );
}
