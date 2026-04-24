'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Camera, Edit3, Plus, X, Wallet, TrendingUp, Download,
  Shield, Bell, LogOut, ChevronRight, Star, Gift, Heart
} from 'lucide-react'

const INTERESTS_LIST = [
  'Travel', 'Coffee', 'Music', 'Art', 'Cooking', 'Fitness', 'Books',
  'Photography', 'Dancing', 'Hiking', 'Gaming', 'Movies', 'Beach', 'Yoga',
]

const EARNINGS_WEEKS = [
  { label: 'Mon', amount: 12 },
  { label: 'Tue', amount: 28 },
  { label: 'Wed', amount: 8 },
  { label: 'Thu', amount: 45 },
  { label: 'Fri', amount: 62 },
  { label: 'Sat', amount: 87 },
  { label: 'Sun', amount: 34 },
]

const RECENT_GIFTS = [
  { from: 'Jabari M.', gift: '👑 Crown', amount: 20, time: '2h ago', img: 'https://picsum.photos/seed/jabari55/40/40' },
  { from: 'Ahmed K.', gift: '💎 Diamond', amount: 5, time: '5h ago', img: 'https://picsum.photos/seed/ahmed44/40/40' },
  { from: 'Marcus L.', gift: '🌹 Rose', amount: 1, time: 'Yesterday', img: 'https://picsum.photos/seed/marcus33/40/40' },
  { from: 'Chen W.', gift: '🍾 Champagne', amount: 10, time: '2 days ago', img: 'https://picsum.photos/seed/chen22/40/40' },
]

export default function ProfilePage() {
  const [bio, setBio] = useState("Swahili teacher 🌺 Coffee addict ☕ Beach lover 🌊 Looking for someone to explore Tanzania with. I believe in real connections over swiping games.")
  const [editingBio, setEditingBio] = useState(false)
  const [tempBio, setTempBio] = useState(bio)
  const [interests, setInterests] = useState(['Travel', 'Coffee', 'Music', 'Beach', 'Art'])
  const [activeTab, setActiveTab] = useState<'profile' | 'earnings' | 'settings'>('profile')
  const [withdrawing, setWithdrawing] = useState(false)

  const toggleInterest = (interest: string) => {
    setInterests(prev =>
      prev.includes(interest)
        ? prev.filter(i => i !== interest)
        : prev.length < 8 ? [...prev, interest] : prev
    )
  }

  const handleWithdraw = () => {
    setWithdrawing(true)
    setTimeout(() => setWithdrawing(false), 2000)
  }

  const maxEarning = Math.max(...EARNINGS_WEEKS.map(w => w.amount))

  return (
    <div className="min-h-screen pt-16 pb-12">
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Profile header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end gap-6 mb-8">
          {/* Avatar */}
          <div className="relative">
            <div className="w-28 h-28 rounded-3xl overflow-hidden ring-2 ring-primary/30">
              <img src="https://picsum.photos/seed/amara99/200/200" alt="Profile" className="w-full h-full object-cover" />
            </div>
            <button className="absolute -bottom-2 -right-2 w-9 h-9 rounded-xl bg-primary shadow-glow-pink flex items-center justify-center text-white hover:bg-primary-dark transition-colors">
              <Camera size={15} />
            </button>
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h1 className="font-display text-3xl font-semibold">Amara Osei</h1>
              <div className="px-2.5 py-1 rounded-full bg-gold/15 border border-gold/25 text-gold text-xs font-bold flex items-center gap-1">
                <Star size={11} fill="currentColor" /> Gold
              </div>
              <div className="px-2.5 py-1 rounded-full bg-blue-400/15 border border-blue-400/25 text-blue-400 text-xs font-bold flex items-center gap-1">
                <Shield size={11} /> Verified
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-3">Dar es Salaam, Tanzania · 24 years old</p>
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-1.5 text-gray-400">
                <Heart size={14} className="text-primary" />
                <span>142 likes received</span>
              </div>
              <div className="flex items-center gap-1.5 text-gray-400">
                <Gift size={14} className="text-gold" />
                <span>38 gifts received</span>
              </div>
            </div>
          </div>

          {/* Quick earnings */}
          <div className="card px-5 py-4 text-right">
            <div className="text-gray-400 text-xs mb-1">Total Earned</div>
            <div className="gold-text font-display text-3xl font-semibold">$2,840</div>
            <div className="text-gray-500 text-xs">Available: $87.40</div>
          </div>
        </div>

        {/* Tab nav */}
        <div className="flex gap-1 mb-8 p-1 rounded-xl bg-white/3 border border-white/5 w-fit">
          {(['profile', 'earnings', 'settings'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                activeTab === tab ? 'bg-primary text-white shadow-glow-pink' : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="grid lg:grid-cols-2 gap-6"
            >
              {/* Bio */}
              <div className="card p-6 lg:col-span-2">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-white">About Me</h2>
                  {!editingBio ? (
                    <button
                      onClick={() => { setEditingBio(true); setTempBio(bio) }}
                      className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      <Edit3 size={14} /> Edit
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={() => setEditingBio(false)}
                        className="text-sm text-gray-400 hover:text-white px-3 py-1 rounded-lg hover:bg-white/5"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => { setBio(tempBio); setEditingBio(false) }}
                        className="text-sm bg-primary text-white px-3 py-1 rounded-lg hover:bg-primary-dark"
                      >
                        Save
                      </button>
                    </div>
                  )}
                </div>
                {editingBio ? (
                  <textarea
                    value={tempBio}
                    onChange={e => setTempBio(e.target.value)}
                    className="input-field resize-none"
                    rows={4}
                    maxLength={300}
                    autoFocus
                  />
                ) : (
                  <p className="text-gray-300 leading-relaxed">{bio}</p>
                )}
                {editingBio && (
                  <div className="text-right text-gray-600 text-xs mt-1">{tempBio.length}/300</div>
                )}
              </div>

              {/* Photos */}
              <div className="card p-6">
                <h2 className="font-semibold text-white mb-4">Photos</h2>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    'https://picsum.photos/seed/amara99/200/200',
                    'https://picsum.photos/seed/amara-b/200/200',
                    'https://picsum.photos/seed/amara-c/200/200',
                    'https://picsum.photos/seed/amara-d/200/200',
                    'https://picsum.photos/seed/amara-e/200/200',
                  ].map((src, i) => (
                    <div key={i} className="relative aspect-square rounded-xl overflow-hidden group">
                      <img src={src} alt="" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <button className="w-7 h-7 rounded-full bg-red-500 flex items-center justify-center">
                          <X size={13} className="text-white" />
                        </button>
                      </div>
                    </div>
                  ))}
                  <button className="aspect-square rounded-xl border-2 border-dashed border-white/15 flex flex-col items-center justify-center text-gray-500 hover:border-primary/40 hover:text-primary transition-colors">
                    <Plus size={20} />
                    <span className="text-xs mt-1">Add</span>
                  </button>
                </div>
              </div>

              {/* Interests */}
              <div className="card p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-white">Interests</h2>
                  <span className="text-gray-500 text-xs">{interests.length}/8 selected</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {INTERESTS_LIST.map(interest => {
                    const active = interests.includes(interest)
                    return (
                      <button
                        key={interest}
                        onClick={() => toggleInterest(interest)}
                        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                          active
                            ? 'bg-primary/15 border border-primary/40 text-primary'
                            : 'bg-white/4 border border-white/8 text-gray-400 hover:border-white/20 hover:text-white'
                        }`}
                      >
                        {interest}
                      </button>
                    )
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'earnings' && (
            <motion.div
              key="earnings"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* Stats row */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Total Earned', value: '$2,840', sub: 'All time', color: 'gold-text' },
                  { label: 'This Week', value: '$276', sub: '+34% vs last week', color: 'text-green-400' },
                  { label: 'Available', value: '$87.40', sub: 'Ready to withdraw', color: 'text-white' },
                  { label: 'Gifts Received', value: '38', sub: 'From 24 matches', color: 'text-primary' },
                ].map(stat => (
                  <div key={stat.label} className="card p-5">
                    <div className="text-gray-400 text-xs mb-2">{stat.label}</div>
                    <div className={`font-display text-2xl font-semibold mb-0.5 ${stat.color}`}>{stat.value}</div>
                    <div className="text-gray-500 text-xs">{stat.sub}</div>
                  </div>
                ))}
              </div>

              {/* Earnings chart */}
              <div className="card p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-semibold text-white">This Week</h2>
                  <span className="text-gray-400 text-sm">Apr 17–23, 2026</span>
                </div>
                <div className="flex items-end gap-3 h-32">
                  {EARNINGS_WEEKS.map((day, i) => (
                    <div key={day.label} className="flex-1 flex flex-col items-center gap-2">
                      <span className="text-gray-500 text-xs">${day.amount}</span>
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${(day.amount / maxEarning) * 100}%` }}
                        transition={{ delay: i * 0.06, duration: 0.5, ease: 'easeOut' }}
                        className="w-full rounded-t-lg bg-gradient-to-t from-primary/60 to-primary min-h-[4px]"
                        style={{ maxHeight: '100px' }}
                      />
                      <span className="text-gray-500 text-xs">{day.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Withdraw + Recent gifts */}
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Withdraw */}
                <div className="card p-6">
                  <h2 className="font-semibold text-white mb-4 flex items-center gap-2">
                    <Wallet size={18} className="text-gold" /> Withdraw Earnings
                  </h2>
                  <div className="p-4 rounded-xl bg-gold/8 border border-gold/20 mb-4">
                    <div className="text-gray-400 text-xs mb-1">Available balance</div>
                    <div className="gold-text font-display text-3xl font-semibold">$87.40</div>
                  </div>
                  <div className="space-y-2 mb-4">
                    {['M-Pesa', 'Bank Transfer', 'Crypto'].map(method => (
                      <button key={method} className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-white/4 border border-white/8 hover:border-primary/30 hover:bg-primary/5 transition-all group">
                        <span className="text-gray-300 text-sm group-hover:text-white">{method}</span>
                        <ChevronRight size={15} className="text-gray-500 group-hover:text-primary" />
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={handleWithdraw}
                    disabled={withdrawing}
                    className="btn-primary w-full justify-center py-3 disabled:opacity-60"
                  >
                    {withdrawing ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Processing...
                      </div>
                    ) : (
                      <><Download size={16} /> Withdraw $87.40</>
                    )}
                  </button>
                </div>

                {/* Recent gifts */}
                <div className="card p-6">
                  <h2 className="font-semibold text-white mb-4 flex items-center gap-2">
                    <Gift size={18} className="text-primary" /> Recent Gifts
                  </h2>
                  <div className="space-y-3">
                    {RECENT_GIFTS.map((g, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/3 border border-white/5">
                        <img src={g.img} alt="" className="w-9 h-9 rounded-full object-cover shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="text-white text-sm font-medium">{g.from}</div>
                          <div className="text-gray-400 text-xs">{g.gift}</div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="text-green-400 text-sm font-semibold">+${(g.amount * 0.7).toFixed(2)}</div>
                          <div className="text-gray-600 text-xs">{g.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="max-w-xl space-y-4"
            >
              {[
                { icon: Shield, label: 'Privacy Settings', sub: 'Who can see your profile' },
                { icon: Bell, label: 'Notifications', sub: 'Manage your alerts' },
                { icon: Wallet, label: 'Payment Methods', sub: 'Add M-Pesa, bank, or crypto' },
                { icon: Star, label: 'Upgrade Plan', sub: 'Currently on Gold' },
              ].map(({ icon: Icon, label, sub }) => (
                <button key={label} className="card w-full flex items-center gap-4 p-5 hover:border-white/15 transition-colors group">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-gray-400 group-hover:text-white transition-colors" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-medium text-white">{label}</div>
                    <div className="text-gray-500 text-sm">{sub}</div>
                  </div>
                  <ChevronRight size={16} className="text-gray-600 group-hover:text-gray-300 transition-colors" />
                </button>
              ))}

              <button className="card w-full flex items-center gap-4 p-5 hover:border-red-400/20 hover:bg-red-400/5 transition-colors group">
                <div className="w-10 h-10 rounded-xl bg-red-400/10 flex items-center justify-center shrink-0">
                  <LogOut size={18} className="text-red-400" />
                </div>
                <div className="flex-1 text-left">
                  <div className="font-medium text-red-400">Sign Out</div>
                  <div className="text-gray-500 text-sm">See you soon!</div>
                </div>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
