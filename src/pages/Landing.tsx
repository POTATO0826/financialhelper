import { Link } from 'react-router-dom'

const designs = [
  {
    id: 1,
    title: 'Warm & Community',
    subtitle: 'Family-focused, warm tones, community-driven',
    gradient: 'from-orange-400 to-rose-500',
    bg: 'bg-orange-50',
    emoji: '🏠',
  },
  {
    id: 2,
    title: 'Modern Fintech',
    subtitle: 'Clean dashboard, card-based, professional',
    gradient: 'from-blue-500 to-indigo-600',
    bg: 'bg-blue-50',
    emoji: '📊',
  },
  {
    id: 3,
    title: 'Accessibility-First',
    subtitle: 'Ultra-minimal, maximum contrast, huge targets',
    gradient: 'from-emerald-500 to-teal-600',
    bg: 'bg-emerald-50',
    emoji: '♿',
  },
  {
    id: 4,
    title: 'AI-First Guided',
    subtitle: 'Chat-centric, conversational, AI-driven',
    gradient: 'from-violet-500 to-purple-600',
    bg: 'bg-violet-50',
    emoji: '🤖',
  },
  {
    id: 5,
    title: 'Trust Ecosystem',
    subtitle: 'Support network, trust circles, ecosystem view',
    gradient: 'from-amber-500 to-yellow-500',
    bg: 'bg-amber-50',
    emoji: '🤝',
  },
]

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            Touch 'n Go FinHack 2025
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-4 tracking-tight">
            TouchPay <span className="text-blue-600">Senior</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Digital payments made simple, accessible, and trustworthy for elderly users.
            Five unique design concepts for financial inclusion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {designs.map((d) => (
            <Link
              key={d.id}
              to={`/${d.id}`}
              className={`group relative overflow-hidden rounded-2xl ${d.bg} border border-white/50 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1`}
            >
              <div className={`h-36 bg-gradient-to-br ${d.gradient} flex items-center justify-center`}>
                <span className="text-6xl drop-shadow-lg">{d.emoji}</span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold text-slate-400">CONCEPT {d.id}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-1">{d.title}</h3>
                <p className="text-sm text-slate-500">{d.subtitle}</p>
                <div className="mt-4 flex items-center text-sm font-semibold text-blue-600 group-hover:gap-2 transition-all">
                  View Design <span className="ml-1 group-hover:ml-2 transition-all">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <p className="text-center text-sm text-slate-400 mt-16">
          Built for the Touch 'n Go eWallet FinHack Hackathon
        </p>
      </div>
    </div>
  )
}
