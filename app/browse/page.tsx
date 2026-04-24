'use client'

import { useState, useRef } from 'react'
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { Heart, X, Star, Zap, Settings, ChevronLeft, Crown, MapPin, Shield } from 'lucide-react'

const PROFILES = [
  {
    id: 1, name: 'Amara Osei', age: 24, location: 'Dar es Salaam, TZ', distance: '1.2 km',
    bio: 'Swahili teacher 🌺 Coffee addict ☕ Beach lover 🌊 Looking for someone to explore Tanzania with',
    interests: ['Travel', 'Coffee', 'Music', 'Art', 'Beach'],
    img: 'https://picsum.photos/seed/amara-profile/400/600',
    verified: true, premium: true, earnings: 2840, match: 94,
  },
  {
    id: 2, name: 'Sofia Romano', age: 23, location: 'Nairobi, KE', distance: '450 km',
    bio: 'Italian in Africa 🇮🇹 Photographer 📷 Foodie 🍕 Living my best life in East Africa',
    interests: ['Photography', 'Food', 'Travel', 'Fashion'],
    img: 'https://picsum.photos/seed/sofia-profile/400/600',
    verified: true, premium: false, earnings: 0, match: 87,
  },
  {
    id: 3, name: 'Priya Kapoor', age: 25, location: 'Nairobi, KE', distance: '450 km',
    bio: 'Software engineer by day, dancer by night 💃 Looking for my partner in crime',
    interests: ['Dancing', 'Tech', 'Cooking', 'Hiking'],
    img: 'https://picsum.photos/seed/priya-profile/400/600',
    verified: true, premium: true, earnings: 940, match: 91,
  },
  {
    id: 4, name: 'Isabella Cruz', age: 22, location: 'Lagos, NG', distance: '3,100 km',
    bio: 'Fashion designer ✨ Dog mom 🐕 Salsa queen 💃 Finding love in unexpected places',
    interests: ['Fashion', 'Dogs', 'Dancing', 'Art'],
    img: 'https://picsum.photos/seed/isabella-profile/400/600',
    verified: false, premium: true, earnings: 1200, match: 82,
  },
  {
    id: 5, name: 'Zara Ahmed', age: 26, location: 'Cairo, EG', distance: '4,800 km',
    bio: 'Archaeologist 🏺 History nerd 📚 Tea lover ☕ Searching for a real connection',
    interests: ['History', 'Books', 'Tea', 'Travel'],
    img: 'https://picsum.photos/seed/zara-profile/400/600',
    verified: true, premium: false, earnings: 0, match: 78,
  },
]

const SWIPE_THRESHOLD = 80

type Profile = typeof PROFILES[0]

function ProfileCard({
  profile,
  isTop,
  stackIndex,
  onSwipe,
}: {
  profile: Profile
  isTop: boolean
  stackIndex: number
  onSwipe: (dir: 'left' | 'right' | 'super', id: number) => void
}) {
  const x = useMotionValue(0)
  const rotate = useTransform(x, [-200, 200], [-18, 18])
  const likeOpacity = useTransform(x, [20, SWIPE_THRESHOLD], [0, 1])
  const passOpacity = useTransform(x, [-SWIPE_THRESHOLD, -20], [1, 0])
  const cardScale = useTransform(x, [-200, 0, 200], [0.97, 1, 0.97])

  const handleDragEnd = (_: unknown, info: { offset: { x: number }; velocity: { x: number } }) => {
    const { offset, velocity } = info
    const power = Math.abs(offset.x) + Math.abs(velocity.x) * 0.3
    if (power > SWIPE_THRESHOLD) {
      onSwipe(offset.x > 0 ? 'right' : 'left', profile.id)
    }
  }

  const scale = isTop ? 1 : 1 - stackIndex * 0.04
  const yOffset = isTop ? 0 : stackIndex * 12

  return (
    <motion.div
      drag={isTop ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      onDragEnd={handleDragEnd}
      style={{
        x: isTop ? x : 0,
        rotate: isTop ? rotate : 0,
        scale: isTop ? cardScale : scale,
        y: yOffset,
        position: 'absolute',
        width: '100%',
        height: '100%',
        cursor: isTop ? 'grab' : 'default',
        zIndex: 10 - stackIndex,
      }}
      whileTap={isTop ? { cursor: 'grabbing' } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {/* LIKE overlay */}
      <motion.div
        style={{ opacity: likeOpacity }}
        className="absolute top-8 left-6 z-20 px-4 py-2 rounded-xl border-4 border-green-400 text-green-400 text-2xl font-black tracking-widest rotate-[-12deg] font-display"
      >
        LIKE
      </motion.div>
      {/* PASS overlay */}
      <motion.div
        style={{ opacity: passOpacity }}
        className="absolute top-8 right-6 z-20 px-4 py-2 rounded-xl border-4 border-red-400 text-red-400 text-2xl font-black tracking-widest rotate-[12deg] font-display"
      >
        PASS
      </motion.div>

      <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-card select-none">
        <img
          src={profile.img}
          alt={profile.name}
          className="w-full h-full object-cover pointer-events-none"
          draggable={false}
        />
        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

        {/* Match % badge */}
        {isTop && (
          <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full glass text-sm font-bold text-green-400 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-green-400" />
            {profile.match}% match
          </div>
        )}

        {/* Earnings badge */}
        {profile.premium && isTop && (
          <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-gold/20 border border-gold/30 text-gold text-xs font-bold flex items-center gap-1">
            💰 ${profile.earnings.toLocaleString()} earned
          </div>
        )}

        {/* Info */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-end gap-3 mb-2">
            <h2 className="font-display text-3xl font-semibold text-white leading-none">{profile.name}</h2>
            <span className="text-2xl text-gray-200 font-light mb-0.5">{profile.age}</span>
            {profile.verified && (
              <div className="mb-1 w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center shrink-0">
                <Shield size={11} className="text-white" />
              </div>
            )}
          </div>

          <div className="flex items-center gap-1.5 text-gray-300 text-sm mb-3">
            <MapPin size={13} className="text-gray-400" />
            <span>{profile.location}</span>
            <span className="text-gray-500">·</span>
            <span className="text-gray-400">{profile.distance} away</span>
          </div>

          <p className="text-gray-200 text-sm leading-relaxed mb-3 line-clamp-2">{profile.bio}</p>

          <div className="flex flex-wrap gap-2">
            {profile.interests.slice(0, 4).map(int => (
              <span key={int} className="px-3 py-1 rounded-full text-xs font-medium text-white bg-white/15 backdrop-blur-sm border border-white/10">
                {int}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function MatchModal({ profile, onClose }: { profile: Profile; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(8,8,15,0.95)' }}
    >
      <motion.div
        initial={{ scale: 0.7, y: 40 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className="text-center max-w-sm w-full"
      >
        {/* Glow */}
        <div className="relative inline-block mb-6">
          <div className="absolute inset-0 bg-primary/30 rounded-full blur-2xl scale-150" />
          <div className="relative text-8xl">💘</div>
        </div>

        <div className="text-primary text-sm font-bold tracking-widest uppercase mb-2">It's a Match!</div>
        <h2 className="font-display text-5xl font-semibold text-white mb-2">You & {profile.name}</h2>
        <p className="text-gray-400 mb-8">Start a conversation and maybe send a rose 🌹</p>

        <div className="flex gap-3">
          <button onClick={onClose} className="btn-outline flex-1 justify-center py-3.5">
            Keep Swiping
          </button>
          <Link href="/messages" className="btn-primary flex-1 justify-center py-3.5">
            Send Message
          </Link>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function BrowsePage() {
  const [profiles, setProfiles] = useState(PROFILES)
  const [swipesLeft, setSwipesLeft] = useState(8)
  const [matchedProfile, setMatchedProfile] = useState<Profile | null>(null)
  const [lastAction, setLastAction] = useState<'like' | 'pass' | 'super' | null>(null)

  const handleSwipe = (dir: 'left' | 'right' | 'super', id: number) => {
    const profile = profiles.find(p => p.id === id)
    setProfiles(prev => prev.filter(p => p.id !== id))
    setSwipesLeft(prev => Math.max(0, prev - 1))
    setLastAction(dir === 'left' ? 'pass' : dir === 'super' ? 'super' : 'like')

    if ((dir === 'right' || dir === 'super') && profile && Math.random() > 0.4) {
      setTimeout(() => setMatchedProfile(profile), 400)
    }
  }

  const handleButton = (dir: 'left' | 'right' | 'super') => {
    if (profiles.length > 0) {
      handleSwipe(dir, profiles[profiles.length - 1].id)
    }
  }

  const visibleProfiles = profiles.slice(-3).reverse()

  return (
    <div className="min-h-screen pt-16 flex flex-col">
      <div className="flex-1 max-w-5xl mx-auto w-full px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-3xl font-semibold">Browse</h1>
            <p className="text-gray-400 text-sm">{profiles.length} people near you</p>
          </div>
          <div className="flex items-center gap-3">
            {/* Swipes counter */}
            <div className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/8 text-sm">
              <Zap size={14} className="text-gold" />
              <span className="text-gray-300">{swipesLeft} swipes left</span>
            </div>
            <button className="w-10 h-10 rounded-xl glass border border-white/8 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
              <Settings size={18} />
            </button>
          </div>
        </div>

        {/* Free tier warning */}
        {swipesLeft <= 3 && swipesLeft > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 p-4 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <Zap size={18} className="text-gold" />
              <div>
                <div className="text-sm font-semibold text-white">Only {swipesLeft} swipes remaining</div>
                <div className="text-xs text-gray-400">Upgrade to Plus for unlimited swipes</div>
              </div>
            </div>
            <Link href="/premium" className="btn-primary py-2 px-4 text-sm">
              Upgrade
            </Link>
          </motion.div>
        )}

        {/* Card stack */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* Cards */}
          <div className="flex-1">
            <div className="relative mx-auto" style={{ height: '520px', maxWidth: '360px' }}>
              <AnimatePresence>
                {profiles.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 flex flex-col items-center justify-center text-center card rounded-3xl"
                  >
                    <div className="text-6xl mb-4">🎉</div>
                    <h3 className="font-display text-2xl font-semibold mb-2">You've seen everyone!</h3>
                    <p className="text-gray-400 text-sm mb-6">Check back later or expand your filters</p>
                    <Link href="/premium" className="btn-primary">
                      <Crown size={16} /> Upgrade for more
                    </Link>
                  </motion.div>
                ) : (
                  visibleProfiles.map((profile, idx) => (
                    <ProfileCard
                      key={profile.id}
                      profile={profile}
                      isTop={idx === visibleProfiles.length - 1}
                      stackIndex={visibleProfiles.length - 1 - idx}
                      onSwipe={handleSwipe}
                    />
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Action buttons */}
            {profiles.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center justify-center gap-4 mt-6"
              >
                <button
                  onClick={() => handleButton('left')}
                  className="w-14 h-14 rounded-full bg-card-bg border border-card-border flex items-center justify-center text-red-400 hover:bg-red-400/10 hover:border-red-400/40 transition-all hover:scale-110 shadow-card"
                >
                  <X size={24} />
                </button>
                <button
                  onClick={() => handleButton('super')}
                  className="w-12 h-12 rounded-full bg-card-bg border border-card-border flex items-center justify-center text-blue-400 hover:bg-blue-400/10 hover:border-blue-400/40 transition-all hover:scale-110"
                >
                  <Star size={20} />
                </button>
                <button
                  onClick={() => handleButton('right')}
                  className="w-14 h-14 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary hover:bg-primary/20 hover:border-primary/60 transition-all hover:scale-110 shadow-glow-pink"
                >
                  <Heart size={24} fill="currentColor" />
                </button>
              </motion.div>
            )}
          </div>

          {/* Right sidebar: Current profile detail */}
          {profiles.length > 0 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="hidden lg:block w-72 card p-6 space-y-5"
            >
              {(() => {
                const p = profiles[profiles.length - 1]
                return (
                  <>
                    <div className="flex items-center gap-3">
                      <img src={p.img} alt={p.name} className="w-14 h-14 rounded-2xl object-cover" />
                      <div>
                        <div className="font-semibold text-white">{p.name}, {p.age}</div>
                        <div className="text-gray-400 text-xs flex items-center gap-1">
                          <MapPin size={11} /> {p.location}
                        </div>
                      </div>
                    </div>

                    <div className="h-px bg-card-border" />

                    <div>
                      <div className="text-xs text-gray-500 uppercase tracking-widest mb-3">About</div>
                      <p className="text-gray-300 text-sm leading-relaxed">{p.bio}</p>
                    </div>

                    <div>
                      <div className="text-xs text-gray-500 uppercase tracking-widest mb-3">Interests</div>
                      <div className="flex flex-wrap gap-2">
                        {p.interests.map(i => (
                          <span key={i} className="px-3 py-1 rounded-full bg-white/5 border border-white/8 text-gray-300 text-xs">{i}</span>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-green-400/5 border border-green-400/15">
                      <div className="text-xs text-green-400 font-semibold mb-1">Compatibility Score</div>
                      <div className="text-3xl font-display font-semibold text-white">{p.match}%</div>
                      <div className="mt-2 h-1.5 rounded-full bg-white/5 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${p.match}%` }}
                          transition={{ delay: 0.5, duration: 0.8 }}
                          className="h-full rounded-full bg-gradient-to-r from-green-400 to-emerald-300"
                        />
                      </div>
                    </div>

                    {p.premium && (
                      <div className="p-4 rounded-xl bg-gold/5 border border-gold/15">
                        <div className="text-xs text-gold font-semibold mb-1">Spark Earner</div>
                        <div className="text-2xl font-display font-semibold gold-text">${p.earnings.toLocaleString()}</div>
                        <div className="text-gray-500 text-xs">total earned on Spark</div>
                      </div>
                    )}
                  </>
                )
              })()}
            </motion.div>
          )}
        </div>
      </div>

      {/* Match modal */}
      <AnimatePresence>
        {matchedProfile && (
          <MatchModal profile={matchedProfile} onClose={() => setMatchedProfile(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}
