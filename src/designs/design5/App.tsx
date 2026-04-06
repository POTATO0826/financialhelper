import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  QrCode, Send, Wallet, Clock, Heart, Users,
  MessageCircle, MapPin, Home, User, ArrowLeft, Bell,
  Star, Store, ChevronRight, Shield, TrendingUp,
  CreditCard, Handshake, Eye, EyeOff, Phone,
  Award, Target, CheckCircle2, Gem
} from 'lucide-react'

const BALANCE = 1247.50
const TRUST_SCORE = 82

function BottomNav({ active, setActive }: { active: string; setActive: (s: string) => void }) {
  const items = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'trust', icon: Shield, label: 'Trust' },
    { id: 'circle', icon: Handshake, label: 'Circle' },
    { id: 'stores', icon: MapPin, label: 'Stores' },
    { id: 'profile', icon: User, label: 'Me' },
  ]
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-amber-100 z-50">
      <div className="max-w-md mx-auto flex justify-around px-2 py-1">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className={`flex flex-col items-center py-2 px-3 rounded-xl transition-all min-w-[60px] ${
              active === item.id
                ? 'text-amber-600 bg-amber-50'
                : 'text-slate-400'
            }`}
          >
            <item.icon size={22} strokeWidth={active === item.id ? 2.5 : 1.8} />
            <span className="text-[11px] font-semibold mt-1">{item.label}</span>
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
      {/* Balance + Trust combined card */}
      <div className="bg-gradient-to-br from-amber-500 via-yellow-500 to-orange-500 rounded-3xl p-6 text-white shadow-lg shadow-amber-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-amber-100">Selamat Datang 🌟</p>
            <h2 className="text-2xl font-bold">Mak Cik Rosnah</h2>
          </div>
          <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center">
            <Shield size={28} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/15 rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-amber-100">Balance</p>
              <button onClick={() => setShowBalance(!showBalance)} className="text-white/70">
                {showBalance ? <Eye size={16} /> : <EyeOff size={16} />}
              </button>
            </div>
            <p className="text-2xl font-extrabold mt-1">
              {showBalance ? `RM ${BALANCE.toFixed(2)}` : 'RM ••••'}
            </p>
          </div>
          <div className="bg-white/15 rounded-2xl p-4">
            <p className="text-sm text-amber-100">Trust Level</p>
            <div className="flex items-end gap-1 mt-1">
              <p className="text-2xl font-extrabold">{TRUST_SCORE}</p>
              <p className="text-sm text-emerald-200 font-bold mb-0.5">/ 100</p>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Level Banner */}
      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-4 border border-emerald-200">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center">
            <Award size={24} className="text-white" />
          </div>
          <div className="flex-1">
            <p className="font-bold text-emerald-700">Gold Trust Level</p>
            <p className="text-sm text-emerald-500">18 points to reach Platinum!</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-400">Level 3/5</p>
            <div className="flex gap-1 mt-1">
              {[1, 2, 3, 4, 5].map((l) => (
                <div key={l} className={`w-4 h-4 rounded-full ${l <= 3 ? 'bg-emerald-500' : 'bg-slate-200'}`} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-4 gap-2">
        {[
          { icon: QrCode, label: 'Pay', bg: 'bg-amber-500' },
          { icon: Send, label: 'Send', bg: 'bg-orange-500' },
          { icon: Wallet, label: 'Top Up', bg: 'bg-yellow-500' },
          { icon: Clock, label: 'History', bg: 'bg-slate-500' },
        ].map((a, i) => (
          <button key={i} className="flex flex-col items-center gap-2 py-3 active:scale-95 transition-transform">
            <div className={`w-14 h-14 ${a.bg} rounded-2xl flex items-center justify-center shadow-sm`}>
              <a.icon size={24} className="text-white" />
            </div>
            <span className="text-xs font-bold text-slate-600">{a.label}</span>
          </button>
        ))}
      </div>

      {/* Community Impact */}
      <div className="bg-white rounded-2xl p-5 border border-amber-100 shadow-sm">
        <h3 className="font-bold text-slate-700 mb-3 flex items-center gap-2">
          <Gem size={18} className="text-amber-500" />
          Your Community Impact
        </h3>
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center bg-amber-50 rounded-xl p-3">
            <p className="text-2xl font-extrabold text-amber-600">3</p>
            <p className="text-xs text-slate-500 font-medium">Circle Members</p>
          </div>
          <div className="text-center bg-emerald-50 rounded-xl p-3">
            <p className="text-2xl font-extrabold text-emerald-600">12</p>
            <p className="text-xs text-slate-500 font-medium">On-time Payments</p>
          </div>
          <div className="text-center bg-blue-50 rounded-xl p-3">
            <p className="text-2xl font-extrabold text-blue-600">6</p>
            <p className="text-xs text-slate-500 font-medium">Months Active</p>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-slate-700">Recent Activity</h3>
          <button className="text-sm text-amber-600 font-semibold">View All</button>
        </div>
        {[
          { name: 'Kedai Runcit Ah Kow', amount: -12.50, time: 'Today', icon: Store },
          { name: 'From Farid (Anak)', amount: 200.00, time: 'Today', icon: Heart },
          { name: 'Credit Repayment', amount: -50.00, time: 'Yesterday', icon: CreditCard },
        ].map((tx, i) => (
          <div key={i} className="bg-white rounded-2xl p-4 flex items-center gap-3 border border-slate-100 mb-2">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              tx.amount > 0 ? 'bg-emerald-50 text-emerald-500' : 'bg-slate-50 text-slate-400'
            }`}>
              <tx.icon size={18} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-slate-700 text-sm truncate">{tx.name}</p>
              <p className="text-xs text-slate-400">{tx.time}</p>
            </div>
            <p className={`font-bold ${tx.amount > 0 ? 'text-emerald-500' : 'text-slate-700'}`}>
              {tx.amount > 0 ? '+' : ''}RM {Math.abs(tx.amount).toFixed(2)}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

function TrustScreen() {
  return (
    <div className="space-y-5">
      {/* Trust Score Hero */}
      <div className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-3xl p-6 text-white text-center">
        <p className="text-amber-100 mb-2">Your Trust Score</p>
        <div className="relative w-36 h-36 mx-auto">
          <svg className="w-36 h-36 -rotate-90" viewBox="0 0 140 140">
            <circle cx="70" cy="70" r="60" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="10" />
            <circle cx="70" cy="70" r="60" fill="none" stroke="white" strokeWidth="10"
              strokeDasharray={`${(TRUST_SCORE / 100) * 377} 377`} strokeLinecap="round" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-extrabold">{TRUST_SCORE}</span>
            <span className="text-sm text-amber-100">out of 100</span>
          </div>
        </div>
        <p className="mt-3 text-xl font-bold">Gold Level 🥇</p>
        <p className="text-amber-100">18 more points to Platinum!</p>
      </div>

      {/* Score Breakdown */}
      <div className="bg-white rounded-2xl p-5 border border-amber-100 shadow-sm">
        <h3 className="font-bold text-slate-700 mb-4">Score Breakdown</h3>
        {[
          { label: 'Repayment History', score: 90, max: 100, icon: CheckCircle2, color: 'bg-emerald-500' },
          { label: 'Payment Consistency', score: 85, max: 100, icon: TrendingUp, color: 'bg-blue-500' },
          { label: 'Circle Strength', score: 75, max: 100, icon: Users, color: 'bg-amber-500' },
          { label: 'Account Activity', score: 80, max: 100, icon: Target, color: 'bg-violet-500' },
        ].map((item, i) => (
          <div key={i} className="mb-4 last:mb-0">
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <item.icon size={16} className="text-slate-400" />
                <span className="text-sm font-semibold text-slate-600">{item.label}</span>
              </div>
              <span className="text-sm font-bold text-slate-700">{item.score}/{item.max}</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2.5">
              <div className={`${item.color} h-2.5 rounded-full transition-all`} style={{ width: `${item.score}%` }} />
            </div>
          </div>
        ))}
      </div>

      {/* Credit Eligibility */}
      <div className="bg-gradient-to-r from-violet-50 to-purple-50 rounded-2xl p-5 border border-violet-200">
        <div className="flex items-center gap-3 mb-3">
          <CreditCard size={24} className="text-violet-500" />
          <h3 className="font-bold text-violet-700">Smart Credit Eligibility</h3>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-xl p-3 text-center">
            <p className="text-sm text-slate-400">Current Limit</p>
            <p className="text-xl font-extrabold text-violet-600">RM 500</p>
          </div>
          <div className="bg-white rounded-xl p-3 text-center">
            <p className="text-sm text-slate-400">Next Milestone</p>
            <p className="text-xl font-extrabold text-emerald-600">RM 750</p>
          </div>
        </div>
        <p className="text-sm text-slate-500 mt-3">
          Maintain on-time repayments and active usage for 2 more months to unlock higher credit.
        </p>
      </div>

      {/* Tips */}
      <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
        <h4 className="font-bold text-amber-700 mb-2">💡 Tips to Improve Your Score</h4>
        <ul className="space-y-2 text-sm text-amber-800">
          <li className="flex items-start gap-2">
            <CheckCircle2 size={16} className="text-amber-500 mt-0.5 flex-shrink-0" />
            Pay your credit on time every month
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 size={16} className="text-amber-500 mt-0.5 flex-shrink-0" />
            Add more trusted members to your circle
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 size={16} className="text-amber-500 mt-0.5 flex-shrink-0" />
            Use your wallet regularly for everyday purchases
          </li>
        </ul>
      </div>
    </div>
  )
}

function CircleScreen() {
  const members = [
    { name: 'Farid', relation: 'Son (Anak)', role: 'Primary Guarantor', emoji: '👨', trust: 95, active: true },
    { name: 'Siti', relation: 'Granddaughter (Cucu)', role: 'Digital Helper', emoji: '👧', trust: 88, active: true },
    { name: 'Pak Ali', relation: 'Neighbour (Jiran)', role: 'Community Guarantor', emoji: '👴', trust: 72, active: true },
  ]

  return (
    <div className="space-y-5">
      {/* Circle Visualization */}
      <div className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-3xl p-6 text-white">
        <h2 className="text-2xl font-bold mb-1">Trust Circle</h2>
        <p className="text-amber-100 mb-4">Your support ecosystem</p>

        {/* Visual Circle */}
        <div className="relative w-52 h-52 mx-auto">
          {/* Center - You */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white rounded-full flex items-center justify-center text-4xl shadow-lg z-10">
            👵
          </div>
          {/* Orbiting members */}
          {members.map((m, i) => {
            const angle = (i * 120 - 90) * (Math.PI / 180)
            const x = 50 + 38 * Math.cos(angle)
            const y = 50 + 38 * Math.sin(angle)
            return (
              <div
                key={i}
                className="absolute w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-2xl border-2 border-white/40"
                style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
              >
                {m.emoji}
              </div>
            )
          })}
          {/* Connection lines */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 200">
            {members.map((_, i) => {
              const angle = (i * 120 - 90) * (Math.PI / 180)
              const x = 100 + 76 * Math.cos(angle)
              const y = 100 + 76 * Math.sin(angle)
              return <line key={i} x1="100" y1="100" x2={x} y2={y} stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeDasharray="4 4" />
            })}
          </svg>
        </div>

        <div className="text-center mt-4">
          <p className="font-semibold">Circle Strength: <span className="text-2xl font-extrabold">Strong</span></p>
        </div>
      </div>

      {/* Members Detail */}
      <div className="space-y-3">
        {members.map((m, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 border border-amber-100 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center text-3xl relative">
                {m.emoji}
                {m.active && <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-white" />}
              </div>
              <div className="flex-1">
                <p className="text-lg font-bold text-slate-800">{m.name}</p>
                <p className="text-sm text-slate-400">{m.relation}</p>
                <span className="inline-block mt-1 text-xs font-bold text-amber-600 bg-amber-100 px-2 py-0.5 rounded-full">{m.role}</span>
              </div>
              <div className="text-right">
                <div className="w-12 h-12 relative">
                  <svg className="w-12 h-12 -rotate-90" viewBox="0 0 48 48">
                    <circle cx="24" cy="24" r="20" fill="none" stroke="#fde68a" strokeWidth="3" />
                    <circle cx="24" cy="24" r="20" fill="none" stroke="#f59e0b" strokeWidth="3"
                      strokeDasharray={`${(m.trust / 100) * 125.6} 125.6`} strokeLinecap="round" />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-extrabold text-amber-600">
                    {m.trust}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex gap-2 mt-3">
              <button className="flex-1 bg-amber-50 text-amber-600 font-semibold py-2.5 rounded-xl text-sm flex items-center justify-center gap-1">
                <Phone size={16} /> Call
              </button>
              <button className="flex-1 bg-blue-50 text-blue-600 font-semibold py-2.5 rounded-xl text-sm flex items-center justify-center gap-1">
                <MessageCircle size={16} /> Chat
              </button>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold py-4 rounded-2xl shadow-lg shadow-amber-200">
        + Invite to Trust Circle
      </button>
    </div>
  )
}

function StoresScreen() {
  const stores = [
    { name: 'Kedai Runcit Ah Kow', distance: '200m', type: 'Grocery', verified: true },
    { name: '7-Eleven SS15', distance: '350m', type: 'Convenience', verified: true },
    { name: 'Restoran Pelita', distance: '500m', type: 'Restaurant', verified: true },
    { name: 'Pos Malaysia', distance: '800m', type: 'Post Office', verified: false },
    { name: 'Farmasi Guardian', distance: '1km', type: 'Pharmacy', verified: true },
  ]

  return (
    <div className="space-y-5">
      <div className="bg-gradient-to-br from-teal-500 to-emerald-500 rounded-3xl p-6 text-white">
        <h2 className="text-2xl font-bold mb-1">Nearby Partner Stores</h2>
        <p className="text-teal-100">Stores that accept TouchPay</p>
        <div className="flex items-center gap-2 mt-3">
          <MapPin size={18} />
          <span>Subang Jaya, Selangor</span>
        </div>
      </div>

      {/* Map placeholder */}
      <div className="bg-teal-50 rounded-2xl h-40 flex items-center justify-center border border-teal-100">
        <div className="text-center">
          <MapPin size={36} className="text-teal-300 mx-auto mb-2" />
          <p className="text-slate-400 font-medium">Interactive Map</p>
        </div>
      </div>

      {/* AI-suggested store */}
      <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
        <div className="flex items-start gap-2">
          <Star size={18} className="text-amber-500 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-amber-800">
            <strong>Suggested:</strong> Kedai Runcit Ah Kow is your most visited store. They also offer repayment assistance!
          </p>
        </div>
      </div>

      <div className="space-y-2">
        {stores.map((store, i) => (
          <button key={i} className="w-full bg-white rounded-2xl p-4 flex items-center gap-3 border border-slate-100 shadow-sm text-left hover:border-teal-200 transition-all">
            <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
              <Store size={20} className="text-teal-600" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="font-bold text-slate-700 truncate">{store.name}</p>
                {store.verified && <CheckCircle2 size={14} className="text-emerald-500 flex-shrink-0" />}
              </div>
              <p className="text-sm text-slate-400">{store.type}</p>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="font-bold text-teal-600">{store.distance}</p>
              <ChevronRight size={16} className="text-slate-300 ml-auto" />
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

function ProfileScreen() {
  return (
    <div className="space-y-5">
      <div className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-3xl p-6 text-white text-center">
        <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-4xl mx-auto mb-3">👵</div>
        <h2 className="text-2xl font-bold">Mak Cik Rosnah</h2>
        <p className="text-amber-100">Gold Trust Level Member</p>
        <div className="flex items-center justify-center gap-4 mt-3">
          <div className="text-center">
            <p className="text-2xl font-extrabold">{TRUST_SCORE}</p>
            <p className="text-xs text-amber-200">Trust Score</p>
          </div>
          <div className="w-px h-8 bg-white/30" />
          <div className="text-center">
            <p className="text-2xl font-extrabold">3</p>
            <p className="text-xs text-amber-200">Circle</p>
          </div>
          <div className="w-px h-8 bg-white/30" />
          <div className="text-center">
            <p className="text-2xl font-extrabold">6</p>
            <p className="text-xs text-amber-200">Months</p>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        {[
          { label: 'Personal Information', icon: User },
          { label: 'Trust Score & Credit', icon: Shield },
          { label: 'My Trust Circle', icon: Handshake },
          { label: 'AI Assistant', icon: MessageCircle },
          { label: 'Notifications', icon: Bell },
          { label: 'Security Settings', icon: Star },
        ].map((item, i) => (
          <button key={i} className="w-full bg-white rounded-2xl p-4 flex items-center gap-3 border border-slate-100 hover:border-amber-200 transition-all">
            <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-amber-500">
              <item.icon size={20} />
            </div>
            <span className="flex-1 text-left font-semibold text-slate-700">{item.label}</span>
            <ChevronRight size={18} className="text-slate-300" />
          </button>
        ))}
      </div>
    </div>
  )
}

export default function Design5() {
  const [active, setActive] = useState('home')

  const screens: Record<string, React.ReactNode> = {
    home: <HomeScreen />,
    trust: <TrustScreen />,
    circle: <CircleScreen />,
    stores: <StoresScreen />,
    profile: <ProfileScreen />,
  }

  return (
    <div className="min-h-screen bg-amber-50/40">
      <div className="max-w-md mx-auto px-4 pt-4 pb-24">
        <div className="flex items-center justify-between mb-4">
          <Link to="/" className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm text-slate-400 hover:text-amber-500 transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <span className="text-[11px] font-bold text-amber-600 bg-amber-100 px-3 py-1 rounded-full tracking-wide">CONCEPT 5 — TRUST ECOSYSTEM</span>
          <button className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm text-slate-400 relative">
            <Bell size={18} />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-orange-500 rounded-full text-[10px] text-white font-bold flex items-center justify-center">4</span>
          </button>
        </div>
        {screens[active]}
      </div>
      <BottomNav active={active} setActive={setActive} />
    </div>
  )
}
