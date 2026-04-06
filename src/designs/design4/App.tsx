import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  QrCode, Send, Wallet, Clock, Heart,
  MessageCircle, MapPin, Home, User, ArrowLeft, Bell,
  Mic, Star, Store, ChevronRight, Sparkles, Shield,
  CreditCard, Volume2, Bot, Eye, EyeOff, Phone
} from 'lucide-react'

const BALANCE = 1247.50

function BottomNav({ active, setActive }: { active: string; setActive: (s: string) => void }) {
  const items = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'wallet', icon: Wallet, label: 'Wallet' },
    { id: 'ai', icon: Sparkles, label: 'Ask AI' },
    { id: 'circle', icon: Heart, label: 'Circle' },
    { id: 'profile', icon: User, label: 'Profile' },
  ]
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-violet-100 z-50">
      <div className="max-w-md mx-auto flex justify-around px-2 py-1">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className={`flex flex-col items-center py-2 px-3 rounded-xl transition-all min-w-[60px] ${
              item.id === 'ai'
                ? 'relative -mt-5'
                : active === item.id
                ? 'text-violet-600'
                : 'text-slate-400'
            }`}
          >
            {item.id === 'ai' ? (
              <div className="w-16 h-16 bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-500 rounded-full flex items-center justify-center shadow-lg shadow-purple-300 animate-pulse">
                <item.icon size={28} className="text-white" />
              </div>
            ) : (
              <>
                <item.icon size={22} strokeWidth={active === item.id ? 2.5 : 1.8} />
                <span className="text-[11px] font-semibold mt-1">{item.label}</span>
              </>
            )}
          </button>
        ))}
      </div>
    </nav>
  )
}

function HomeScreen({ setActive }: { setActive: (s: string) => void }) {
  const [showBalance, setShowBalance] = useState(true)

  return (
    <div className="space-y-5">
      {/* AI Greeting Card */}
      <div className="bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 rounded-3xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-8 -mt-8" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full -ml-6 -mb-6" />
        <div className="relative">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
              <Bot size={24} />
            </div>
            <div>
              <p className="text-violet-200 text-sm">Your AI Assistant says...</p>
              <p className="text-xl font-bold">Good morning, Mak Cik! ☀️</p>
            </div>
          </div>
          <div className="bg-white/15 rounded-2xl p-4">
            <p className="text-base leading-relaxed">
              "You have <strong>RM 1,247.50</strong> in your wallet. Your Trust Score went up by 3 points this month! 🎉
              Would you like me to help you with anything today?"
            </p>
          </div>
          <button
            onClick={() => setActive('ai')}
            className="mt-4 w-full bg-white/20 hover:bg-white/30 transition-colors rounded-xl py-3 text-lg font-bold flex items-center justify-center gap-2"
          >
            <Sparkles size={20} /> Talk to AI Assistant
          </button>
        </div>
      </div>

      {/* Quick Actions - Suggested by AI */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Sparkles size={16} className="text-violet-500" />
          <h3 className="text-sm font-bold text-violet-500">AI SUGGESTED FOR YOU</h3>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: QrCode, label: 'Scan & Pay', gradient: 'from-violet-500 to-purple-500', desc: 'Bayar di kedai' },
            { icon: Send, label: 'Send Money', gradient: 'from-fuchsia-500 to-pink-500', desc: 'Hantar duit' },
            { icon: Wallet, label: 'Top Up', gradient: 'from-amber-500 to-orange-500', desc: 'Tambah baki' },
            { icon: Clock, label: 'History', gradient: 'from-slate-500 to-slate-600', desc: 'Sejarah bayaran' },
          ].map((a, i) => (
            <button key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-violet-50 hover:shadow-md transition-all active:scale-95 text-left">
              <div className={`w-12 h-12 bg-gradient-to-br ${a.gradient} rounded-xl flex items-center justify-center mb-2`}>
                <a.icon size={24} className="text-white" />
              </div>
              <p className="font-bold text-slate-800">{a.label}</p>
              <p className="text-sm text-slate-400">{a.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Balance */}
      <div className="bg-white rounded-2xl p-5 border border-violet-100 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-slate-400 font-medium">Wallet Balance</span>
          <button onClick={() => setShowBalance(!showBalance)} className="text-slate-400">
            {showBalance ? <Eye size={18} /> : <EyeOff size={18} />}
          </button>
        </div>
        <p className="text-3xl font-extrabold text-slate-800">
          {showBalance ? `RM ${BALANCE.toFixed(2)}` : 'RM ••••••'}
        </p>
        <div className="flex gap-2 mt-3">
          <button className="flex-1 bg-violet-600 text-white font-bold py-3 rounded-xl text-sm">Top Up</button>
          <button className="flex-1 bg-violet-100 text-violet-600 font-bold py-3 rounded-xl text-sm">Transfer</button>
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-gradient-to-r from-violet-50 to-fuchsia-50 rounded-2xl p-4 border border-violet-100">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-violet-500 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
            <Sparkles size={18} className="text-white" />
          </div>
          <div>
            <p className="font-bold text-violet-700 text-sm">AI Insight</p>
            <p className="text-sm text-slate-600 mt-1">
              "You spent 15% less on groceries this week compared to last week. Great saving, Mak Cik! 💪"
            </p>
          </div>
        </div>
      </div>

      {/* Trust & Credit */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white rounded-2xl p-4 border border-violet-50 shadow-sm">
          <Star size={20} className="text-amber-400 mb-2" />
          <p className="text-sm text-slate-400">Trust Score</p>
          <p className="text-2xl font-extrabold text-slate-800">82</p>
          <p className="text-xs text-emerald-500 font-semibold">+3 this month</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-violet-50 shadow-sm">
          <CreditCard size={20} className="text-violet-400 mb-2" />
          <p className="text-sm text-slate-400">Credit Available</p>
          <p className="text-2xl font-extrabold text-slate-800">RM 350</p>
          <p className="text-xs text-slate-400">of RM 500</p>
        </div>
      </div>
    </div>
  )
}

function AIScreen() {
  const [messages] = useState([
    { from: 'ai', text: 'Hai Mak Cik Rosnah! 🌸 Saya AI assistant anda. Boleh tanya apa-apa — saya faham Bahasa Melayu, English, dan campur-campur pun boleh!' },
    { from: 'user', text: 'Nak bayar kat kedai macam mana eh?' },
    { from: 'ai', text: 'Senang sangat! Jom saya guide step by step:\n\n👆 Step 1: Tekan butang "Scan & Pay"\n📸 Step 2: Arahkan camera phone ke QR code kedai\n💰 Step 3: Masukkan amount\n✅ Step 4: Tekan CONFIRM\n\nSiap! Senang kan? Nak saya bukakan Scan & Pay sekarang?' },
    { from: 'user', text: 'Ok boleh!' },
    { from: 'ai', text: 'Alright! Opening Scan & Pay for you... 📱\n\nKalau ada apa-apa masalah, just ask me ya! Saya sentiasa ready membantu. 😊' },
  ])

  return (
    <div className="space-y-4">
      {/* AI Header */}
      <div className="bg-gradient-to-br from-violet-600 to-purple-700 rounded-3xl p-5 text-white">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
            <Bot size={28} />
          </div>
          <div>
            <h2 className="text-2xl font-bold">AI Assistant</h2>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-sm text-violet-200">Online & ready to help</span>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="space-y-3">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.from === 'ai' && (
              <div className="w-8 h-8 bg-violet-100 rounded-lg flex items-center justify-center mr-2 mt-1 flex-shrink-0">
                <Bot size={16} className="text-violet-500" />
              </div>
            )}
            <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
              msg.from === 'user'
                ? 'bg-violet-600 text-white rounded-br-sm'
                : 'bg-white border border-violet-100 text-slate-700 rounded-bl-sm shadow-sm'
            }`}>
              <p className="whitespace-pre-line text-[15px] leading-relaxed">{msg.text}</p>
              {msg.from === 'ai' && (
                <button className="mt-2 flex items-center gap-1 text-xs text-violet-400 font-semibold hover:text-violet-600">
                  <Volume2 size={14} /> Listen
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Suggestion Chips */}
      <div className="flex flex-wrap gap-2">
        {[
          'Check balance',
          'Pay at store',
          'Send to Farid',
          'My trust score',
          'Find nearby kedai',
          'Help me top up',
        ].map((s, i) => (
          <button key={i} className="bg-violet-50 border border-violet-200 text-violet-600 text-sm font-medium rounded-full px-4 py-2 hover:bg-violet-100 transition-colors">
            {s}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="fixed bottom-20 left-4 right-4 max-w-md mx-auto">
        <div className="flex gap-2">
          <button className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center text-violet-500 flex-shrink-0">
            <Mic size={22} />
          </button>
          <input
            type="text"
            placeholder="Ask me anything..."
            className="flex-1 bg-white border-2 border-violet-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-violet-400 shadow-sm"
          />
          <button className="bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-xl px-5 shadow-lg shadow-violet-200">
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

function WalletScreen() {
  const [showBalance, setShowBalance] = useState(true)

  const transactions = [
    { name: 'Kedai Runcit Ah Kow', amount: -12.50, time: 'Today, 2:30 PM', icon: Store },
    { name: 'From Anak — Farid', amount: 200.00, time: 'Today, 10:00 AM', icon: Heart },
    { name: 'Clinic Kesihatan', amount: -45.00, time: 'Yesterday', icon: Shield },
    { name: 'Credit Repayment', amount: -50.00, time: 'Yesterday', icon: CreditCard },
    { name: 'Top Up (Maybank)', amount: 500.00, time: 'Mon', icon: Wallet },
  ]

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl p-5 border border-violet-100 shadow-sm">
        <div className="flex items-center justify-between mb-1">
          <span className="text-slate-400 font-medium">Total Balance</span>
          <button onClick={() => setShowBalance(!showBalance)} className="text-slate-400">
            {showBalance ? <Eye size={18} /> : <EyeOff size={18} />}
          </button>
        </div>
        <p className="text-4xl font-extrabold text-slate-800">
          {showBalance ? `RM ${BALANCE.toFixed(2)}` : 'RM ••••••'}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          { icon: QrCode, label: 'Pay', color: 'bg-violet-500' },
          { icon: Send, label: 'Send', color: 'bg-fuchsia-500' },
          { icon: Wallet, label: 'Top Up', color: 'bg-amber-500' },
        ].map((a, i) => (
          <button key={i} className="bg-white rounded-xl py-4 flex flex-col items-center gap-2 border border-violet-50 shadow-sm active:scale-95 transition-transform">
            <div className={`w-12 h-12 ${a.color} rounded-xl flex items-center justify-center`}>
              <a.icon size={22} className="text-white" />
            </div>
            <span className="text-sm font-bold text-slate-700">{a.label}</span>
          </button>
        ))}
      </div>

      <div>
        <h3 className="font-bold text-slate-700 mb-3">All Transactions</h3>
        <div className="space-y-2">
          {transactions.map((tx, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 flex items-center gap-3 border border-slate-100 shadow-sm">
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
    </div>
  )
}

function CircleScreen() {
  const members = [
    { name: 'Farid (Anak)', role: 'Guarantor', emoji: '👨', online: true },
    { name: 'Siti (Cucu)', role: 'Helper', emoji: '👧', online: true },
    { name: 'Pak Ali (Jiran)', role: 'Community', emoji: '👴', online: false },
  ]

  return (
    <div className="space-y-5">
      <div className="bg-gradient-to-br from-pink-500 to-rose-500 rounded-3xl p-6 text-white">
        <h2 className="text-2xl font-bold mb-1">Support Circle</h2>
        <p className="text-pink-200">Your trusted support network</p>
      </div>

      <div className="bg-violet-50 rounded-2xl p-4 border border-violet-100">
        <div className="flex items-start gap-3">
          <Bot size={20} className="text-violet-500 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-violet-700">
            <strong>AI Tip:</strong> Your support circle members can help approve large transactions, assist with app navigation, and provide guarantor support for your credit line.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {members.map((m, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-pink-100 rounded-2xl flex items-center justify-center text-3xl relative">
                {m.emoji}
                <span className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${m.online ? 'bg-emerald-400' : 'bg-slate-300'}`} />
              </div>
              <div className="flex-1">
                <p className="text-lg font-bold text-slate-800">{m.name}</p>
                <p className="text-sm text-slate-400">{m.role}</p>
              </div>
            </div>
            <div className="flex gap-2 mt-3">
              <button className="flex-1 bg-pink-50 text-pink-600 font-semibold py-2.5 rounded-xl text-sm flex items-center justify-center gap-1">
                <Phone size={16} /> Call
              </button>
              <button className="flex-1 bg-violet-50 text-violet-600 font-semibold py-2.5 rounded-xl text-sm flex items-center justify-center gap-1">
                <MessageCircle size={16} /> Chat
              </button>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold py-4 rounded-2xl shadow-lg">
        + Invite to Circle
      </button>
    </div>
  )
}

function ProfileScreen() {
  return (
    <div className="space-y-5">
      <div className="bg-gradient-to-br from-violet-600 to-purple-600 rounded-3xl p-6 text-white text-center">
        <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-4xl mx-auto mb-3">👵</div>
        <h2 className="text-2xl font-bold">Mak Cik Rosnah</h2>
        <p className="text-violet-200">Member since 2024</p>
        <div className="flex items-center justify-center gap-2 mt-2">
          <Star size={16} className="text-amber-400" />
          <span className="font-semibold">Trust Score: 82</span>
        </div>
      </div>

      <div className="space-y-2">
        {[
          { label: 'Personal Info', icon: User },
          { label: 'Trust & Credit', icon: Shield },
          { label: 'Nearby Stores', icon: MapPin },
          { label: 'Notifications', icon: Bell },
          { label: 'AI Preferences', icon: Sparkles },
        ].map((item, i) => (
          <button key={i} className="w-full bg-white rounded-2xl p-4 flex items-center gap-3 border border-slate-100 hover:border-violet-200 transition-all">
            <div className="w-10 h-10 bg-violet-50 rounded-xl flex items-center justify-center text-violet-500">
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

export default function Design4() {
  const [active, setActive] = useState('home')

  const screens: Record<string, React.ReactNode> = {
    home: <HomeScreen setActive={setActive} />,
    wallet: <WalletScreen />,
    ai: <AIScreen />,
    circle: <CircleScreen />,
    profile: <ProfileScreen />,
  }

  return (
    <div className="min-h-screen bg-violet-50/50">
      <div className="max-w-md mx-auto px-4 pt-4 pb-24">
        <div className="flex items-center justify-between mb-4">
          <Link to="/" className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm text-slate-400 hover:text-violet-500 transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <span className="text-[11px] font-bold text-violet-500 bg-violet-100 px-3 py-1 rounded-full tracking-wide">CONCEPT 4 — AI-FIRST</span>
          <button className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm text-slate-400 relative">
            <Bell size={18} />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-fuchsia-500 rounded-full text-[10px] text-white font-bold flex items-center justify-center">5</span>
          </button>
        </div>
        {screens[active]}
      </div>
      <BottomNav active={active} setActive={setActive} />
    </div>
  )
}
