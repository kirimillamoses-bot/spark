'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Flame, MessageCircle, Crown, User, Wallet, Compass, Menu, X } from 'lucide-react'

const navLinks = [
  { href: '/browse', label: 'Browse', icon: Compass },
  { href: '/messages', label: 'Messages', icon: MessageCircle },
  { href: '/premium', label: 'Premium', icon: Crown },
  { href: '/profile', label: 'Profile', icon: User },
]

export default function Navbar() {
  const pathname = usePathname()
  const isLanding = pathname === '/'
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isLanding ? 'bg-transparent' : 'glass border-b border-white/5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-pink-400 flex items-center justify-center shadow-glow-pink group-hover:scale-110 transition-transform">
              <Flame size={16} className="text-white" fill="white" />
            </div>
            <span className="font-display text-xl font-semibold tracking-wide text-white">
              Spark
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ href, label, icon: Icon }) => {
              const active = pathname === href
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    active
                      ? 'bg-primary/15 text-primary'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon size={15} />
                  {label}
                  {label === 'Messages' && (
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  )}
                </Link>
              )
            })}
          </div>

          {/* Wallet + Mobile toggle */}
          <div className="flex items-center gap-3">
            {!isLanding && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gold/10 border border-gold/25 cursor-pointer hover:bg-gold/15 transition-colors"
              >
                <Wallet size={14} className="text-gold" />
                <span className="gold-text text-sm font-bold">$87.40</span>
              </motion.div>
            )}

            {isLanding && (
              <div className="hidden md:flex items-center gap-2">
                <Link href="/login" className="btn-outline py-2 px-5 text-sm">Sign in</Link>
                <Link href="/signup" className="btn-primary py-2 px-5 text-sm">Get Started</Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/5"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 transition-all"
                >
                  <Icon size={18} />
                  <span className="font-medium">{label}</span>
                </Link>
              ))}
              <div className="mt-2 pt-3 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gold/10 border border-gold/25">
                  <Wallet size={14} className="text-gold" />
                  <span className="gold-text text-sm font-bold">$87.40</span>
                </div>
                <Link href="/signup" className="btn-primary py-2 px-5 text-sm" onClick={() => setMobileOpen(false)}>
                  Get Started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
