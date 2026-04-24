'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Flame, Mail, Lock, Eye, EyeOff, User, ArrowRight, Check } from 'lucide-react'

const PERKS = [
  'Free forever — no credit card needed',
  'Earn 70% of every gift you receive',
  'Verified profiles, real connections',
]

export default function SignupPage() {
  const [showPw, setShowPw] = useState(false)
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ name: '', email: '', password: '', gender: '', dob: '' })
  const [loading, setLoading] = useState(false)

  const handleStep1 = (e: React.FormEvent) => {
    e.preventDefault()
    setStep(2)
  }

  const handleStep2 = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      window.location.href = '/browse'
    }, 1600)
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 pt-16">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-center px-16 relative bg-gradient-to-b from-primary/5 to-transparent border-r border-white/5">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-pink-400 flex items-center justify-center shadow-glow-pink">
              <Flame size={18} className="text-white" fill="white" />
            </div>
            <span className="font-display text-2xl font-semibold">Spark</span>
          </div>

          <h2 className="font-display text-5xl font-semibold leading-tight mb-6">
            Join 50,000+
            <br />
            <span className="text-primary italic">earners</span> today
          </h2>
          <p className="text-gray-400 text-lg mb-10 leading-relaxed">
            Create real connections and earn from virtual gifts.<br />Your charm has value — let it pay.
          </p>

          <div className="space-y-4">
            {PERKS.map((p, i) => (
              <motion.div
                key={p}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <Check size={13} className="text-primary" />
                </div>
                <span className="text-gray-300">{p}</span>
              </motion.div>
            ))}
          </div>

          {/* Sample earnings */}
          <div className="mt-12 card p-5">
            <div className="text-gray-400 text-xs mb-3 uppercase tracking-widest">Top earner this week</div>
            <div className="flex items-center gap-3">
              <img src="https://picsum.photos/seed/amara99/60/60" alt="" className="w-12 h-12 rounded-full object-cover" />
              <div>
                <div className="font-semibold">Amara O., Dar es Salaam</div>
                <div className="text-gray-400 text-sm">Joined 3 months ago</div>
              </div>
              <div className="ml-auto text-right">
                <div className="gold-text font-bold text-xl">$2,840</div>
                <div className="text-gray-500 text-xs">total earned</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Form */}
      <div className="flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md"
        >
          {/* Step indicator */}
          <div className="flex items-center gap-3 mb-8">
            {[1, 2].map(s => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${s <= step ? 'bg-primary text-white' : 'bg-white/8 text-gray-500'}`}>
                  {s < step ? <Check size={14} /> : s}
                </div>
                <span className={`text-sm ${s === step ? 'text-white' : 'text-gray-500'}`}>
                  {s === 1 ? 'Account' : 'Profile'}
                </span>
                {s === 1 && <div className="w-8 h-px bg-white/10 mx-1" />}
              </div>
            ))}
          </div>

          <div className="mb-8">
            <h1 className="font-display text-4xl font-semibold mb-1">
              {step === 1 ? 'Create account' : 'Your profile'}
            </h1>
            <p className="text-gray-400 text-sm">
              {step === 1 ? 'Get started for free' : 'Just a few more details'}
            </p>
          </div>

          <div className="card p-8">
            {step === 1 ? (
              <form onSubmit={handleStep1} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                  <div className="relative">
                    <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                    <input
                      type="text"
                      placeholder="Your name"
                      className="input-field pl-10"
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                    <input
                      type="email"
                      placeholder="you@example.com"
                      className="input-field pl-10"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                    <input
                      type={showPw ? 'text' : 'password'}
                      placeholder="Minimum 8 characters"
                      className="input-field pl-10 pr-10"
                      value={form.password}
                      onChange={e => setForm({ ...form, password: e.target.value })}
                      required
                      minLength={8}
                    />
                    <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300">
                      {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <button type="submit" className="btn-primary w-full justify-center py-3.5 mt-2">
                  Continue <ArrowRight size={16} />
                </button>

                <p className="text-center text-gray-600 text-xs">
                  By continuing, you agree to our{' '}
                  <a href="#" className="text-gray-400 hover:text-white">Terms</a> &{' '}
                  <a href="#" className="text-gray-400 hover:text-white">Privacy Policy</a>
                </p>
              </form>
            ) : (
              <form onSubmit={handleStep2} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">I am a</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['Man', 'Woman', 'Non-binary'].map(g => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setForm({ ...form, gender: g })}
                        className={`py-2.5 px-3 rounded-xl border text-sm font-medium transition-all ${
                          form.gender === g
                            ? 'border-primary bg-primary/15 text-primary'
                            : 'border-white/10 text-gray-400 hover:border-white/20 hover:text-white'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Date of Birth</label>
                  <input
                    type="date"
                    className="input-field"
                    value={form.dob}
                    onChange={e => setForm({ ...form, dob: e.target.value })}
                    required
                    style={{ colorScheme: 'dark' }}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Interested in</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['Men', 'Women', 'Everyone'].map(g => (
                      <button key={g} type="button" className="py-2.5 px-3 rounded-xl border border-white/10 text-gray-400 text-sm font-medium hover:border-primary/40 hover:text-white transition-all">
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 mt-2">
                  <button type="button" onClick={() => setStep(1)} className="btn-outline flex-1 justify-center py-3.5">
                    Back
                  </button>
                  <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center py-3.5 disabled:opacity-60">
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>Create Account <ArrowRight size={16} /></>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          <p className="text-center text-gray-500 text-sm mt-6">
            Already have an account?{' '}
            <Link href="/login" className="text-primary hover:underline font-medium">Sign in</Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
