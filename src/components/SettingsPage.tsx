import { motion } from 'motion/react';
import { User, Bell, Shield, Database, Globe, CreditCard } from 'lucide-react';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Button } from './ui/button';

export default function SettingsPage() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl text-slate-800 mb-2">
          <span className="bg-gradient-to-r from-yellow-500 via-amber-500 to-blue-600 bg-clip-text text-transparent">Settings</span>
        </h1>
        <p className="text-slate-600">Manage your account and preferences</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Settings */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          <Card className="bg-white/80 backdrop-blur-xl border-amber-200 shadow-xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-yellow-400 to-amber-500 flex items-center justify-center text-white">
                <User className="w-5 h-5" />
              </div>
              <h2 className="text-xl text-slate-800">Profile Information</h2>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-slate-700">Full Name</Label>
                <Input
                  id="name"
                  defaultValue="Akhil Mekala"
                  className="mt-1.5 bg-white border-amber-300 text-slate-800 focus:border-yellow-500 focus:ring-yellow-500"
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-slate-700">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  defaultValue="akhil@example.com"
                  className="mt-1.5 bg-white border-amber-300 text-slate-800 focus:border-yellow-500 focus:ring-yellow-500"
                />
              </div>
              <div>
                <Label htmlFor="phone" className="text-slate-700">Phone Number</Label>
                <Input
                  id="phone"
                  defaultValue="+91 83409 37254"
                  className="mt-1.5 bg-white border-amber-300 text-slate-800 focus:border-yellow-500 focus:ring-yellow-500"
                />
              </div>
              <Button className="w-full bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600 text-white">
                Update Profile
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Notification Settings */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Card className="bg-white/80 backdrop-blur-xl border-amber-200 shadow-xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-400 to-cyan-500 flex items-center justify-center text-white">
                <Bell className="w-5 h-5" />
              </div>
              <h2 className="text-xl text-slate-800">Notifications</h2>
            </div>

            <div className="space-y-4">
              <SettingRow
                label="Bill Reminders"
                description="Get notified before bills are due"
                defaultChecked={true}
              />
              <SettingRow
                label="Marketplace Updates"
                description="New resources available nearby"
                defaultChecked={true}
              />
              <SettingRow
                label="ReGenCredits Alerts"
                description="When you earn new credits"
                defaultChecked={false}
              />
              <SettingRow
                label="Email Notifications"
                description="Receive updates via email"
                defaultChecked={true}
              />
            </div>
          </Card>
        </motion.div>

        {/* Security Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <Card className="bg-white/80 backdrop-blur-xl border-amber-200 shadow-xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-400 to-pink-500 flex items-center justify-center text-white">
                <Shield className="w-5 h-5" />
              </div>
              <h2 className="text-xl text-slate-800">Security</h2>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="current-password" className="text-slate-700">Current Password</Label>
                <Input
                  id="current-password"
                  type="password"
                  placeholder="••••••••"
                  className="mt-1.5 bg-white border-amber-300 text-slate-800 focus:border-yellow-500 focus:ring-yellow-500"
                />
              </div>
              <div>
                <Label htmlFor="new-password" className="text-slate-700">New Password</Label>
                <Input
                  id="new-password"
                  type="password"
                  placeholder="••••••••"
                  className="mt-1.5 bg-white border-amber-300 text-slate-800 focus:border-yellow-500 focus:ring-yellow-500"
                />
              </div>
              <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white">
                Change Password
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Data & Privacy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <Card className="bg-white/80 backdrop-blur-xl border-amber-200 shadow-xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center text-white">
                <Database className="w-5 h-5" />
              </div>
              <h2 className="text-xl text-slate-800">Data & Privacy</h2>
            </div>

            <div className="space-y-4">
              <SettingRow
                label="Data Sharing"
                description="Share usage data for grid optimization"
                defaultChecked={true}
              />
              <SettingRow
                label="Anonymous Analytics"
                description="Help improve ReGenX platform"
                defaultChecked={true}
              />
              <div className="pt-4 border-t border-amber-200">
                <Button variant="outline" className="w-full border-red-300 text-red-600 hover:bg-red-50">
                  Delete Account
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Placeholder sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <Card className="bg-white/80 backdrop-blur-xl border-amber-200 shadow-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-orange-400 to-red-500 flex items-center justify-center text-white">
                <CreditCard className="w-5 h-5" />
              </div>
              <h2 className="text-xl text-slate-800">Payment Methods</h2>
            </div>
            <p className="text-slate-600 text-sm mb-4">Manage your saved payment methods</p>
            <Button variant="outline" className="w-full border-amber-300 text-slate-700 hover:bg-yellow-50">
              Add Payment Method
            </Button>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <Card className="bg-white/80 backdrop-blur-xl border-amber-200 shadow-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center text-white">
                <Globe className="w-5 h-5" />
              </div>
              <h2 className="text-xl text-slate-800">Preferences</h2>
            </div>
            <div className="space-y-3">
              <div>
                <Label className="text-slate-700">Language</Label>
                <select className="w-full mt-1.5 px-3 py-2 bg-white border border-amber-300 rounded-lg text-slate-800 focus:border-yellow-500 focus:ring-yellow-500">
                  <option>English</option>
                  <option>Hindi</option>
                  <option>Spanish</option>
                </select>
              </div>
              <div>
                <Label className="text-slate-700">Currency</Label>
                <select className="w-full mt-1.5 px-3 py-2 bg-white border border-amber-300 rounded-lg text-slate-800 focus:border-yellow-500 focus:ring-yellow-500">
                  <option>₹ INR</option>
                  <option>$ USD</option>
                  <option>€ EUR</option>
                </select>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

function SettingRow({
  label,
  description,
  defaultChecked,
}: {
  label: string;
  description: string;
  defaultChecked: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-amber-200 last:border-0">
      <div className="flex-1">
        <p className="text-slate-800">{label}</p>
        <p className="text-xs text-slate-600 mt-0.5">{description}</p>
      </div>
      <Switch defaultChecked={defaultChecked} />
    </div>
  );
}
