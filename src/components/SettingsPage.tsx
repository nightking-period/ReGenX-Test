import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Bell, Shield, Database, Globe, CreditCard, Loader2, AlertTriangle, Check } from 'lucide-react';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Button } from './ui/button';
import { getCurrentUser, updatePassword } from '../lib/auth';
import { updateProfile } from 'firebase/auth';
import { toast } from 'sonner';

export default function SettingsPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [loadingUser, setLoadingUser] = useState(true);
  const [profileSaving, setProfileSaving] = useState(false);

  // Password state
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [passwordSaving, setPasswordSaving] = useState(false);

  // Delete account modal state
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Preferences
  const [billReminders, setBillReminders] = useState(true);
  const [marketplaceUpdates, setMarketplaceUpdates] = useState(true);
  const [creditAlerts, setCreditAlerts] = useState(false);
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [dataSharing, setDataSharing] = useState(true);
  const [anonymousAnalytics, setAnonymousAnalytics] = useState(true);
  const [language, setLanguage] = useState('English');
  const [currency, setCurrency] = useState('₹ INR');

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const user = await getCurrentUser();
      if (user) {
        setFullName(user.displayName || '');
        setEmail(user.email || '');
        setPhone(user.phoneNumber || '+91 98765 43210');
      }
    } catch (err) {
      console.error('Error loading user data:', err);
    } finally {
      setLoadingUser(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSaving(true);
    try {
      const user = await getCurrentUser();
      if (!user) throw new Error('Not authenticated');

      await updateProfile(user, { displayName: fullName });
      toast.success('Profile updated successfully!', {
        description: 'Your display name has been saved.',
      });
    } catch (err) {
      toast.error('Failed to update profile', {
        description: err instanceof Error ? err.message : 'Please try again',
      });
    } finally {
      setProfileSaving(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword || newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setPasswordSaving(true);
    try {
      const { error } = await updatePassword(newPassword);
      if (error) {
        toast.error('Password Change Failed', { description: error.message });
      } else {
        toast.success('Password updated successfully!');
        setNewPassword('');
        setConfirmNewPassword('');
      }
    } catch (err) {
      toast.error('Failed to change password');
    } finally {
      setPasswordSaving(false);
    }
  };

  const handleTogglePreference = (label: string, value: boolean, setter: (val: boolean) => void) => {
    setter(value);
    toast.success(`${label} ${value ? 'enabled' : 'disabled'}`);
  };

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl md:text-4xl text-slate-800 mb-1 font-bold">
          <span className="bg-gradient-to-r from-yellow-500 via-amber-500 to-blue-600 bg-clip-text text-transparent">
            Account Settings
          </span>
        </h1>
        <p className="text-slate-600 text-sm">Manage your profile, preferences, and security settings</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Settings */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          <Card className="bg-white/80 backdrop-blur-xl border-amber-200 shadow-xl p-6 h-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-yellow-400 to-amber-500 flex items-center justify-center text-white shadow-md">
                <User className="w-5 h-5" />
              </div>
              <h2 className="text-xl text-slate-800 font-semibold">Profile Information</h2>
            </div>

            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-slate-700 font-medium">Full Name</Label>
                <Input
                  id="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  disabled={loadingUser || profileSaving}
                  placeholder="Enter your name"
                  className="mt-1.5 bg-white border-amber-300 text-slate-800 focus:border-yellow-500"
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-slate-700 font-medium">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  disabled
                  className="mt-1.5 bg-slate-100 border-slate-300 text-slate-500 cursor-not-allowed"
                />
                <p className="text-[10px] text-slate-400 mt-1">Email address is managed via Firebase Auth</p>
              </div>
              <div>
                <Label htmlFor="phone" className="text-slate-700 font-medium">Phone Number</Label>
                <Input
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  disabled={loadingUser || profileSaving}
                  className="mt-1.5 bg-white border-amber-300 text-slate-800 focus:border-yellow-500"
                />
              </div>
              <Button
                type="submit"
                disabled={profileSaving || loadingUser}
                className="w-full bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600 text-white font-semibold shadow-md"
              >
                {profileSaving ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Updating Profile...
                  </span>
                ) : (
                  'Update Profile'
                )}
              </Button>
            </form>
          </Card>
        </motion.div>

        {/* Notification Settings */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Card className="bg-white/80 backdrop-blur-xl border-amber-200 shadow-xl p-6 h-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-400 to-cyan-500 flex items-center justify-center text-white shadow-md">
                <Bell className="w-5 h-5" />
              </div>
              <h2 className="text-xl text-slate-800 font-semibold">Notifications</h2>
            </div>

            <div className="space-y-4">
              <SettingRow
                label="Bill Reminders"
                description="Get notified 3 days before utility bills are due"
                checked={billReminders}
                onChange={(val) => handleTogglePreference('Bill Reminders', val, setBillReminders)}
              />
              <SettingRow
                label="Marketplace Updates"
                description="New resource listings available near your location"
                checked={marketplaceUpdates}
                onChange={(val) => handleTogglePreference('Marketplace Updates', val, setMarketplaceUpdates)}
              />
              <SettingRow
                label="ReGenCredits Alerts"
                description="Instant alert when you earn new credits"
                checked={creditAlerts}
                onChange={(val) => handleTogglePreference('ReGenCredits Alerts', val, setCreditAlerts)}
              />
              <SettingRow
                label="Email Notifications"
                description="Receive weekly summary reports via email"
                checked={emailNotifs}
                onChange={(val) => handleTogglePreference('Email Notifications', val, setEmailNotifs)}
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
          <Card className="bg-white/80 backdrop-blur-xl border-amber-200 shadow-xl p-6 h-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-400 to-pink-500 flex items-center justify-center text-white shadow-md">
                <Shield className="w-5 h-5" />
              </div>
              <h2 className="text-xl text-slate-800 font-semibold">Security</h2>
            </div>

            <form onSubmit={handleChangePassword} className="space-y-4">
              <div>
                <Label htmlFor="new-password" className="text-slate-700 font-medium">New Password</Label>
                <Input
                  id="new-password"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="•••••••• (Min 6 chars)"
                  className="mt-1.5 bg-white border-amber-300 text-slate-800 focus:border-purple-500"
                />
              </div>
              <div>
                <Label htmlFor="confirm-new-password" className="text-slate-700 font-medium">Confirm New Password</Label>
                <Input
                  id="confirm-new-password"
                  type="password"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1.5 bg-white border-amber-300 text-slate-800 focus:border-purple-500"
                />
              </div>
              <Button
                type="submit"
                disabled={passwordSaving || !newPassword}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold shadow-md"
              >
                {passwordSaving ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Updating Password...
                  </span>
                ) : (
                  'Change Password'
                )}
              </Button>
            </form>
          </Card>
        </motion.div>

        {/* Data & Privacy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <Card className="bg-white/80 backdrop-blur-xl border-amber-200 shadow-xl p-6 h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center text-white shadow-md">
                  <Database className="w-5 h-5" />
                </div>
                <h2 className="text-xl text-slate-800 font-semibold">Data & Privacy</h2>
              </div>

              <div className="space-y-4">
                <SettingRow
                  label="Grid Data Sharing"
                  description="Share anonymous resource data for grid optimization"
                  checked={dataSharing}
                  onChange={(val) => handleTogglePreference('Grid Data Sharing', val, setDataSharing)}
                />
                <SettingRow
                  label="Platform Analytics"
                  description="Help improve ReGenX through usage telemetry"
                  checked={anonymousAnalytics}
                  onChange={(val) => handleTogglePreference('Platform Analytics', val, setAnonymousAnalytics)}
                />
              </div>
            </div>

            <div className="pt-6 border-t border-amber-200 mt-6">
              <Button
                variant="outline"
                onClick={() => setShowDeleteModal(true)}
                className="w-full border-red-300 text-red-600 hover:bg-red-50 font-semibold"
              >
                Delete Account
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Regional Preferences */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <Card className="bg-white/80 backdrop-blur-xl border-amber-200 shadow-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-orange-400 to-red-500 flex items-center justify-center text-white shadow-md">
                <CreditCard className="w-5 h-5" />
              </div>
              <h2 className="text-xl text-slate-800 font-semibold">Payment Methods</h2>
            </div>
            <p className="text-slate-600 text-sm mb-4">Manage your saved credit cards, UPI IDs, and bank accounts.</p>
            <Button
              variant="outline"
              onClick={() => toast.info('Saved Payment Methods', { description: 'Default payment method set to UPI' })}
              className="w-full border-amber-300 text-slate-700 hover:bg-yellow-50 font-medium"
            >
              Manage Saved Methods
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
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center text-white shadow-md">
                <Globe className="w-5 h-5" />
              </div>
              <h2 className="text-xl text-slate-800 font-semibold">Regional Preferences</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="lang-select" className="text-xs text-slate-700 font-medium">Language</Label>
                <select
                  id="lang-select"
                  value={language}
                  onChange={(e) => {
                    setLanguage(e.target.value);
                    toast.success(`Language set to ${e.target.value}`);
                  }}
                  className="w-full mt-1.5 px-3 py-2 bg-white border border-amber-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option>English</option>
                  <option>Telugu</option>
                  <option>Hindi</option>
                </select>
              </div>
              <div>
                <Label htmlFor="curr-select" className="text-xs text-slate-700 font-medium">Currency</Label>
                <select
                  id="curr-select"
                  value={currency}
                  onChange={(e) => {
                    setCurrency(e.target.value);
                    toast.success(`Currency set to ${e.target.value}`);
                  }}
                  className="w-full mt-1.5 px-3 py-2 bg-white border border-amber-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option>₹ INR</option>
                  <option>$ USD</option>
                  <option>€ EUR</option>
                </select>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Delete Account Modal Confirmation */}
      <AnimatePresence>
        {showDeleteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowDeleteModal(false)} className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10 w-full max-w-md bg-white rounded-2xl p-6 shadow-2xl border border-red-200">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 mx-auto mb-4">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-center text-slate-800 mb-2">Delete Account?</h3>
              <p className="text-slate-600 text-xs text-center mb-6 leading-relaxed">
                This action is permanent and cannot be undone. All your ReGenCredits balance, transaction history, and resource listings will be permanently deleted.
              </p>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setShowDeleteModal(false)} className="flex-1 text-xs">
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    setShowDeleteModal(false);
                    toast.error('Account Deletion Requested', {
                      description: 'Please contact support@regenx.com to confirm identity verification.',
                    });
                  }}
                  className="flex-1 text-xs bg-red-600 hover:bg-red-700 text-white font-semibold"
                >
                  Confirm Delete
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SettingRow({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (val: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-amber-200/60 last:border-0">
      <div className="flex-1 pr-4">
        <p className="text-slate-800 font-medium text-sm">{label}</p>
        <p className="text-xs text-slate-500 mt-0.5">{description}</p>
      </div>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}
