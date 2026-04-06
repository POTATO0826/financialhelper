import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  QrCode, Send, Wallet, Clock, Heart, Users, ShieldCheck,
  MessageCircle, MapPin, ChevronRight, Home, User, Bell,
  Star, TrendingUp, Store, Phone, Eye, EyeOff, ArrowLeft
} from 'lucide-react'

const BALANCE = 1247.50
const USER_NAME = 'Mak Cik Rosnah'

function BottomNav({ active, setActive }: { active: string; setActive: (s: string) => void }) {
  const items = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'circle', icon: Heart, label: 'My Circle' },
    { id: 'ai', icon: MessageCircle, label: 'Helper' },
    { id: 'stores', icon: MapPin, label: 'Nearby' },
    { id: 'profile', icon: User, label: 'Profile' },
  ]
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-orange-100 px-2 py-1 z-50">
      <div className="max-w-md mx-auto flex justify-around">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className={`flex flex-col items-center py-2 px-3 rounded-xl transition-all min-w-[64px] ${
              active === item.id
                ? 'text-orange-600 bg-orange-50'
                : 'text-slate-400 hover:text-orange-500'
            }`}
          >
            <item.icon size={24} strokeWidth={active === item.id ? 2.5 : 1.8} />
            <span className="text-xs font-semibold mt-1">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}

function HomeScreen() {
  const [showBalance, setShowBalance] = useState(true)

  const quickActions = [
    { icon: QrCode, label: 'Scan & Pay', color: 'bg-orange-500', desc: 'Pay at store' },
    { icon: Send, label: 'Transfer', color: 'bg-rose-500', desc: 'Send money' },
    { icon: Wallet, label: 'Top Up', color: 'bg-amber-500', desc: 'Add money' },
    { icon: Clock, label: 'History', color: 'bg-pink-500', desc: 'Past payments' },
  ]

  const transactions = [
    { name: 'Kedai Runcit Ah Kow', amount: -12.50, time: 'Today, 2:30 PM', icon: Store },
    { name: 'From Anak — Farid', amount: 200.00, time: 'Today, 10:00 AM', icon: Heart },
    { name: 'Clinic Kesihatan', amount: -45.00, time: 'Yesterday', icon: ShieldCheck },
    { name: 'TNG RFID Toll', amount: -6.20, time: 'Yesterday', icon: TrendingUp },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-orange-500 via-rose-500 to-pink-500 rounded-3xl p-6 text-white shadow-lg shadow-orange-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-orange-100 text-base">Selamat Pagi 🌅</p>
            <h2 className="text-2xl font-bold">{USER_NAME}</h2>
          </div>
          <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-2xl">
            👵
          </div>
        </div>
        <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-white/80">Baki Anda / Your Balance</p>
              <p className="text-4xl font-extrabold mt-1">
                {showBalance ? `RM ${BALANCE.toFixed(2)}` : 'RM ••••••'}
              </p>
            </div>
            <button
              onClick={() => setShowBalance(!showBalance)}
              className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center"
            >
              {showBalance ? <Eye size={22} /> : <EyeOff size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-lg font-bold text-slate-700 mb-3 px-1">Nak Buat Apa? / Quick Actions</h3>
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map((action) => (
            <button
              key={action.label}
              className="bg-white rounded-2xl p-5 shadow-sm border border-orange-50 hover:shadow-md hover:border-orange-200 transition-all active:scale-95 text-left"
            >
              <div className={`w-14 h-14 ${action.color} rounded-2xl flex items-center justify-center mb-3 shadow-sm`}>
                <action.icon size={28} className="text-white" />
              </div>
              <p className="font-bold text-slate-800 text-lg">{action.label}</p>
              <p className="text-sm text-slate-400 mt-0.5">{action.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Trust Score */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-5 border border-amber-100">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-amber-400 rounded-xl flex items-center justify-center">
            <Star size={24} className="text-white" />
          </div>
          <div className="flex-1">
            <p className="font-bold text-slate-700 text-lg">Skor Kepercayaan / Trust Score</p>
            <p className="text-sm text-amber-600">Bagus! Keep it up! 👍</p>
          </div>
          <span className="text-3xl font-extrabold text-amber-600">82</span>
        </div>
        <div className="w-full bg-amber-200 rounded-full h-3">
          <div className="bg-gradient-to-r from-amber-400 to-orange-500 h-3 rounded-full" style={{ width: '82%' }} />
        </div>
      </div>

      {/* Recent Transactions */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <h3 className="text-lg font-bold text-slate-700">Transaksi Terkini</h3>
          <button className="text-sm text-orange-500 font-semibold">See All →</button>
        </div>
        <div className="space-y-2">
          {transactions.map((tx, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-4 flex items-center gap-4 border border-orange-50 shadow-sm"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                tx.amount > 0 ? 'bg-green-50 text-green-500' : 'bg-slate-50 text-slate-400'
              }`}>
                <tx.icon size={22} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-700 truncate">{tx.name}</p>
                <p className="text-sm text-slate-400">{tx.time}</p>
              </div>
              <p className={`font-bold text-lg ${tx.amount > 0 ? 'text-green-500' : 'text-slate-700'}`}>
                {tx.amount > 0 ? '+' : ''}RM {Math.abs(tx.amount).toFixed(2)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function CircleScreen() {
  const members = [
    { name: 'Farid (Anak)', role: 'Guarantor', emoji: '👨', status: 'Active', phone: '012-XXX-XXXX' },
    { name: 'Siti (Cucu)', role: 'Helper', emoji: '👧', status: 'Active', phone: '013-XXX-XXXX' },
    { name: 'Pak Ali (Jiran)', role: 'Community', emoji: '👴', status: 'Active', phone: '011-XXX-XXXX' },
    { name: 'Kak Lina (Volunteer)', role: 'Volunteer', emoji: '👩', status: 'Pending', phone: '017-XXX-XXXX' },
  ]

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-rose-500 to-pink-500 rounded-3xl p-6 text-white">
        <h2 className="text-2xl font-bold mb-1">My Support Circle</h2>
        <p className="text-rose-100">Orang tersayang yang bantu anda</p>
        <div className="flex items-center gap-2 mt-4">
          <Users size={20} />
          <span className="font-semibold">{members.length} members connected</span>
        </div>
      </div>

      <div className="bg-orange-50 rounded-2xl p-4 border border-orange-100">
        <p className="text-orange-700 font-semibold text-base">💡 Tip: Your support circle can help you pay bills, check balance, or guide you through the app!</p>
      </div>

      <div className="space-y-3">
        {members.map((m, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 border border-orange-50 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center text-3xl">
                {m.emoji}
              </div>
              <div className="flex-1">
                <p className="font-bold text-slate-800 text-lg">{m.name}</p>
                <p className="text-sm text-slate-400">{m.role}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`inline-block w-2 h-2 rounded-full ${m.status === 'Active' ? 'bg-green-400' : 'bg-amber-400'}`} />
                  <span className="text-xs text-slate-500">{m.status}</span>
                </div>
              </div>
              <button className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-500 hover:bg-green-100 transition-colors">
                <Phone size={22} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full bg-gradient-to-r from-orange-500 to-rose-500 text-white text-lg font-bold py-4 rounded-2xl shadow-lg shadow-orange-200 active:scale-95 transition-transform">
        + Tambah Ahli / Add Member
      </button>
    </div>
  )
}

function AIScreen() {
  const [messages] = useState([
    { from: 'ai', text: 'Hai Mak Cik! 👋 Saya pembantu digital anda. Nak tanya apa-apa?' },
    { from: 'user', text: 'Macam mana nak bayar kedai?' },
    { from: 'ai', text: 'Senang je! Tekan butang "Scan & Pay" kat Home, then scan QR code kedai tu. Confirm amount, tekan Pay. Siap! ✅' },
  ])

  const suggestions = [
    'Macam mana nak top up?',
    'Check my balance',
    'Tolong cari kedai nearby',
    'Apa tu Trust Score?',
  ]

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-violet-500 to-purple-500 rounded-3xl p-6 text-white">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-3xl">🤖</div>
          <div>
            <h2 className="text-2xl font-bold">AI Helper</h2>
            <p className="text-violet-100">Saya sedia membantu!</p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl px-5 py-3 text-base ${
              msg.from === 'user'
                ? 'bg-orange-500 text-white rounded-br-sm'
                : 'bg-white border border-slate-100 text-slate-700 rounded-bl-sm shadow-sm'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <div>
        <p className="text-sm text-slate-400 font-semibold mb-2 px-1">Quick Questions:</p>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((s, i) => (
            <button key={i} className="bg-white border border-orange-200 text-orange-600 rounded-full px-4 py-2 text-sm font-medium hover:bg-orange-50 transition-colors">
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="fixed bottom-20 left-4 right-4 max-w-md mx-auto">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Taip soalan di sini..."
            className="flex-1 bg-white border-2 border-orange-200 rounded-2xl px-5 py-4 text-lg focus:outline-none focus:border-orange-400"
          />
          <button className="bg-orange-500 text-white rounded-2xl px-5 shadow-lg">
            <Send size={22} />
          </button>
        </div>
      </div>
    </div>
  )
}

function StoresScreen() {
  const stores = [
    { name: 'Kedai Runcit Ah Kow', distance: '200m', type: 'Grocery', accepts: 'Payment, Top-up' },
    { name: '7-Eleven SS15', distance: '350m', type: 'Convenience', accepts: 'Payment' },
    { name: 'Restoran Nasi Kandar Pelita', distance: '500m', type: 'Restaurant', accepts: 'Payment' },
    { name: 'Pos Malaysia Subang', distance: '800m', type: 'Post Office', accepts: 'Payment, Bills' },
    { name: 'Klinik Dr. Tan', distance: '1.2km', type: 'Clinic', accepts: 'Payment' },
  ]

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-teal-500 to-emerald-500 rounded-3xl p-6 text-white">
        <h2 className="text-2xl font-bold mb-1">Kedai Berhampiran</h2>
        <p className="text-teal-100">Partner stores near you</p>
        <div className="flex items-center gap-2 mt-3">
          <MapPin size={18} />
          <span className="text-sm">Subang Jaya, Selangor</span>
        </div>
      </div>

      <div className="bg-emerald-50 rounded-2xl h-44 flex items-center justify-center border border-emerald-100">
        <div className="text-center">
          <MapPin size={40} className="text-emerald-400 mx-auto mb-2" />
          <p className="text-slate-400 font-medium">Map View</p>
          <p className="text-xs text-slate-300">Interactive map would appear here</p>
        </div>
      </div>

      <div className="space-y-3">
        {stores.map((store, i) => (
          <button key={i} className="w-full bg-white rounded-2xl p-4 flex items-center gap-4 border border-orange-50 shadow-sm text-left hover:shadow-md transition-all">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <Store size={22} className="text-orange-500" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-slate-700 truncate">{store.name}</p>
              <p className="text-sm text-slate-400">{store.type} · {store.accepts}</p>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="font-bold text-orange-500">{store.distance}</p>
              <ChevronRight size={18} className="text-slate-300 ml-auto" />
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

function ProfileScreen() {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-orange-500 to-rose-500 rounded-3xl p-6 text-white text-center">
        <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center text-5xl mx-auto mb-3">
          👵
        </div>
        <h2 className="text-2xl font-bold">{USER_NAME}</h2>
        <p className="text-orange-100">Member since 2024</p>
      </div>

      <div className="space-y-2">
        {[
          { label: 'Maklumat Peribadi / Personal Info', icon: User },
          { label: 'Skor Kepercayaan / Trust Score', icon: Star },
          { label: 'Support Circle', icon: Heart },
          { label: 'Notifications / Pemberitahuan', icon: Bell },
          { label: 'Keselamatan / Security', icon: ShieldCheck },
        ].map((item, i) => (
          <button key={i} className="w-full bg-white rounded-2xl p-4 flex items-center gap-4 border border-orange-50 shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-orange-500">
              <item.icon size={22} />
            </div>
            <span className="flex-1 text-left font-semibold text-slate-700">{item.label}</span>
            <ChevronRight size={20} className="text-slate-300" />
          </button>
        ))}
      </div>
    </div>
  )
}

export default function Design1() {
  const [active, setActive] = useState('home')

  const screens: Record<string, React.ReactNode> = {
    home: <HomeScreen />,
    circle: <CircleScreen />,
    ai: <AIScreen />,
    stores: <StoresScreen />,
    profile: <ProfileScreen />,
  }

  return (
    <div className="min-h-screen bg-orange-50/50">
      <div className="max-w-md mx-auto px-4 pt-4 pb-24">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-4">
          <Link to="/" className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm text-slate-400 hover:text-orange-500 transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <span className="text-xs font-bold text-orange-400 bg-orange-100 px-3 py-1 rounded-full">CONCEPT 1 — WARM & COMMUNITY</span>
          <button className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm text-slate-400 relative">
            <Bell size={20} />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white font-bold flex items-center justify-center">3</span>
          </button>
        </div>

        {screens[active]}
      </div>
      <BottomNav active={active} setActive={setActive} />
    </div>
  )
}
