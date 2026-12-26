import { useEffect, useRef } from 'react'
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Support from './pages/Support';
import Footer from './components/Footer';
import ProductShowcase from './components/ProductShowcase';
import MascotOrbit from './components/MascotOrbit';

// ─── Particles ───────────────────────────────────────────────────────────────

function Particles() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = containerRef.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const N = 14
    const particles: HTMLDivElement[] = []

    for (let i = 0; i < N; i++) {
      const p = document.createElement('div')
      const dur = 14 + Math.random() * 16
      const delay = -Math.random() * dur
      const size = 2 + Math.random() * 3

      Object.assign(p.style, {
        position: 'absolute',
        bottom: '-10px',
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '50%',
        background: 'rgba(255, 253, 249, 0.9)',
        boxShadow: '0 0 6px rgba(214, 168, 122, 0.5)',
        opacity: '0',
        left: `${Math.random() * 100}vw`,
        willChange: 'transform, opacity',
        animation: `rise ${dur}s linear ${delay}s infinite`,
      })
      p.style.setProperty('--p-op', (0.35 + Math.random() * 0.4).toFixed(2))
      p.style.setProperty('--p-dx', `${(Math.random() * 60 - 30).toFixed(0)}px`)

      root.appendChild(p)
      particles.push(p)
    }

    return () => particles.forEach(p => p.remove())
  }, [])

  return <div ref={containerRef} className="absolute inset-0 pointer-events-none" style={{ zIndex: 3 }} />
}

// ─── Main App ────────────────────────────────────────────────────────────────

type AppRoute = 'home' | 'privacy' | 'terms' | 'support'

const ROUTE_META: Record<AppRoute, { title: string; description: string; canonical: string }> = {
  home: {
    title: 'ManifestDaily — Daily Affirmations, Calm Focus & Future-Self Vault',
    description:
      'ManifestDaily is a calm mindfulness app by Bepel for iOS and Android featuring daily affirmations, ambient focus sessions, sealed letters to your future self in the Vault, and gentle progress tracking.',
    canonical: 'https://manifestdaily.bepel.in/',
  },
  support: {
    title: 'Support — ManifestDaily',
    description:
      'Get help with ManifestDaily subscriptions, purchase restoration, daily reminder notifications, and on-device data storage.',
    canonical: 'https://manifestdaily.bepel.in/support',
  },
  privacy: {
    title: 'Privacy Policy — ManifestDaily',
    description:
      'Read the ManifestDaily Privacy Policy. Affirmations, Vault letters, streaks, and stats stay locally on your device with no personal data collection.',
    canonical: 'https://manifestdaily.bepel.in/privacy',
  },
  terms: {
    title: 'Terms of Service — ManifestDaily',
    description: 'Terms of Service for using the ManifestDaily mobile app by Bepel.',
    canonical: 'https://manifestdaily.bepel.in/terms',
  },
}

function useRoute(): AppRoute {
  const path = window.location.pathname;
  if (path === '/privacy') return 'privacy';
  if (path === '/terms') return 'terms';
  if (path === '/support') return 'support';
  return 'home';
}

export default function App() {
  const route = useRoute();

  // Keep per-route SEO title, description, and canonical link synced
  useEffect(() => {
    const meta = ROUTE_META[route]
    document.title = meta.title

    const descEl = document.querySelector('meta[name="description"]')
    if (descEl) descEl.setAttribute('content', meta.description)

    const canonicalEl = document.querySelector('link[rel="canonical"]')
    if (canonicalEl) canonicalEl.setAttribute('href', meta.canonical)
  }, [route])

  // Arm entrance animation once the clock is proven live
  useEffect(() => {
    const t0 = document.timeline.currentTime ?? 0
    requestAnimationFrame(() => {
      const t1 = document.timeline.currentTime ?? 0
      if (t1 > t0) document.documentElement.classList.add('ready')
    })
    return () => document.documentElement.classList.remove('ready')
  }, [])

  if (route === 'privacy') return <Privacy />;
  if (route === 'terms') return <Terms />;
  if (route === 'support') return <Support />;

  return (
    <div className="relative" style={{ background: '#FBF3E7' }}>
      {/* Shared fixed hero background across hero and product sections */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
        {/* Background image — desktop */}
        <div
          className="absolute inset-0 hidden sm:block"
          style={{
            backgroundImage: 'url(/bg-desktop.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center top',
            zIndex: 0,
          }}
        />
        {/* Background image — mobile */}
        <div
          className="absolute inset-0 block sm:hidden"
          style={{
            backgroundImage: 'url(/bg-mobile.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center top',
            zIndex: 0,
          }}
        />
        {/* Overlay to keep text readable */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 50% 40%, rgba(253,248,239,0.25) 0%, rgba(251,243,231,0.35) 60%, rgba(244,234,219,0.45) 100%)',
            zIndex: 1,
          }}
        />
        {/* Cloud blobs */}
        <div className="absolute pointer-events-none" style={{ inset: '-10%', zIndex: 0 }}>
          <div
            className="cloud-a absolute rounded-full"
            style={{
              width: '46vw', height: '46vw', left: '4%', top: '14%',
              filter: 'blur(60px)', opacity: 0.55,
              background:
                'radial-gradient(circle at 40% 40%, rgba(255,253,249,0.9), rgba(255,253,249,0) 70%)',
            }}
          />
          <div
            className="cloud-b absolute rounded-full"
            style={{
              width: '52vw', height: '52vw', right: '0%', top: '6%',
              filter: 'blur(60px)', opacity: 0.55,
              background:
                'radial-gradient(circle at 50% 50%, rgba(234,211,180,0.5), rgba(234,211,180,0) 70%)',
            }}
          />
          <div
            className="cloud-c absolute rounded-full"
            style={{
              width: '40vw', height: '40vw', left: '18%', bottom: '-6%',
              filter: 'blur(60px)', opacity: 0.55,
              background:
                'radial-gradient(circle at 50% 50%, rgba(247,224,198,0.6), rgba(247,224,198,0) 70%)',
            }}
          />
          <div
            className="cloud-d absolute rounded-full"
            style={{
              width: '34vw', height: '34vw', right: '14%', bottom: '2%',
              filter: 'blur(60px)', opacity: 0.55,
              background:
                'radial-gradient(circle at 50% 50%, rgba(255,253,249,0.7), rgba(255,253,249,0) 70%)',
            }}
          />
        </div>

        {/* Light source */}
        <div
          className="absolute pointer-events-none"
          style={{
            left: '50%', top: '-14%',
            width: '90vw', height: '90vw',
            maxWidth: '1100px', maxHeight: '1100px',
            transform: 'translateX(-50%)',
            background:
              'radial-gradient(circle at center, rgba(255,252,244,0.95) 0%, rgba(248,235,214,0.55) 32%, rgba(234,211,180,0) 66%)',
            zIndex: 1,
          }}
        />

        {/* Vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: 2,
            background:
              'radial-gradient(120% 100% at 50% 42%, rgba(58,48,40,0) 52%, rgba(58,48,40,0.04) 78%, rgba(58,48,40,0.10) 100%)',
          }}
        />

        {/* Rising particles */}
        <Particles />
      </div>

      <section className="relative w-full h-screen overflow-hidden" style={{ zIndex: 5 }}>

      {/* Hero */}
      <main
        className="relative flex flex-col items-center justify-center text-center h-full"
        style={{ zIndex: 5, padding: 'clamp(20px,4vh,52px) 24px', gap: 'clamp(14px,2vh,24px)' }}
      >
        {/* Wordmark */}
        <div
          className="rise-in"
          style={
            {
              '--delay': '0s',
              fontFamily: '"DM Serif Display", serif',
              fontSize: 'clamp(1.65rem, 3.4vw, 2.75rem)',
              lineHeight: 1.08,
              fontWeight: 400,
              color: '#3A3028',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              textShadow: '0 1px 0 rgba(255,253,249,0.6)',
            } as React.CSSProperties
          }
        >
          Manifest Daily
        </div>

        {/* Mascot with circling app feature icons */}
        <MascotOrbit />

        {/* Headline */}
        <h1
          className="rise-in font-serif font-normal"
          style={
            {
              '--delay': '0.12s',
              color: '#3A3028',
              fontSize: 'clamp(2.25rem, 5.5vw, 4.1rem)',
              lineHeight: 1.04,
              letterSpacing: '-0.01em',
              textWrap: 'balance',
              textShadow: '0 1px 0 rgba(255,253,249,0.6), 0 14px 40px rgba(58,48,40,0.06)',
            } as React.CSSProperties
          }
        >
          One calm app.<br />
          A lifetime of <em style={{ fontStyle: 'italic', color: '#4a3b2c' }}>growth</em>.
        </h1>

        {/* Sub-heading */}
        <p
          className="rise-in font-sans font-light"
          style={
            {
              '--delay': '0.24s',
              maxWidth: '33ch',
              fontSize: 'clamp(1rem, 1.35vw, 1.2rem)',
              lineHeight: 1.6,
              color: '#7A6B5D',
            } as React.CSSProperties
          }
        >
          Daily affirmations, calm focus, and sealed letters to who you're becoming.
        </p>
      </main>

      {/* Featured pill */}
      <div
        className="rise-in absolute left-1/2 -translate-x-1/2 sm:inline-flex hidden items-center"
        style={
          {
            '--delay': '0.5s',
            bottom: 'clamp(22px, 4vh, 40px)',
            zIndex: 5,
            gap: '10px',
            padding: '10px 18px',
            borderRadius: '100px',
            background: 'rgba(255,253,249,0.55)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            border: '1px solid rgba(255,255,255,0.5)',
            boxShadow: '0 8px 24px rgba(58,48,40,0.07)',
            fontSize: '0.78rem',
            color: '#7A6B5D',
          } as React.CSSProperties
        }
      >
        <span
          style={{
            textTransform: 'uppercase',
            letterSpacing: '0.16em',
            fontWeight: 500,
            color: '#D6A87A',
            fontSize: '0.7rem',
          }}
        >
          Featured
        </span>
        <span
          style={{
            width: '4px',
            height: '4px',
            borderRadius: '50%',
            background: '#ECDFCE',
            display: 'inline-block',
          }}
        />
        <span style={{ fontWeight: 400 }}>A message to your future self</span>
      </div>
      </section>

      {/* Product landing page showcase — shares the same hero background */}
      <ProductShowcase />

      {/* Site-wide footer — appears below the product showcase on scroll */}
      <Footer />
    </div>
  )
}
