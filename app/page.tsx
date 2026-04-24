'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import {
  Flame, Heart, DollarSign, Shield, Zap, Star, Gift, Crown,
  ChevronRight, Check, ArrowRight, Users, TrendingUp, Lock
} from 'lucide-react'

const TICKER_ITEMS = [
  { name: 'Amara', action: 'received', amount: '$20 Crown gift', ago: '2s ago' },
  { name: 'Jabari', action: 'earned', amount: '$47 this hour', ago: '14s ago' },
  { name: 'Sofia', action: 'received', amount: '$5 Diamond', ago: '28s ago' },
  { name: 'Chen', action: 'earned', amount: '$120 today', ago: '41s ago' },
  { name: 'Priya', action: 'received', amount: '$20 Crown gift', ago: '1m ago' },
  { name: 'Marcus', action: 'earned', amount: '$330 this week', ago: '2m ago' },
  { name: 'Isla', action: 'received', amount: '$1 Rose gift', ago: '2m ago' },
  { name: 'Ahmed', action: 'earned', amount: '$88 today', ago: '3m ago' },
]

const HERO_CARDS = [
  { name: 'Amara', age: 24, loc: 'Dar es Salaam', earning: '$2.8K', img: 'https://picsum.photos/seed/amara99/300/400', color: 'from-pink-500/20' },
  { name: 'Sofia', age: 23, loc: 'Milan', earning: '$1.2K', img: 'https://picsum.photos/seed/sofia88/300/400', color: 'from-purple-500/20' },
  { name: 'Priya', age: 25, loc: 'Nairobi', earning: '$940', img: 'https://picsum.photos/seed/priya77/300/400', color: 'from-gold/20' },
]

const FEATURES = [
  {
    icon: Heart,
    title: 'Smart Matching',
    desc: 'AI-powered compatibility scores based on personality, interests, and location.',
    color: 'text-primary',
    bg: 'bg-primary/10',
  },
  {
    icon: Gift,
    title: 'Virtual Gifts',
    desc: 'Send and receive gifts in chat. Creators keep 70% of every gift received.',
    color: 'text-gold',
    bg: 'bg-gold/10',
  },
  {
    icon: Shield,
    title: 'Verified Profiles',
    desc: 'Photo + ID verification. Every profile is a real person, no bots.',
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
  },
  {
    icon: TrendingUp,
    title: 'Earnings Dashboard',
    desc: 'Track your income, withdraw via M-Pesa, bank, or crypto anytime.',
    color: 'text-green-400',
    bg: 'bg-green-400/10',
  },
  {
    icon: Zap,
    title: 'Instant Matches',
    desc: 'No waiting. When two people like each other, a chat opens instantly.',
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/10',
  },
  {
    icon: Lock,
    title: 'Private & Secure',
    desc: 'End-to-end encrypted chats. Your data never sold. Ever.',
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
  },
]

const HOW_IT_WORKS = [
  { step: '01', title: 'Create Your Profile', desc: 'Sign up free, add photos, write your bio, and set your interests. Takes 2 minutes.' },
  { step: '02', title: 'Match & Connect', desc: 'Browse profiles, swipe right on people you like. When they like back — it\'s a match!' },
  { step: '03', title: 'Chat & Earn', desc: 'Conversations open instantly. Receive virtual gifts from admirers and withdraw your earnings.' },
]

const PLANS = [
  {
    name: 'Free',
    price: '$0',
    period: '',
    desc: 'Start connecting today',
    features: ['10 swipes per day', 'Basic profile', 'Text chat with matches', 'Receive gifts (70% kept)', 'Standard matching'],
    locked: ['See who liked you', 'Unlimited swipes', 'Profile Boost', 'Read receipts', 'Priority support'],
    cta: 'Start Free',
    href: '/signup',
    highlight: false,
  },
  {
    name: 'Plus',
    price: '$9.99',
    period: '/mo',
    desc: 'Supercharge your dating',
    features: ['Unlimited swipes', 'See who liked you', 'Read receipts', 'Profile Boost (1×/week)', 'Send unlimited gifts'],
    locked: ['Gold badge', 'Incognito mode', 'Priority matching', 'VIP support'],
    cta: 'Get Plus',
    href: '/premium',
    highlight: false,
  },
  {
    name: 'Gold',
    price: '$19.99',
    period: '/mo',
    desc: 'The full experience',
    features: ['Everything in Plus', 'Gold verified badge', 'Incognito mode', 'Priority matching algorithm', 'Daily Profile Boost', 'VIP 24/7 support', 'Earnings analytics'],
    locked: [],
    cta: 'Get Gold',
    href: '/premium',
    highlight: true,
  },
]

const TESTIMONIALS = [
  { name: 'Amara O.', location: 'Dar es Salaam', text: 'I\'ve earned over $2,800 in 3 months just from gifts people send me. It\'s crazy — I\'m getting paid to be myself!', earned: '$2,840', avatar: 'https://picsum.photos/seed/amara99/80/80' },
  { name: 'Jabari M.', location: 'Nairobi', text: 'Met my girlfriend on Spark AND made money. The gift system is addictive — my matches love sending roses.', earned: '$1,120', avatar: 'https://picsum.photos/seed/jabari55/80/80' },
  { name: 'Priya K.', location: 'Nairobi', text: 'Way better than Tinder. The quality of people is higher and the earnings are a nice bonus I didn\'t expect.', earned: '$940', avatar: 'https://picsum.photos/seed/priya77/80/80' },
]

export default function LandingPage() {
  const [tickerPos, setTickerPos] = useState(0)

  return (
    <div className="min-h-screen">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-purple-600/8 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/2 w-64 h-64 bg-gold/6 rounded-full blur-3xl" />
          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
              backgroundSize: '50px 50px',
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center py-20">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 text-sm text-primary font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              50,000+ active users in East Africa
            </div>

            <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl font-semibold leading-[0.9] mb-6">
              Find Love.
              <br />
              <span className="italic text-primary">Earn</span> While
              <br />
              You Connect.
            </h1>

            <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-md">
              The first dating platform where your charm pays. Match with real people,
              build genuine connections, and earn from virtual gifts — all in one place.
            </p>

            <div className="flex flex-wrap gap-3 mb-12">
              <Link href="/signup" className="btn-primary text-base px-7 py-3.5">
                Start Free <ArrowRight size={16} />
              </Link>
              <Link href="/browse" className="btn-outline text-base px-7 py-3.5">
                Browse Profiles
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8">
              {[
                { label: 'Active Users', value: '50K+', icon: Users },
                { label: 'Total Earned', value: '$2M+', icon: DollarSign },
                { label: 'Daily Matches', value: '8K+', icon: Heart },
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                    <Icon size={18} className="text-primary" />
                  </div>
                  <div>
                    <div className="font-display text-2xl font-semibold">{value}</div>
                    <div className="text-gray-500 text-xs">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Floating cards */}
          <div className="relative hidden lg:block h-[600px]">
            {HERO_CARDS.map((card, i) => (
              <motion.div
                key={card.name}
                initial={{ opacity: 0, y: 60, rotate: i === 0 ? -6 : i === 1 ? 0 : 8 }}
                animate={{ opacity: 1, y: 0, rotate: i === 0 ? -6 : i === 1 ? 0 : 8 }}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: 'absolute',
                  left: i === 0 ? '5%' : i === 1 ? '25%' : '50%',
                  top: i === 0 ? '8%' : i === 1 ? '2%' : '12%',
                  zIndex: 3 - i,
                }}
                className={`animate-${i === 0 ? 'float' : i === 1 ? 'float-slow' : 'float'}`}
              >
                <div className="w-48 h-64 rounded-2xl overflow-hidden shadow-card relative">
                  <img src={card.img} alt={card.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <div className="font-display text-white text-lg font-semibold">{card.name}, {card.age}</div>
                    <div className="text-gray-300 text-xs mb-2">{card.loc}</div>
                    <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-gold/20 border border-gold/30 text-gold text-xs font-semibold">
                      💰 {card.earning} earned
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Floating badges */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 }}
              className="absolute bottom-24 left-0 glass px-4 py-3 rounded-2xl border border-green-400/20 flex items-center gap-3"
              style={{ animation: 'float 5s ease-in-out 0.5s infinite' }}
            >
              <div className="w-8 h-8 rounded-full bg-green-400/20 flex items-center justify-center text-green-400">💎</div>
              <div>
                <div className="text-white text-sm font-semibold">+$5 received</div>
                <div className="text-gray-400 text-xs">Diamond gift from match</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.1 }}
              className="absolute top-1/2 right-0 glass px-4 py-3 rounded-2xl border border-primary/20 flex items-center gap-3"
              style={{ animation: 'float 7s ease-in-out 2s infinite' }}
            >
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xl">❤️</div>
              <div>
                <div className="text-white text-sm font-semibold">New Match!</div>
                <div className="text-gray-400 text-xs">Jabari liked you back</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* LIVE TICKER */}
      <div className="border-y border-white/5 bg-white/2 py-3 overflow-hidden relative">
        <div className="flex gap-8 animate-ticker whitespace-nowrap" style={{ width: 'max-content' }}>
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <div key={i} className="inline-flex items-center gap-2 text-sm">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse shrink-0" />
              <span className="text-gray-400">{item.name}</span>
              <span className="text-gray-500">{item.action}</span>
              <span className="text-gold font-semibold">{item.amount}</span>
              <span className="text-gray-600 text-xs">{item.ago}</span>
              <span className="text-gray-700 mx-2">·</span>
            </div>
          ))}
        </div>
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-dark to-transparent pointer-events-none z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-dark to-transparent pointer-events-none z-10" />
      </div>

      {/* FEATURES */}
      <section className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-primary font-medium mb-3 text-sm tracking-widest uppercase"
          >
            Why Spark
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-5xl sm:text-6xl font-semibold"
          >
            Dating with a
            <span className="text-primary italic"> purpose</span>
          </motion.h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="card p-6 hover:border-white/15 transition-all duration-300 group cursor-default"
            >
              <div className={`w-12 h-12 rounded-xl ${f.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <f.icon size={22} className={f.color} />
              </div>
              <h3 className="font-semibold text-white text-lg mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent pointer-events-none" />
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-5xl sm:text-6xl font-semibold"
            >
              Three steps to
              <span className="text-gold italic"> earning</span>
            </motion.h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative"
              >
                {i < HOW_IT_WORKS.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-white/10 to-transparent z-10" />
                )}
                <div className="card p-7">
                  <div className="font-display text-6xl font-bold text-white/5 mb-4 leading-none">{step.step}</div>
                  <h3 className="font-semibold text-white text-xl mb-3">{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-5xl sm:text-6xl font-semibold"
          >
            Real people,
            <span className="text-primary italic"> real earnings</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card p-6 flex flex-col"
            >
              <div className="flex items-center gap-3 mb-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/30" />
                <div>
                  <div className="font-semibold text-white">{t.name}</div>
                  <div className="text-gray-500 text-xs">{t.location}</div>
                </div>
                <div className="ml-auto text-xs px-2 py-1 rounded-full bg-gold/10 border border-gold/20 gold-text font-bold">{t.earned}</div>
              </div>
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, j) => <Star key={j} size={13} className="text-gold fill-gold" />)}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed italic">"{t.text}"</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-24 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-5xl sm:text-6xl font-semibold mb-4"
          >
            Simple pricing
          </motion.h2>
          <p className="text-gray-400">Start free. Upgrade when you're ready.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative card p-7 flex flex-col ${plan.highlight ? 'border-primary/40 bg-gradient-to-b from-primary/5 to-card-bg' : ''}`}
            >
              {plan.highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-white text-xs font-bold tracking-wide">
                  MOST POPULAR
                </div>
              )}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-1">
                  {plan.name === 'Gold' && <Crown size={16} className="text-gold" />}
                  <h3 className="font-display text-2xl font-semibold">{plan.name}</h3>
                </div>
                <p className="text-gray-400 text-sm mb-4">{plan.desc}</p>
                <div className="flex items-end gap-1">
                  <span className="font-display text-5xl font-semibold text-white">{plan.price}</span>
                  <span className="text-gray-400 mb-2">{plan.period}</span>
                </div>
              </div>

              <div className="space-y-2.5 mb-6 flex-1">
                {plan.features.map(f => (
                  <div key={f} className="flex items-start gap-2.5 text-sm text-gray-200">
                    <Check size={15} className="text-green-400 mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
                {plan.locked.map(f => (
                  <div key={f} className="flex items-start gap-2.5 text-sm text-gray-600">
                    <Lock size={15} className="mt-0.5 shrink-0" />
                    <span className="line-through">{f}</span>
                  </div>
                ))}
              </div>

              <Link
                href={plan.href}
                className={plan.highlight ? 'btn-primary justify-center' : 'btn-outline justify-center'}
              >
                {plan.cta} <ChevronRight size={16} />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-24 px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto card p-12 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-purple-600/10 pointer-events-none" />
          <div className="relative z-10">
            <div className="text-4xl mb-4">🔥</div>
            <h2 className="font-display text-5xl sm:text-6xl font-semibold mb-4">
              Ready to ignite
              <span className="text-primary italic"> your love life?</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
              Join 50,000+ people who are finding genuine connections and earning real money on Spark.
            </p>
            <Link href="/signup" className="btn-primary text-lg px-10 py-4">
              Create Free Account <ArrowRight size={18} />
            </Link>
            <p className="text-gray-600 text-xs mt-4">No credit card required · Free forever</p>
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-pink-400 flex items-center justify-center">
              <Flame size={14} className="text-white" fill="white" />
            </div>
            <span className="font-display text-lg font-semibold">Spark</span>
          </div>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Safety</a>
            <a href="#" className="hover:text-white transition-colors">Help</a>
          </div>
          <p className="text-gray-600 text-sm">© 2026 Spark. Made with ❤️ in Dar es Salaam.</p>
        </div>
      </footer>
    </div>
  )
}
