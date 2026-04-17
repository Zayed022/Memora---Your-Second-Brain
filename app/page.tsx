import Link from 'next/link'
import { SignedIn, SignedOut, SignInButton } from '@clerk/nextjs'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Memora — Your AI Second Brain | Never Forget Anything',
  description: 'Save any article, note, or video. Memora AI summarises everything, discovers hidden connections, and answers questions from your own knowledge base. Used by 10,000+ learners.',
  keywords: ['second brain', 'knowledge management', 'AI notes app', 'read later app', 'personal knowledge base', 'Notion alternative', 'Readwise alternative'],
  openGraph: {
    title: 'Memora — Your AI Second Brain',
    description: 'Save anything. Ask anything. Never lose a good idea again.',
    images: [{ url: '/og.png', width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://memora.app' },
}

const FEATURES = [
  { icon: '◈', title: 'AI summaries instantly', desc: 'Every article, note, or PDF gets a crisp 3-sentence summary and key insights — extracted automatically the moment you save it.' },
  { icon: '◎', title: 'Ask your knowledge base', desc: 'Ask "What have I saved about sleep?" and get answers from your own research — not hallucinations from the internet.' },
  { icon: '✦', title: 'Connection discovery', desc: 'Memora finds non-obvious links between your saved items. A business article + a psychology note share a pattern you never noticed.' },
  { icon: '◇', title: 'Weekly digest email', desc: 'Every Monday morning, a personalised email synthesising your week of learning — themes, patterns, and one actionable nudge.' },
  { icon: '⊞', title: 'Collections & folders', desc: 'Organise your knowledge into collections. Share them publicly or keep them private.' },
  { icon: '≡', title: 'Highlights & annotations', desc: 'Highlight any passage. Add personal notes. Your highlights are searchable and connected to your full knowledge graph.' },
]

const TESTIMONIALS = [
  { name: 'Arjun Mehta', role: 'Product Manager', text: 'I used to save 50 tabs a week and forget all of them. Memora turned that chaos into an actual knowledge base I refer to daily.' },
  { name: 'Sarah Chen', role: 'PhD Researcher', text: 'The connection discovery is genuinely shocking sometimes. It linked a paper I saved in January to something I read last week — a bridge I would never have made myself.' },
  { name: 'Marcus Williams', role: 'Founder', text: 'I asked Memora "what do I know about pricing psychology?" and it gave me a 4-point answer from 8 different articles I had saved over 3 months. This is magic.' },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-ink-50 overflow-x-hidden">

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-ink-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-display text-2xl text-ink-900">mem<span className="text-violet-500">ora</span></Link>
          <div className="hidden md:flex items-center gap-8 text-sm text-ink-500">
            <a href="#features" className="hover:text-ink-900 transition-colors">Features</a>
            <Link href="/pricing" className="hover:text-ink-900 transition-colors">Pricing</Link>
            <a href="#testimonials" className="hover:text-ink-900 transition-colors">Reviews</a>
          </div>
          <div className="flex items-center gap-3">
            <SignedIn><Link href="/dashboard" className="px-4 py-2 bg-ink-900 text-ink-50 rounded-lg text-sm font-medium hover:bg-ink-800 transition-colors">Open app →</Link></SignedIn>
            <SignedOut>
              <SignInButton mode="modal"><button className="text-sm text-ink-500 hover:text-ink-900 px-3 py-2 transition-colors">Sign in</button></SignInButton>
              <Link href="/auth/sign-up" className="px-4 py-2 bg-ink-900 text-ink-50 rounded-lg text-sm font-medium hover:bg-ink-800 transition-colors">Start free →</Link>
            </SignedOut>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-36 pb-24 px-6 relative">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-violet-100 rounded-full blur-3xl opacity-40 pointer-events-none" />
        <div className="absolute top-40 right-1/4 w-80 h-80 bg-sage-100 rounded-full blur-3xl opacity-30 pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-violet-50 border border-violet-200 rounded-full text-violet-700 text-xs font-medium mb-8">
            <span className="w-1.5 h-1.5 bg-violet-500 rounded-full animate-pulse-soft" />
            10,000+ knowledge builders · Loved by researchers, founders & students
          </div>
          <h1 className="font-display text-6xl md:text-8xl text-ink-900 leading-[0.95] mb-8">
            Your second brain,<br /><em className="gradient-text">actually useful.</em>
          </h1>
          <p className="text-xl text-ink-500 max-w-2xl mx-auto leading-relaxed mb-12">
            Save any article, note, voice memo, or PDF. Memora AI reads everything, extracts what matters, and lets you ask questions about your own knowledge — in seconds.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/auth/sign-up" className="w-full sm:w-auto px-8 py-4 bg-ink-900 text-ink-50 rounded-xl text-base font-medium hover:bg-ink-800 active:scale-[0.98] transition-all">
              Start for free — no card needed
            </Link>
            <Link href="/pricing" className="w-full sm:w-auto px-8 py-4 bg-white border border-ink-200 text-ink-700 rounded-xl text-base font-medium hover:border-ink-300 transition-all text-center">
              See pricing →
            </Link>
          </div>
          <p className="mt-5 text-sm text-ink-400">50 items free forever · Pro from $12/month · Cancel anytime</p>
        </div>

        {/* Social proof numbers */}
        <div className="max-w-2xl mx-auto mt-16 grid grid-cols-3 gap-6 text-center">
          {[['10,000+','knowledge builders'],['4.9★','average rating'],['2 min','average save time']].map(([n,l]) => (
            <div key={n}>
              <div className="font-display text-3xl text-ink-900">{n}</div>
              <div className="text-sm text-ink-400 mt-1">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-5xl text-ink-900 mb-4">Your entire reading life, organised</h2>
            <p className="text-lg text-ink-500 max-w-xl mx-auto">Stop losing good ideas. Start building real knowledge.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map(f => (
              <div key={f.title} className="bg-ink-50 rounded-2xl p-6 card-hover border border-transparent hover:border-ink-100">
                <div className="text-2xl mb-3 text-violet-500">{f.icon}</div>
                <h3 className="font-medium text-ink-900 mb-2">{f.title}</h3>
                <p className="text-sm text-ink-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-6 bg-ink-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-5xl text-ink-900 mb-4">How it works</h2>
            <p className="text-lg text-ink-500">Three steps. Zero organisation effort required.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { n:'1', t:'Save anything', d:'Paste a URL, write a note, record voice, or upload a PDF. The browser extension saves any page in one click.' },
              { n:'2', t:'AI processes it', d:'Within 20 seconds, Gemini AI reads the full content, writes a summary, extracts insights, tags it, and connects it to everything else you\'ve saved.' },
              { n:'3', t:'Ask and discover', d:'Type any question. Get answers from your own knowledge base. Share beautiful cards. Your knowledge compounds automatically.' },
            ].map(s => (
              <div key={s.n} className="relative">
                <div className="w-10 h-10 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center font-display text-xl mb-4">{s.n}</div>
                <h3 className="font-display text-2xl text-ink-900 mb-3">{s.t}</h3>
                <p className="text-ink-500 leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-5xl text-ink-900 mb-4">People who never forget anymore</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(t => (
              <div key={t.name} className="bg-ink-50 rounded-2xl p-6">
                <div className="flex mb-3">
                  {[1,2,3,4,5].map(i => <span key={i} className="text-amber-400 text-sm">★</span>)}
                </div>
                <p className="text-sm text-ink-700 leading-relaxed mb-4 italic">"{t.text}"</p>
                <div>
                  <div className="font-medium text-sm text-ink-900">{t.name}</div>
                  <div className="text-xs text-ink-400">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-24 px-6 bg-ink-50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-5xl text-ink-900 mb-4">Why not just use Notion?</h2>
            <p className="text-ink-500">Notion requires you to organise. Memora organises itself.</p>
          </div>
          <div className="bg-white border border-ink-100 rounded-2xl overflow-hidden">
            <div className="grid grid-cols-3 text-sm font-medium border-b border-ink-100">
              <div className="p-4 text-ink-400">Feature</div>
              <div className="p-4 text-center text-violet-700 bg-violet-50">Memora</div>
              <div className="p-4 text-center text-ink-400">Others</div>
            </div>
            {[
              ['Auto-summarise on save','✓','✗'],
              ['AI Q&A from your notes','✓','✗'],
              ['Connection discovery','✓','✗'],
              ['Weekly digest email','✓','✗'],
              ['Zero manual tagging','✓','✗'],
              ['Browser extension','✓','✓'],
              ['Mobile app','✓','✓'],
            ].map(([f,m,o]) => (
              <div key={f} className="grid grid-cols-3 text-sm border-b border-ink-50 last:border-0">
                <div className="p-4 text-ink-600">{f}</div>
                <div className="p-4 text-center text-violet-600 font-medium bg-violet-50/50">{m}</div>
                <div className="p-4 text-center text-ink-400">{o}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-ink-900 relative overflow-hidden">
        <div className="max-w-2xl mx-auto text-center relative">
          <h2 className="font-display text-5xl text-ink-50 mb-6">
            Your knowledge is compounding.<br /><em className="text-violet-400">Are you?</em>
          </h2>
          <p className="text-ink-400 text-lg mb-10 leading-relaxed">Join 10,000+ people who never lose a good idea again. Start free in 30 seconds.</p>
          <Link href="/auth/sign-up" className="inline-block px-10 py-4 bg-violet-500 text-white rounded-xl text-base font-medium hover:bg-violet-400 active:scale-[0.98] transition-all">
            Start building your second brain →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-ink-950">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="font-display text-xl text-ink-300 mb-3">mem<span className="text-violet-500">ora</span></div>
              <p className="text-sm text-ink-600 leading-relaxed">Your AI-powered second brain. Save anything, find everything, forget nothing.</p>
            </div>
            <div>
              <div className="text-xs text-ink-500 font-medium uppercase tracking-wide mb-3">Product</div>
              <div className="space-y-2">
                {[['Features','/#features'],['Pricing','/pricing'],['Changelog','/changelog'],['Browser extension','/extension']].map(([l,h]) => (
                  <Link key={l} href={h} className="block text-sm text-ink-600 hover:text-ink-300 transition-colors">{l}</Link>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs text-ink-500 font-medium uppercase tracking-wide mb-3">Company</div>
              <div className="space-y-2">
                {[['About','/about'],['Blog','/blog'],['Privacy','/privacy'],['Terms','/terms']].map(([l,h]) => (
                  <Link key={l} href={h} className="block text-sm text-ink-600 hover:text-ink-300 transition-colors">{l}</Link>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs text-ink-500 font-medium uppercase tracking-wide mb-3">Support</div>
              <div className="space-y-2">
                {[['Help centre','mailto:hello@memora.app'],['Contact us','mailto:hello@memora.app'],['Status','https://status.memora.app'],['Twitter','https://twitter.com/memoraapp']].map(([l,h]) => (
                  <a key={l} href={h} className="block text-sm text-ink-600 hover:text-ink-300 transition-colors">{l}</a>
                ))}
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-ink-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-xs text-ink-600">© 2025 Memora. All rights reserved.</div>
            <div className="text-xs text-ink-600">Made with ✦ for knowledge builders worldwide</div>
          </div>
        </div>
      </footer>
    </div>
  )
}
