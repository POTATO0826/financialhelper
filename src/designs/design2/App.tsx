import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  QrCode, Send, Wallet, Clock, CreditCard, BarChart3,
  MessageCircle, MapPin, ChevronRight, Home, User, Bell, Settings,
  Star, TrendingUp, ArrowUpRight, ArrowDownLeft, Shield,
  Search, ArrowLeft, Eye, EyeOff, Plus, Zap
} from 'lucide-react'

const BALANCE = 1247.50
const CREDIT_LIMIT = 500.00
const CREDIT_USED = 150.00

function BottomNav({ active, setActive }: { active: string; setActive: (s: string) => void }) {
  const items = [
    { id: 'home', icon: Home, label: 'Dashboard' },
    { id: 'credit', icon: CreditCard, label: 'Credit' },
    { id: 'scan', icon: QrCode, label: 'Scan' },
    { id: 'activity', icon: BarChart3, label: 'Activity' },
    { id: 'more', icon: Settings, label: 'More' },
  ]
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-100 z-50">
      <div className="max-w-md mx-auto flex justify-around px-2 py-1">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className={`flex flex-col items-center py-2 px-3 rounded-xl transition-all min-w-[60px] ${
              item.id === 'scan'
                ? 'relative -mt-5'
                : active === item.id
                ? 'text-blue-600'
                : 'text-slate-400 hover:text-blue-500'
            }`}
          >
            {item.id === 'scan' ? (
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-300">
                <item.icon size={26} className="text-white" />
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

function DashboardScreen() {
  const [showBalance, setShowBalance] = useState(true)

  const quickActions = [
    { icon: QrCode, label: 'Pay', color: 'text-blue-600', bg: 'bg-blue-50' },
    { icon: Send, label: 'Send', color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { icon: Wallet, label: 'Top Up', color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { icon: Clock, label: 'History', color: 'text-slate-600', bg: 'bg-slate-50' },
  ]

  const transactions = [
    { name: 'Petronas KLCC', amount: -45.00, time: '2:30 PM', type: 'out', category: 'Fuel' },
    { name: 'Received from Farid', amount: 200.00, time: '10:00 AM', type: 'in', category: 'Transfer' },
    { name: 'Mydin Subang', amount: -87.30, time: 'Yesterday', type: 'out', category: 'Groceries' },
    { name: 'Credit Repayment', amount: -50.00, time: 'Yesterday', type: 'out', category: 'Payment' },
  ]

  return (
    <div className="space-y-5">
      {/* Balance Cards */}
      <div className="space-y-3">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-5 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/10 rounded-full -mr-10 -mt-10" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-500/10 rounded-full -ml-10 -mb-10" />
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                  <Wallet size={16} />
                </div>
                <span className="text-sm text-slate-300 font-medium">Main Wallet</span>
              </div>
              <button onClick={() => setShowBalance(!showBalance)} className="text-slate-400 hover:text-white transition-colors">
                {showBalance ? <Eye size={18} /> : <EyeOff size={18} />}
              </button>
            </div>
            <p className="text-sm text-slate-400">Available Balance</p>
            <p className="text-4xl font-extrabold tracking-tight mt-1">
              {showBalance ? `RM ${BALANCE.toFixed(2)}` : 'RM ••••••'}
            </p>
            <div className="flex gap-2 mt-4">
              <button className="flex items-center gap-1 bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors">
                <Plus size={16} /> Top Up
              </button>
              <button className="flex items-center gap-1 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors">
                <Send size={16} /> Transfer
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-4 gap-3">
        {quickActions.map((action) => (
          <button key={action.label} className="flex flex-col items-center gap-2 py-3">
            <div className={`w-14 h-14 ${action.bg} rounded-2xl flex items-center justify-center ${action.color}`}>
              <action.icon size={24} />
            </div>
            <span className="text-xs font-semibold text-slate-600">{action.label}</span>
          </button>
        ))}
      </div>

      {/* Trust Score Card */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-4 border border-blue-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-blue-500 rounded-xl flex items-center justify-center">
              <Shield size={20} className="text-white" />
            </div>
            <div>
              <p className="font-bold text-slate-700">Trust Score</p>
              <p className="text-sm text-blue-500">Good standing</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-3xl font-extrabold text-blue-600">82</p>
            <p className="text-xs text-emerald-500 font-semibold flex items-center gap-0.5">
              <TrendingUp size={12} /> +3 this month
            </p>
          </div>
        </div>
      </div>

      {/* Credit Card */}
      <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <CreditCard size={18} className="text-indigo-500" />
            <span className="font-bold text-slate-700">Smart Credit</span>
          </div>
          <button className="text-sm text-blue-500 font-semibold">Manage →</button>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm text-slate-400">Used / Limit</p>
            <p className="text-xl font-bold text-slate-800">RM {CREDIT_USED.toFixed(0)} <span className="text-sm text-slate-400 font-normal">/ RM {CREDIT_LIMIT.toFixed(0)}</span></p>
          </div>
          <div className="w-14 h-14 relative">
            <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
              <circle cx="28" cy="28" r="24" fill="none" stroke="#e2e8f0" strokeWidth="4" />
              <circle cx="28" cy="28" r="24" fill="none" stroke="#6366f1" strokeWidth="4"
                strokeDasharray={`${(CREDIT_USED / CREDIT_LIMIT) * 150.8} 150.8`} strokeLinecap="round" />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-indigo-600">
              {Math.round((CREDIT_USED / CREDIT_LIMIT) * 100)}%
            </span>
          </div>
        </div>
      </div>

      {/* Transactions */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-slate-700">Recent Activity</h3>
          <button className="text-sm text-blue-500 font-semibold">View All</button>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm divide-y divide-slate-50">
          {transactions.map((tx, i) => (
            <div key={i} className="flex items-center gap-3 p-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                tx.type === 'in' ? 'bg-emerald-50 text-emerald-500' : 'bg-slate-50 text-slate-400'
              }`}>
                {tx.type === 'in' ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-700 text-sm truncate">{tx.name}</p>
                <p className="text-xs text-slate-400">{tx.time} · {tx.category}</p>
              </div>
              <p className={`font-bold text-sm ${tx.type === 'in' ? 'text-emerald-500' : 'text-slate-700'}`}>
                {tx.type === 'in' ? '+' : '-'}RM {Math.abs(tx.amount).toFixed(2)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function CreditScreen() {
  const history = [
    { month: 'March', paid: 150, onTime: true },
    { month: 'February', paid: 100, onTime: true },
    { month: 'January', paid: 200, onTime: true },
    { month: 'December', paid: 75, onTime: false },
  ]

  return (
    <div className="space-y-5">
      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white">
        <p className="text-indigo-200 text-sm font-medium">Smart Credit Line</p>
        <p className="text-4xl font-extrabold mt-2">RM {CREDIT_LIMIT.toFixed(0)}</p>
        <p className="text-indigo-200 mt-1">Available: RM {(CREDIT_LIMIT - CREDIT_USED).toFixed(0)}</p>
        <div className="mt-4 bg-white/20 rounded-full h-3">
          <div className="bg-white h-3 rounded-full" style={{ width: `${(CREDIT_USED / CREDIT_LIMIT) * 100}%` }} />
        </div>
        <div className="flex justify-between mt-2 text-sm text-indigo-200">
          <span>RM {CREDIT_USED.toFixed(0)} used</span>
          <span>RM {CREDIT_LIMIT.toFixed(0)} limit</span>
        </div>
      </div>

      <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100">
        <div className="flex items-center gap-2">
          <Zap size={18} className="text-emerald-600" />
          <p className="text-emerald-700 font-semibold">Good news! Your credit limit may increase next month based on your repayment record.</p>
        </div>
      </div>

      <div>
        <h3 className="font-bold text-slate-700 mb-3">Repayment History</h3>
        <div className="space-y-2">
          {history.map((h, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 flex items-center gap-3 border border-slate-100">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                h.onTime ? 'bg-emerald-50 text-emerald-500' : 'bg-amber-50 text-amber-500'
              }`}>
                {h.onTime ? <Star size={18} /> : <Clock size={18} />}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-slate-700">{h.month}</p>
                <p className="text-sm text-slate-400">{h.onTime ? 'Paid on time ✓' : 'Late payment'}</p>
              </div>
              <p className="font-bold text-slate-700">RM {h.paid}</p>
            </div>
          ))}
        </div>
      </div>

      <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-2xl text-lg hover:bg-indigo-700 transition-colors">
        Make Repayment
      </button>
    </div>
  )
}

function ActivityScreen() {
  const weeklyData = [40, 65, 30, 80, 55, 90, 45]
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const maxVal = Math.max(...weeklyData)

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
        <h3 className="font-bold text-slate-700 mb-1">Weekly Spending</h3>
        <p className="text-sm text-slate-400 mb-4">Total: RM 405.00 this week</p>
        <div className="flex items-end justify-between gap-2 h-32">
          {weeklyData.map((val, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div
                className="w-full bg-gradient-to-t from-blue-500 to-indigo-400 rounded-lg min-h-[8px] transition-all"
                style={{ height: `${(val / maxVal) * 100}%` }}
              />
              <span className="text-[11px] text-slate-400 font-medium">{days[i]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white rounded-2xl p-4 border border-slate-100">
          <p className="text-sm text-slate-400">Income</p>
          <p className="text-xl font-bold text-emerald-500">+RM 850</p>
          <p className="text-xs text-emerald-500 mt-1">This month</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-100">
          <p className="text-sm text-slate-400">Spending</p>
          <p className="text-xl font-bold text-slate-700">-RM 623</p>
          <p className="text-xs text-slate-400 mt-1">This month</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 border border-slate-100">
        <h3 className="font-bold text-slate-700 mb-3">Top Categories</h3>
        {[
          { name: 'Groceries', amount: 245, pct: 39, color: 'bg-blue-500' },
          { name: 'Transport', amount: 178, pct: 29, color: 'bg-indigo-500' },
          { name: 'Healthcare', amount: 120, pct: 19, color: 'bg-emerald-500' },
          { name: 'Others', amount: 80, pct: 13, color: 'bg-slate-400' },
        ].map((cat, i) => (
          <div key={i} className="mb-3 last:mb-0">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-medium text-slate-600">{cat.name}</span>
              <span className="text-sm font-bold text-slate-700">RM {cat.amount}</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2">
              <div className={`${cat.color} h-2 rounded-full`} style={{ width: `${cat.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function MoreScreen() {
  const items = [
    { icon: User, label: 'Profile / Profil', desc: 'Personal information' },
    { icon: Shield, label: 'Support Circle', desc: 'Manage trusted contacts' },
    { icon: MessageCircle, label: 'AI Assistant', desc: 'Get help anytime' },
    { icon: MapPin, label: 'Nearby Stores', desc: 'Find partner merchants' },
    { icon: Bell, label: 'Notifications', desc: 'Alerts & updates' },
    { icon: Settings, label: 'Settings', desc: 'App preferences' },
  ]

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-3xl text-white font-bold">
            R
          </div>
          <div>
            <p className="font-bold text-slate-800 text-lg">Mak Cik Rosnah</p>
            <p className="text-sm text-slate-400">Member since 2024</p>
            <div className="flex items-center gap-1 mt-1">
              <Star size={14} className="text-amber-400 fill-amber-400" />
              <span className="text-sm font-semibold text-slate-600">Trust Score: 82</span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        {items.map((item, i) => (
          <button key={i} className="w-full bg-white rounded-2xl p-4 flex items-center gap-4 border border-slate-100 hover:border-blue-200 hover:shadow-sm transition-all">
            <div className="w-11 h-11 bg-slate-50 rounded-xl flex items-center justify-center text-slate-500">
              <item.icon size={20} />
            </div>
            <div className="flex-1 text-left">
              <p className="font-semibold text-slate-700">{item.label}</p>
              <p className="text-xs text-slate-400">{item.desc}</p>
            </div>
            <ChevronRight size={18} className="text-slate-300" />
          </button>
        ))}
      </div>
    </div>
  )
}

export default function Design2() {
  const [active, setActive] = useState('home')

  const screens: Record<string, React.ReactNode> = {
    home: <DashboardScreen />,
    credit: <CreditScreen />,
    scan: <DashboardScreen />,
    activity: <ActivityScreen />,
    more: <MoreScreen />,
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-md mx-auto px-4 pt-4 pb-24">
        <div className="flex items-center justify-between mb-5">
          <Link to="/" className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm text-slate-400 hover:text-blue-500 transition-colors border border-slate-100">
            <ArrowLeft size={20} />
          </Link>
          <span className="text-[11px] font-bold text-blue-500 bg-blue-50 px-3 py-1 rounded-full tracking-wide">CONCEPT 2 — MODERN FINTECH</span>
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm text-slate-400 border border-slate-100">
              <Search size={18} />
            </button>
            <button className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm text-slate-400 border border-slate-100 relative">
              <Bell size={18} />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white font-bold flex items-center justify-center">2</span>
            </button>
          </div>
        </div>

        {screens[active]}
      </div>
      <BottomNav active={active} setActive={setActive} />
    </div>
  )
}
