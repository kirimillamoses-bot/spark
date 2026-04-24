'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Gift, Search, Phone, Video, MoreHorizontal, ArrowLeft, Check, CheckCheck } from 'lucide-react'

const CONVERSATIONS = [
  {
    id: 1, name: 'Amara Osei', img: 'https://picsum.photos/seed/amara99/80/80',
    lastMessage: 'Haha, thanks for the crown! 👑', time: '2m', unread: 2, online: true,
  },
  {
    id: 2, name: 'Sofia Romano', img: 'https://picsum.photos/seed/sofia88/80/80',
    lastMessage: 'I would love to visit Zanzibar!', time: '15m', unread: 0, online: true,
  },
  {
    id: 3, name: 'Priya Kapoor', img: 'https://picsum.photos/seed/priya77/80/80',
    lastMessage: 'Are you free this weekend? 😊', time: '1h', unread: 1, online: false,
  },
  {
    id: 4, name: 'Isabella Cruz', img: 'https://picsum.photos/seed/isabella66/80/80',
    lastMessage: 'The rose was so sweet, thank you ❤️', time: '3h', unread: 0, online: false,
  },
]

type Message = {
  id: number
  text?: string
  gift?: { emoji: string; name: string; amount: number }
  sender: 'me' | 'them'
  time: string
  read?: boolean
}

const MESSAGES_DATA: Record<number, Message[]> = {
  1: [
    { id: 1, text: 'Hi Amara! I loved your profile 😊', sender: 'me', time: '10:12', read: true },
    { id: 2, text: 'Aww thank you! Your bio made me smile 🌺', sender: 'them', time: '10:15' },
    { id: 3, text: 'You teach Swahili? That\'s so cool! Teach me something', sender: 'me', time: '10:16', read: true },
    { id: 4, text: '"Karibu" means welcome! Now you\'re an expert 😂', sender: 'them', time: '10:18' },
    { id: 5, gift: { emoji: '👑', name: 'Crown', amount: 20 }, sender: 'me', time: '10:20', read: true },
    { id: 6, text: 'Haha, thanks for the crown! 👑', sender: 'them', time: '10:22' },
  ],
  2: [
    { id: 1, text: 'Ciao! You\'re from Italy? Bellissimo!', sender: 'me', time: '9:30', read: true },
    { id: 2, text: 'Yes! Moved to Nairobi for work. Best decision ever 🌍', sender: 'them', time: '9:32' },
    { id: 3, text: 'I would love to visit Zanzibar!', sender: 'them', time: '9:33' },
  ],
}

const GIFTS = [
  { emoji: '🌹', name: 'Rose', amount: 1 },
  { emoji: '💐', name: 'Bouquet', amount: 3 },
  { emoji: '💎', name: 'Diamond', amount: 5 },
  { emoji: '🍾', name: 'Champagne', amount: 10 },
  { emoji: '👑', name: 'Crown', amount: 20 },
  { emoji: '💫', name: 'Star', amount: 50 },
]

export default function MessagesPage() {
  const [activeId, setActiveId] = useState(1)
  const [messages, setMessages] = useState<Record<number, Message[]>>(MESSAGES_DATA)
  const [input, setInput] = useState('')
  const [showGifts, setShowGifts] = useState(false)
  const [sendingGift, setSendingGift] = useState<(typeof GIFTS)[0] | null>(null)
  const [mobileShowChat, setMobileShowChat] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  const activeConv = CONVERSATIONS.find(c => c.id === activeId)!
  const activeMessages = messages[activeId] || []

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [activeMessages])

  const sendMessage = () => {
    if (!input.trim()) return
    const msg: Message = { id: Date.now(), text: input, sender: 'me', time: new Date().toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' }), read: false }
    setMessages(prev => ({ ...prev, [activeId]: [...(prev[activeId] || []), msg] }))
    setInput('')
    setTimeout(() => {
      const replies = ['That\'s so interesting! 😊', 'Haha you\'re funny 😂', 'I would love that!', '❤️', 'Tell me more!']
      const reply: Message = { id: Date.now() + 1, text: replies[Math.floor(Math.random() * replies.length)], sender: 'them', time: new Date().toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' }) }
      setMessages(prev => ({ ...prev, [activeId]: [...(prev[activeId] || []), reply] }))
    }, 1500)
  }

  const sendGift = (gift: typeof GIFTS[0]) => {
    setSendingGift(gift)
    setShowGifts(false)
    setTimeout(() => {
      const msg: Message = { id: Date.now(), gift, sender: 'me', time: new Date().toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' }), read: false }
      setMessages(prev => ({ ...prev, [activeId]: [...(prev[activeId] || []), msg] }))
      setSendingGift(null)
    }, 800)
  }

  return (
    <div className="h-screen pt-16 flex">
      {/* Sidebar */}
      <div className={`${mobileShowChat ? 'hidden' : 'flex'} md:flex flex-col w-full md:w-80 lg:w-96 border-r border-card-border shrink-0`}>
        {/* Search */}
        <div className="p-4 border-b border-card-border">
          <h1 className="font-display text-2xl font-semibold mb-3">Messages</h1>
          <div className="relative">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
            <input type="text" placeholder="Search conversations..." className="input-field pl-9 py-2.5 text-sm" />
          </div>
        </div>

        {/* Conversations */}
        <div className="flex-1 overflow-y-auto">
          {CONVERSATIONS.map(conv => (
            <button
              key={conv.id}
              onClick={() => { setActiveId(conv.id); setMobileShowChat(true) }}
              className={`w-full flex items-center gap-3 px-4 py-4 border-b border-card-border/50 hover:bg-white/3 transition-colors text-left ${activeId === conv.id ? 'bg-primary/5 border-l-2 border-l-primary' : ''}`}
            >
              <div className="relative shrink-0">
                <img src={conv.img} alt={conv.name} className="w-12 h-12 rounded-full object-cover" />
                {conv.online && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-400 border-2 border-dark" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="font-medium text-white text-sm">{conv.name}</span>
                  <span className="text-gray-500 text-xs">{conv.time}</span>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-gray-400 text-xs truncate">{conv.lastMessage}</p>
                  {conv.unread > 0 && (
                    <span className="ml-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold shrink-0">
                      {conv.unread}
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat area */}
      <div className={`${mobileShowChat ? 'flex' : 'hidden'} md:flex flex-1 flex-col min-w-0`}>
        {/* Chat header */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-card-border glass">
          <button
            onClick={() => setMobileShowChat(false)}
            className="md:hidden p-2 -ml-2 text-gray-400 hover:text-white"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="relative">
            <img src={activeConv.img} alt={activeConv.name} className="w-10 h-10 rounded-full object-cover" />
            {activeConv.online && (
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-dark" />
            )}
          </div>
          <div className="flex-1">
            <div className="font-semibold text-white text-sm">{activeConv.name}</div>
            <div className="text-xs text-green-400">{activeConv.online ? 'Online now' : 'Last seen 2h ago'}</div>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-9 h-9 rounded-xl glass-light border border-white/8 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
              <Phone size={16} />
            </button>
            <button className="w-9 h-9 rounded-xl glass-light border border-white/8 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
              <Video size={16} />
            </button>
            <button className="w-9 h-9 rounded-xl glass-light border border-white/8 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
              <MoreHorizontal size={16} />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          <AnimatePresence initial={false}>
            {activeMessages.map(msg => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.2 }}
                className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'them' && (
                  <img src={activeConv.img} alt="" className="w-7 h-7 rounded-full object-cover mr-2 mt-auto shrink-0" />
                )}

                {msg.gift ? (
                  <div className={`max-w-[220px] ${msg.sender === 'me' ? 'items-end' : 'items-start'} flex flex-col`}>
                    <div className={`rounded-2xl p-4 text-center ${msg.sender === 'me' ? 'bg-primary/15 border border-primary/25' : 'bg-gold/10 border border-gold/25'}`}>
                      <div className="text-5xl mb-2">{msg.gift.emoji}</div>
                      <div className={`text-sm font-semibold mb-0.5 ${msg.sender === 'me' ? 'text-primary' : 'text-gold'}`}>
                        {msg.sender === 'me' ? `Sent a ${msg.gift.name}` : `Received a ${msg.gift.name}`}
                      </div>
                      <div className={`text-xs ${msg.sender === 'me' ? 'text-primary/70' : 'text-gold/70'}`}>
                        {msg.sender === 'me' ? `$${msg.gift.amount} sent` : `+$${(msg.gift.amount * 0.7).toFixed(2)} earned`}
                      </div>
                    </div>
                    <span className="text-gray-600 text-xs mt-1 px-1">{msg.time}</span>
                  </div>
                ) : (
                  <div className={`max-w-[70%] flex flex-col ${msg.sender === 'me' ? 'items-end' : 'items-start'}`}>
                    <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.sender === 'me'
                        ? 'bg-primary text-white rounded-br-sm'
                        : 'bg-card-bg border border-card-border text-gray-200 rounded-bl-sm'
                    }`}>
                      {msg.text}
                    </div>
                    <div className="flex items-center gap-1 mt-1 px-1">
                      <span className="text-gray-600 text-xs">{msg.time}</span>
                      {msg.sender === 'me' && (
                        msg.read
                          ? <CheckCheck size={12} className="text-primary" />
                          : <Check size={12} className="text-gray-500" />
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={bottomRef} />
        </div>

        {/* Gift picker */}
        <AnimatePresence>
          {showGifts && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-card-border px-4 py-4 bg-card-bg"
            >
              <div className="text-xs text-gray-500 uppercase tracking-widest mb-3">Send a Gift · Receiver keeps 70%</div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {GIFTS.map(gift => (
                  <button
                    key={gift.name}
                    onClick={() => sendGift(gift)}
                    className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-white/3 border border-white/8 hover:bg-primary/10 hover:border-primary/30 transition-all group"
                  >
                    <span className="text-2xl">{gift.emoji}</span>
                    <span className="text-gray-400 text-xs group-hover:text-white transition-colors">{gift.name}</span>
                    <span className="text-primary text-xs font-semibold">${gift.amount}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Input bar */}
        <div className="border-t border-card-border px-4 py-3">
          {sendingGift && (
            <div className="mb-2 flex items-center gap-2 text-sm text-gold animate-pulse">
              <span>{sendingGift.emoji}</span> Sending {sendingGift.name}...
            </div>
          )}
          <div className="flex items-end gap-2">
            <button
              onClick={() => setShowGifts(!showGifts)}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all shrink-0 ${showGifts ? 'bg-gold/20 text-gold border border-gold/30' : 'glass-light border border-white/8 text-gray-400 hover:text-gold hover:border-gold/30'}`}
            >
              <Gift size={18} />
            </button>
            <div className="flex-1 relative">
              <textarea
                rows={1}
                placeholder="Type a message..."
                className="input-field resize-none pr-12 min-h-[40px] max-h-32 py-2.5"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    sendMessage()
                  }
                }}
                style={{ height: 'auto' }}
              />
            </div>
            <button
              onClick={sendMessage}
              disabled={!input.trim()}
              className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white shrink-0 hover:bg-primary-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-glow-pink"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
