import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  QrCode, Send, Wallet, Clock, Heart, Users,
  MessageCircle, MapPin, Home, User, ArrowLeft,
  Phone, Shield, Star, Store, ChevronRight, Volume2, Eye, EyeOff
} from 'lucide-react'

const BALANCE = 1247.50
const USER_NAME = 'Rosnah'

function BottomNav({ active, setActive }: { active: string; setActive: (s: string) => void }) {
  const items = [
    { id: 'home', icon: Home, label: 'HOME' },
    { id: 'help', icon: MessageCircle, label: 'HELP' },
    { id: 'family', icon: Heart, label: 'FAMILY' },
    { id: 'profile', icon: User, label: 'ME' },
  ]
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-4 border-emerald-600 z-50">
      <div className="max-w-md mx-auto grid grid-cols-4">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className={`flex flex-col items-center py-4 transition-colors ${
              active === item.id
                ? 'bg-emerald-600 text-white'
                : 'text-slate-600 hover:bg-emerald-50'
            }`}
            aria-label={item.label}
          >
            <item.icon size={28} strokeWidth={2.5} />
            <span className="text-sm font-extrabold mt-1 tracking-wide">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}

function HomeScreen() {
  const [showBalance, setShowBalance] = useState(true)

  return (
    <div className="space-y-5">
      {/* Greeting */}
      <div className="bg-emerald-600 rounded-3xl p-6 text-white">
        <p className="text-lg text-emerald-100">Hello,</p>
        <h2 className="text-4xl font-extrabold">{USER_NAME}! 👋</h2>

        <div className="mt-5 bg-white/15 rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <p className="text-emerald-100 text-lg font-semibold">Your Money</p>
            <button
              onClick={() => setShowBalance(!showBalance)}
              className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center"
              aria-label={showBalance ? 'Hide balance' : 'Show balance'}
            >
              {showBalance ? <Eye size={24} /> : <EyeOff size={24} />}
            </button>
          </div>
          <p className="text-5xl font-extrabold mt-2 tracking-tight">
            {showBalance ? `RM ${BALANCE.toFixed(2)}` : 'RM ••••••'}
          </p>
        </div>
      </div>

      {/* Main Actions — BIG buttons */}
      <div className="space-y-3">
        <h3 className="text-2xl font-extrabold text-slate-800 px-1">What do you want to do?</h3>

        <button className="w-full bg-white border-3 border-emerald-500 rounded-2xl p-6 flex items-center gap-5 hover:bg-emerald-50 active:scale-[0.98] transition-all shadow-sm">
          <div className="w-20 h-20 bg-emerald-500 rounded-2xl flex items-center justify-center flex-shrink-0">
            <QrCode size={40} className="text-white" />
          </div>
          <div className="text-left">
            <p className="text-2xl font-extrabold text-slate-800">SCAN & PAY</p>
            <p className="text-lg text-slate-500 mt-1">Pay at any store</p>
          </div>
          <ChevronRight size={28} className="text-slate-300 ml-auto" />
        </button>

        <button className="w-full bg-white border-3 border-blue-500 rounded-2xl p-6 flex items-center gap-5 hover:bg-blue-50 active:scale-[0.98] transition-all shadow-sm">
          <div className="w-20 h-20 bg-blue-500 rounded-2xl flex items-center justify-center flex-shrink-0">
            <Send size={40} className="text-white" />
          </div>
          <div className="text-left">
            <p className="text-2xl font-extrabold text-slate-800">SEND MONEY</p>
            <p className="text-lg text-slate-500 mt-1">Transfer to anyone</p>
          </div>
          <ChevronRight size={28} className="text-slate-300 ml-auto" />
        </button>

        <button className="w-full bg-white border-3 border-amber-500 rounded-2xl p-6 flex items-center gap-5 hover:bg-amber-50 active:scale-[0.98] transition-all shadow-sm">
          <div className="w-20 h-20 bg-amber-500 rounded-2xl flex items-center justify-center flex-shrink-0">
            <Wallet size={40} className="text-white" />
          </div>
          <div className="text-left">
            <p className="text-2xl font-extrabold text-slate-800">ADD MONEY</p>
            <p className="text-lg text-slate-500 mt-1">Top up your wallet</p>
          </div>
          <ChevronRight size={28} className="text-slate-300 ml-auto" />
        </button>

        <button className="w-full bg-white border-3 border-slate-300 rounded-2xl p-6 flex items-center gap-5 hover:bg-slate-50 active:scale-[0.98] transition-all shadow-sm">
          <div className="w-20 h-20 bg-slate-500 rounded-2xl flex items-center justify-center flex-shrink-0">
            <Clock size={40} className="text-white" />
          </div>
          <div className="text-left">
            <p className="text-2xl font-extrabold text-slate-800">HISTORY</p>
            <p className="text-lg text-slate-500 mt-1">See past payments</p>
          </div>
          <ChevronRight size={28} className="text-slate-300 ml-auto" />
        </button>
      </div>

      {/* Trust Score - Simple */}
      <div className="bg-amber-50 border-3 border-amber-300 rounded-2xl p-5">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-amber-400 rounded-2xl flex items-center justify-center">
            <Star size={32} className="text-white" />
          </div>
          <div className="flex-1">
            <p className="text-xl font-extrabold text-slate-800">Your Trust Score</p>
            <p className="text-lg text-amber-600 font-bold">Good! Keep it up!</p>
          </div>
          <span className="text-5xl font-extrabold text-amber-600">82</span>
        </div>
      </div>
    </div>
  )
}

function HelpScreen() {
  const [messages] = useState([
    { from: 'ai', text: 'Hello Mak Cik! 👋 I am your helper. What can I help you with today?' },
    { from: 'user', text: 'How to pay at shop?' },
    { from: 'ai', text: '1. Press the big green SCAN & PAY button on the home screen\n2. Point your phone camera at the QR code at the shop\n3. Type the amount\n4. Press PAY\n\nThat\'s it! Very easy! ✅' },
  ])

  const quickButtons = [
    'How to pay?',
    'Check my balance',
    'Find nearby store',
    'Call my family',
  ]

  return (
    <div className="space-y-4">
      <div className="bg-purple-600 rounded-3xl p-6 text-white">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-4xl">🤖</div>
          <div>
            <h2 className="text-3xl font-extrabold">AI Helper</h2>
            <p className="text-purple-200 text-lg">Ask me anything!</p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[90%] rounded-2xl px-5 py-4 text-lg leading-relaxed ${
              msg.from === 'user'
                ? 'bg-emerald-600 text-white'
                : 'bg-white border-2 border-slate-200 text-slate-700'
            }`}>
              <div className="whitespace-pre-line">{msg.text}</div>
              {msg.from === 'ai' && (
                <button className="mt-2 flex items-center gap-1 text-sm text-purple-500 font-bold">
                  <Volume2 size={16} /> Read aloud
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div>
        <p className="text-lg font-bold text-slate-600 mb-2">Quick Questions:</p>
        <div className="grid grid-cols-2 gap-2">
          {quickButtons.map((q, i) => (
            <button key={i} className="bg-white border-2 border-purple-200 text-purple-700 rounded-2xl p-4 text-lg font-bold text-center hover:bg-purple-50 active:scale-95 transition-all">
              {q}
            </button>
          ))}
        </div>
      </div>

      <div className="fixed bottom-24 left-4 right-4 max-w-md mx-auto flex gap-2">
        <input
          type="text"
          placeholder="Type your question here..."
          className="flex-1 bg-white border-3 border-emerald-400 rounded-2xl px-5 py-4 text-xl focus:outline-none focus:border-emerald-600"
        />
        <button className="bg-emerald-600 text-white rounded-2xl px-6 text-xl font-bold">
          ASK
        </button>
      </div>
    </div>
  )
}

function FamilyScreen() {
  const members = [
    { name: 'Farid (Son)', emoji: '👨', status: 'Online', role: 'Guarantor' },
    { name: 'Siti (Granddaughter)', emoji: '👧', status: 'Online', role: 'Helper' },
    { name: 'Pak Ali (Neighbour)', emoji: '👴', status: 'Offline', role: 'Friend' },
  ]

  return (
    <div className="space-y-5">
      <div className="bg-rose-500 rounded-3xl p-6 text-white">
        <h2 className="text-3xl font-extrabold">My Support Circle</h2>
        <p className="text-rose-100 text-lg mt-1">People who help you</p>
        <div className="flex items-center gap-2 mt-3">
          <Users size={22} />
          <span className="font-bold text-lg">{members.length} people connected</span>
        </div>
      </div>

      <div className="space-y-3">
        {members.map((m, i) => (
          <div key={i} className="bg-white border-3 border-slate-200 rounded-2xl p-5">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-rose-100 rounded-2xl flex items-center justify-center text-5xl">
                {m.emoji}
              </div>
              <div className="flex-1">
                <p className="text-2xl font-extrabold text-slate-800">{m.name}</p>
                <p className="text-lg text-slate-400 font-semibold">{m.role}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`w-3 h-3 rounded-full ${m.status === 'Online' ? 'bg-emerald-400' : 'bg-slate-300'}`} />
                  <span className="text-base text-slate-500 font-medium">{m.status}</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <button className="flex-1 bg-emerald-500 text-white rounded-xl py-3 text-lg font-bold flex items-center justify-center gap-2">
                <Phone size={20} /> CALL
              </button>
              <button className="flex-1 bg-blue-500 text-white rounded-xl py-3 text-lg font-bold flex items-center justify-center gap-2">
                <MessageCircle size={20} /> MESSAGE
              </button>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full bg-rose-500 text-white text-xl font-extrabold py-5 rounded-2xl active:scale-95 transition-transform">
        + ADD FAMILY MEMBER
      </button>
    </div>
  )
}

function ProfileScreen() {
  const menuItems = [
    { label: 'MY INFORMATION', icon: User, desc: 'Name, phone, IC' },
    { label: 'TRUST SCORE', icon: Star, desc: 'Your credit score' },
    { label: 'NEARBY STORES', icon: MapPin, desc: 'Find partner shops' },
    { label: 'SECURITY', icon: Shield, desc: 'PIN & password' },
    { label: 'FIND STORE', icon: Store, desc: 'Help nearby' },
  ]

  return (
    <div className="space-y-5">
      <div className="bg-emerald-600 rounded-3xl p-6 text-white text-center">
        <div className="w-28 h-28 bg-white/20 rounded-full flex items-center justify-center text-6xl mx-auto mb-3">
          👵
        </div>
        <h2 className="text-3xl font-extrabold">{USER_NAME}</h2>
        <p className="text-emerald-200 text-lg">Member since 2024</p>
      </div>

      <div className="space-y-3">
        {menuItems.map((item, i) => (
          <button key={i} className="w-full bg-white border-3 border-slate-200 rounded-2xl p-5 flex items-center gap-4 hover:border-emerald-300 transition-colors">
            <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
              <item.icon size={28} />
            </div>
            <div className="flex-1 text-left">
              <p className="text-xl font-extrabold text-slate-800">{item.label}</p>
              <p className="text-base text-slate-400">{item.desc}</p>
            </div>
            <ChevronRight size={28} className="text-slate-300" />
          </button>
        ))}
      </div>

      <button className="w-full border-3 border-red-300 text-red-500 text-xl font-extrabold py-4 rounded-2xl hover:bg-red-50 transition-colors">
        LOG OUT
      </button>
    </div>
  )
}

export default function Design3() {
  const [active, setActive] = useState('home')

  const screens: Record<string, React.ReactNode> = {
    home: <HomeScreen />,
    help: <HelpScreen />,
    family: <FamilyScreen />,
    profile: <ProfileScreen />,
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-md mx-auto px-4 pt-4 pb-28">
        <div className="flex items-center justify-between mb-4">
          <Link to="/" className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-slate-500 border-2 border-slate-200 hover:border-emerald-400 transition-colors">
            <ArrowLeft size={24} />
          </Link>
          <span className="text-xs font-extrabold text-emerald-600 bg-emerald-100 px-3 py-1.5 rounded-full tracking-wider">CONCEPT 3 — ACCESSIBILITY</span>
          <button className="w-12 h-12 bg-emerald-600 text-white rounded-xl flex items-center justify-center font-bold text-lg">
            SOS
          </button>
        </div>

        {screens[active]}
      </div>
      <BottomNav active={active} setActive={setActive} />
    </div>
  )
}
