'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Crown, Zap, Star, Lock, ChevronRight, Gift, Heart, Eye, TrendingUp, Shield, Sparkles } from 'lucide-react'
import Link from 'next/link'

const PLANS = [
  {
    id: 'free',
    name: 'Free',
    price: { monthly: 0, yearly: 0 },
    desc: 'Start your journey',
    icon: Heart,
    color: 'text-gray-400',
    borderColor: 'border-card-border',
    features: [
      { text: '10 swipes per day', included: true },
      { text: 'Basic profile', included: true },
      { text: 'Text chat with matches', included: true },
      { text: 'Receive gifts (keep 70%)', included: true },
      { text: 'Standard matching algorithm', included: true },
      { text: 'See who liked you', included: false },
      { text: 'Unlimited swipes', included: false },
      { text: 'Profile Boost', included: false },
      { text: 'Read receipts', included: false },
      { text: 'Incognito mode', included: false },
    ],
    cta: 'Current Plan',
    ctaHref: '/browse',
    highlight: false,
    popular: false,
  },
  {
    id: 'plus',
    name: 'Plus',
    price: { monthly: 9.99, yearly: 6.99 },
    desc: 'Supercharge your dating',
    icon: Zap,
    color: 'text-primary',
    borderColor: 'border-primary/30',
    features: [
      { text: '10 swipes per day', included: true },
      { text: 'Complete profile customization', included: true },
      { text: 'Text chat with matches', included: true },
      { text: 'Receive gifts (keep 70%)', included: true },
      { text: 'AI-powered matching', included: true },
      { text: 'See who liked you', included: true },
      { text: 'Unlimited swipes', included: true },
      { text: 'Profile Boost (1× per week)', included: true },
      { text: 'Read receipts', included: true },
      { text: 'Incognito mode', included: false },
    ],
    cta: 'Get Plus',
    ctaHref: '#',
    highlight: false,
    popular: false,
  },
  {
    id: 'gold',
    name: 'Gold',
    price: { monthly: 19.99, yearly: 13.99 },
    desc: 'The ultimate experience',
    icon: Crown,
    color: 'text-gold',
    borderColor: 'border-gold/40',
    features: [
      { text: 'Everything in Plus', included: true },
      { text: 'Gold verified badge', included: true },
      { text: 'Priority matching algorithm', included: true },
      { text: 'Incognito mode', included: true },
      { text: 'Daily Profile Boost', included: true },
      { text: 'Advanced earnings analytics', included: true },
      { text: 'VIP 24/7 priority support', included: true },
      { text: 'Early access to new features', included: true },
      { text: 'Send unlimited gifts free', included: false },
      { text: 'Custom profile themes', included: true },
    ],
    cta: 'Get Gold',
    ctaHref: '#',
    highlight: true,
    popular: true,
  },
]

const PERKS = [
  { icon: Eye, title: 'See Who Liked You', desc: 'Know exactly who\'s interested before you swipe.' },
  { icon: Zap, title: 'Unlimited Swipes', desc: 'Never run out. Swipe as much as you want, all day.' },
  { icon: TrendingUp, title: 'Profile Boost', desc: 'Get seen by 10× more people for 30 minutes.' },
  { icon: Gift, title: 'Earn More Gifts', desc: 'Premium profiles receive 4× more gifts on average.' },
  { icon: Shield, title: 'Verified Badge', desc: 'Stand out with a Gold badge that builds trust.' },
  { icon: Sparkles, title: 'Priority Matching', desc: 'Our AI shows you to your most compatible matches first.' },
]

const FAQS = [
  { q: 'Can I cancel anytime?', a: 'Yes. Cancel anytime from your profile settings. No questions asked. Your access remains until the billing period ends.' },
  { q: 'How does the 70% gift earnings work?', a: 'When anyone sends you a virtual gift, you keep 70% of the gift value. This applies to all plans including Free. Gold users earn 3× more gifts on average.' },
  { q: 'What payment methods do you accept?', a: 'M-Pesa, Visa/Mastercard, PayPal, and cryptocurrency. We support local payment methods across East Africa.' },
  { q: 'Is there a family or referral plan?', a: 'Yes! Refer a friend and both of you get 1 month of Plus free. Share your referral link from the profile page.' },
]

export default function PremiumPage() {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly')
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div className="min-h-screen pt-16 pb-20">
      {/* Hero */}
      <div className="relative text-center py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-gold/6 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-primary/6 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/25 text-gold text-sm font-semibold mb-6"
          >
            <Crown size={15} /> Upgrade Your Experience
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-6xl sm:text-7xl font-semibold mb-4"
          >
            Unlock the full
            <br />
            <span className="gold-text italic">Spark</span> experience
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg max-w-xl mx-auto mb-8"
          >
            More matches, more earnings, more connections. Upgrade to reach your full potential.
          </motion.p>

          {/* Billing toggle */}
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white/5 border border-white/8">
            {(['monthly', 'yearly'] as const).map(b => (
              <button
                key={b}
                onClick={() => setBilling(b)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all capitalize ${
                  billing === b ? 'bg-primary text-white shadow-glow-pink' : 'text-gray-400 hover:text-white'
                }`}
              >
                {b}
                {b === 'yearly' && <span className="ml-1.5 text-xs font-bold text-green-400">Save 30%</span>}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing cards */}
      <div className="max-w-5xl mx-auto px-4 mb-20">
        <div className="grid md:grid-cols-3 gap-5">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`relative card flex flex-col ${plan.popular ? `border-gold/40 bg-gradient-to-b from-gold/5 to-card-bg` : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-full bg-gradient-to-r from-gold to-yellow-400 text-dark text-xs font-black tracking-wide shadow-glow-gold">
                  ✨ MOST POPULAR
                </div>
              )}

              <div className="p-7 flex-1">
                {/* Plan header */}
                <div className="flex items-center gap-2 mb-1">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${plan.popular ? 'bg-gold/20' : 'bg-white/5'}`}>
                    <plan.icon size={17} className={plan.color} />
                  </div>
                  <h3 className="font-display text-2xl font-semibold">{plan.name}</h3>
                </div>
                <p className="text-gray-500 text-sm mb-5">{plan.desc}</p>

                {/* Price */}
                <div className="mb-6">
                  {plan.price.monthly === 0 ? (
                    <div className="font-display text-5xl font-semibold text-white">Free</div>
                  ) : (
                    <div className="flex items-end gap-1">
                      <span className="font-display text-5xl font-semibold text-white">
                        ${billing === 'monthly' ? plan.price.monthly : plan.price.yearly}
                      </span>
                      <span className="text-gray-400 mb-2">/mo</span>
                    </div>
                  )}
                  {plan.price.yearly > 0 && billing === 'yearly' && (
                    <div className="text-green-400 text-xs mt-1">
                      Billed ${(plan.price.yearly * 12).toFixed(0)}/year
                    </div>
                  )}
                </div>

                {/* Features */}
                <div className="space-y-2.5">
                  {plan.features.map((f, j) => (
                    <div key={j} className={`flex items-center gap-2.5 text-sm ${f.included ? 'text-gray-200' : 'text-gray-600'}`}>
                      {f.included ? (
                        <Check size={15} className="text-green-400 shrink-0" />
                      ) : (
                        <Lock size={15} className="shrink-0" />
                      )}
                      <span className={f.included ? '' : 'line-through'}>{f.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="px-7 pb-7">
                {plan.id === 'free' ? (
                  <Link href={plan.ctaHref} className="btn-outline w-full justify-center py-3.5">
                    {plan.cta}
                  </Link>
                ) : (
                  <button
                    className={plan.popular ? 'btn-primary w-full justify-center py-3.5 bg-gradient-to-r from-gold to-yellow-400 text-dark hover:shadow-glow-gold' : 'btn-primary w-full justify-center py-3.5'}
                    style={plan.popular ? { background: 'linear-gradient(135deg, #FFB800, #FFE566)' } : {}}
                  >
                    {plan.cta} <ChevronRight size={16} />
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Feature showcase */}
      <section className="max-w-6xl mx-auto px-4 mb-20">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl sm:text-5xl font-semibold mb-3">Why go Premium?</h2>
          <p className="text-gray-400">Unlock features that get you real results</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PERKS.map((perk, i) => (
            <motion.div
              key={perk.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="card p-6 hover:border-primary/20 transition-colors group"
            >
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <perk.icon size={20} className="text-primary" />
              </div>
              <h3 className="font-semibold text-white mb-2">{perk.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{perk.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="font-display text-4xl font-semibold">Questions?</h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <div key={i} className="card overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-white/3 transition-colors"
              >
                <span className="font-medium text-white">{faq.q}</span>
                <motion.div
                  animate={{ rotate: openFaq === i ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="shrink-0 ml-4"
                >
                  <ChevronRight size={16} className="text-gray-400 rotate-90" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="px-5 pb-5 text-gray-400 text-sm leading-relaxed border-t border-card-border pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
