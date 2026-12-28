import { useEffect, useRef } from 'react'
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Support from './pages/Support';
import Footer from './components/Footer';
import ProductShowcase from './components/ProductShowcase';
import MascotOrbit from './components/MascotOrbit';

const APP_STORE_URL =
  'https://apps.apple.com/in/app/manifestdaily-affirmations/id6780954528'
const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.bepel.manifestdaily&hl=en_IN'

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

      <section className="relative w-full min-h-screen flex flex-col overflow-x-clip" style={{ zIndex: 5 }}>

      {/* Hero */}
      <main
        className="relative flex flex-col items-center justify-center text-center flex-1"
        style={{ zIndex: 5, padding: 'clamp(28px,5vh,56px) 24px', gap: 'clamp(14px,2vh,22px)' }}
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

        {/* Store Download Buttons */}
        <div
          className="rise-in flex flex-col sm:flex-row items-center justify-center gap-3 mt-2"
          style={{ '--delay': '0.36s' } as React.CSSProperties}
        >
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Get ManifestDaily on Google Play (opens in a new tab)"
            className="bg-black text-white px-5 py-3.5 rounded-xl hover:bg-black/85 transition-colors border border-black shadow-sm inline-flex items-center justify-center sm:justify-start gap-3 w-[210px] sm:w-auto sm:min-w-[180px]"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M3.609 1.814L13.792 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.34V3.154c0-.517.224-.998.609-1.34zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
            </svg>
            <span className="flex flex-col items-start leading-tight">
              <span className="text-[10px] font-mono uppercase tracking-wider text-white/75">
                Get it on
              </span>
              <span className="text-[14px] font-semibold tracking-tight">
                Google Play
              </span>
            </span>
          </a>

          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download ManifestDaily on the App Store (opens in a new tab)"
            className="border border-[#3A3028]/20 bg-white text-[#3A3028] px-5 py-3.5 rounded-xl hover:bg-[#3A3028] hover:text-[#FFFDF9] transition-colors shadow-sm inline-flex items-center justify-center sm:justify-start gap-3 w-[210px] sm:w-auto sm:min-w-[180px]"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3z" />
            </svg>
            <span className="flex flex-col items-start leading-tight">
              <span className="text-[10px] font-mono uppercase tracking-wider opacity-70">
                Download on the
              </span>
              <span className="text-[14px] font-semibold tracking-tight">
                App Store
              </span>
            </span>
          </a>
        </div>
      </main>
      </section>

      {/* Product landing page showcase — shares the same hero background */}
      <ProductShowcase />

      {/* Site-wide footer — appears below the product showcase on scroll */}
      <Footer />
    </div>
  )
}
