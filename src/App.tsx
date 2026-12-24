import { useEffect } from 'react'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import Support from './pages/Support'
import Footer from './components/Footer'

import homeImg from './assets/Home.jpeg'
import affirmationsImg from './assets/Affrimations.jpeg'
import focusImg from './assets/Focus.jpeg'
import vaultImg from './assets/Vault.jpeg'
import progressImg from './assets/Progress.jpeg'
import mascotSmilingImg from './assets/Mascot_smiling_with_hands_on.png'
import mascotThoughtfulImg from './assets/Mascot_thinking_in_new_pose.png'
import mascotJoyfulImg from './assets/Mascot_jumping_joyfully_with_smile.png'

const APP_STORE_URL = 'https://apps.apple.com/in/app/manifestdaily-affirmations/id6780954528'
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.bepel.manifestdaily'

function useRoute() {
  const path = window.location.pathname
  if (path === '/privacy') return 'privacy'
  if (path === '/terms') return 'terms'
  if (path === '/support') return 'support'
  return 'home'
}

function StoreButtons({ centered = false }: { centered?: boolean }) {
  return (
    <div
      className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-3 ${
        centered ? 'justify-center' : 'justify-center lg:justify-start'
      }`}
    >
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-2xl bg-[#3A3028] text-[#FFFDF9] font-medium text-sm sm:text-base shadow-sm hover:bg-[#2C241E] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A87A]"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3z" />
        </svg>
        <span>Download on App Store</span>
      </a>

      <a
        href={PLAY_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-2xl bg-[#FFFDF9] text-[#3A3028] border border-[#ECDFCE] font-medium text-sm sm:text-base shadow-sm hover:bg-[#F4EADB] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A87A]"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M3.609 1.814L13.792 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.34V3.154c0-.517.224-.998.609-1.34zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
        </svg>
        <span>Get it on Google Play</span>
      </a>
    </div>
  )
}

interface FeatureItem {
  id: string
  eyebrow: string
  title: string
  description: string
  image: string
  imageAlt: string
  mascotImage?: string
  mascotAlt?: string
  mascotClass?: string
}

const FEATURES: FeatureItem[] = [
  {
    id: 'home',
    eyebrow: 'Home',
    title: 'A calm anchor for your morning.',
    description:
      'Open ManifestDaily to a quiet, uncluttered space. Your daily intention, focus timer, and reflection are right where you need them—without noise or endless feeds.',
    image: homeImg,
    imageAlt: 'ManifestDaily Home screen showing daily practice overview',
  },
  {
    id: 'affirmations',
    eyebrow: 'Affirmations',
    title: 'Words that settle in, not rush past.',
    description:
      'Read and sit with grounded daily affirmations designed to gently shift your inner dialogue.',
    image: affirmationsImg,
    imageAlt: 'ManifestDaily Affirmations screen',
    mascotImage: mascotSmilingImg,
    mascotAlt: 'Smiling ManifestDaily mascot with hands on hips',
    mascotClass: 'mascot-smile',
  },
  {
    id: 'focus',
    eyebrow: 'Focus',
    title: 'Breathe, focus, and be present.',
    description:
      'Step away from distraction with calm focus sessions that help you return to one thing at a time.',
    image: focusImg,
    imageAlt: 'ManifestDaily Focus timer screen',
    mascotImage: '/mascot-meditate.png',
    mascotAlt: 'Meditating ManifestDaily mascot sitting calmly',
    mascotClass: 'mascot-bob',
  },
  {
    id: 'vault',
    eyebrow: 'Vault',
    title: 'Sealed letters to who you’re becoming.',
    description:
      'Write honest notes to your future self and seal them away until the day you’re ready to read them.',
    image: vaultImg,
    imageAlt: 'ManifestDaily Vault screen for sealed letters',
    mascotImage: mascotThoughtfulImg,
    mascotAlt: 'Thoughtful ManifestDaily mascot in a reflective pose',
    mascotClass: 'mascot-thoughtful',
  },
  {
    id: 'progress',
    eyebrow: 'Progress',
    title: 'Quiet consistency, celebrated gently.',
    description:
      'Watch your daily practice grow over time without harsh streaks or pressure—just steady, mindful momentum.',
    image: progressImg,
    imageAlt: 'ManifestDaily Progress screen',
    mascotImage: mascotJoyfulImg,
    mascotAlt: 'Joyful ManifestDaily mascot jumping with a smile',
    mascotClass: 'mascot-joyful',
  },
]

export default function App() {
  useEffect(() => {
    const t0 = document.timeline.currentTime ?? 0
    requestAnimationFrame(() => {
      const t1 = document.timeline.currentTime ?? 0
      if (t1 > t0) document.documentElement.classList.add('ready')
    })
    return () => document.documentElement.classList.remove('ready')
  }, [])

  const route = useRoute()
  if (route === 'privacy') return <Privacy />
  if (route === 'terms') return <Terms />
  if (route === 'support') return <Support />

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF3E7] text-[#3A3028] grain">
      {/* Top Bar */}
      <header className="w-full max-w-5xl mx-auto px-5 sm:px-8 pt-6 pb-2 flex items-center justify-between">
        <a
          href="/"
          className="inline-flex items-center gap-2.5 text-[#3A3028] font-serif text-xl tracking-tight"
        >
          <img
            src="/mascot-meditate.png"
            alt="ManifestDaily mascot"
            className="w-8 h-8 object-contain"
          />
          <span>ManifestDaily</span>
        </a>
        <a
          href="#download"
          className="text-sm font-medium text-[#7A6B5D] hover:text-[#3A3028] transition-colors"
        >
          Download
        </a>
      </header>

      <main className="flex-1">
        {/* 1. Hero */}
        <section
          aria-labelledby="hero-heading"
          className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24 px-5 sm:px-8"
          style={{
            background:
              'radial-gradient(ellipse 90% 60% at 50% 0%, rgba(234, 211, 180, 0.55) 0%, transparent 70%)',
          }}
        >
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 text-center lg:text-left rise-in">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFDF9]/80 border border-[#ECDFCE] text-xs font-medium text-[#7A6B5D] mb-6">
                <span className="w-2 h-2 rounded-full bg-[#D6A87A] pulse-dot" />
                <span>Daily calm, in your pocket</span>
              </div>

              <h1
                id="hero-heading"
                className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.12] tracking-tight text-[#3A3028] mb-5"
              >
                From a scattered mind to a steady daily practice.
              </h1>

              <p className="text-base sm:text-lg text-[#7A6B5D] leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
                Daily affirmations, calm focus sessions, and sealed letters to who you’re becoming.
              </p>

              <StoreButtons />
            </div>

            <div className="lg:col-span-6 flex flex-col items-center justify-center relative rise-in">
              {/* Soft breathing glow */}
              <div
                aria-hidden="true"
                className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-[#EAD3B4]/60 blur-3xl mascot-breathe"
              />

              <div className="relative flex items-end justify-center gap-3 sm:gap-5 max-w-full">
                <img
                  src="/mascot-meditate.png"
                  alt="ManifestDaily meditating mascot"
                  className="w-20 sm:w-28 h-auto shrink-0 object-contain mascot-bob drop-shadow-sm"
                />
                <div className="w-52 sm:w-64 shrink-0 phone-frame">
                  <img
                    src={homeImg}
                    alt="ManifestDaily app Home screen"
                    className="phone-screen"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Short emotional story */}
        <section
          aria-labelledby="story-heading"
          className="py-16 sm:py-24 px-5 sm:px-8 bg-[#F4EADB]/60 border-y border-[#ECDFCE]"
        >
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-[#7A6B5D] mb-4">
              Why ManifestDaily
            </p>
            <h2
              id="story-heading"
              className="font-serif text-3xl sm:text-4xl text-[#3A3028] leading-snug mb-6"
            >
              Most mornings begin in a rush.
            </h2>
            <p className="text-base sm:text-lg text-[#7A6B5D] leading-relaxed mb-4">
              Notifications pull your attention before you’ve even taken a breath. ManifestDaily
              gives you a quiet five-minute ritual to pause, set an intention, and reconnect with
              yourself.
            </p>
            <p className="text-base sm:text-lg text-[#7A6B5D] leading-relaxed">
              No clutter. No guilt. Just a gentle space that meets you where you are, every day.
            </p>
          </div>
        </section>

        {/* 3. Feature showcases */}
        <section aria-labelledby="features-heading" className="py-16 sm:py-24 px-5 sm:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20">
              <p className="text-xs uppercase tracking-[0.2em] text-[#7A6B5D] mb-3">
                Inside the app
              </p>
              <h2
                id="features-heading"
                className="font-serif text-3xl sm:text-4xl text-[#3A3028] leading-snug"
              >
                Everything you need for a calmer day.
              </h2>
            </div>

            <div className="space-y-16 sm:space-y-24">
              {FEATURES.map((feature, idx) => {
                const isReversed = idx % 2 === 1
                return (
                  <article
                    key={feature.id}
                    className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
                  >
                    <div
                      className={`md:col-span-6 ${
                        isReversed ? 'md:order-2' : 'md:order-1'
                      } text-center md:text-left`}
                    >
                      <span className="inline-block text-xs uppercase tracking-[0.18em] text-[#D6A87A] font-medium mb-2">
                        {feature.eyebrow}
                      </span>
                      <h3 className="font-serif text-2xl sm:text-3xl text-[#3A3028] leading-snug mb-4">
                        {feature.title}
                      </h3>
                      <p className="text-base text-[#7A6B5D] leading-relaxed max-w-md mx-auto md:mx-0">
                        {feature.description}
                      </p>

                      {feature.mascotImage && (
                        <div className="mt-6 flex justify-center md:justify-start">
                          <img
                            src={feature.mascotImage}
                            alt={feature.mascotAlt || 'ManifestDaily mascot'}
                            loading="lazy"
                            className={`w-[140px] h-auto object-contain ${feature.mascotClass ?? 'mascot-bob'}`}
                          />
                        </div>
                      )}
                    </div>

                    <div
                      className={`md:col-span-6 ${
                        isReversed ? 'md:order-1' : 'md:order-2'
                      } flex justify-center`}
                    >
                      <div className="w-60 sm:w-68 phone-frame">
                        <img
                          src={feature.image}
                          alt={feature.imageAlt}
                          loading="lazy"
                          className="phone-screen"
                        />
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* 4. Final download CTA */}
        <section
          id="download"
          aria-labelledby="cta-heading"
          className="py-16 sm:py-24 px-5 sm:px-8"
          style={{
            background:
              'linear-gradient(180deg, rgba(244, 234, 219, 0.35) 0%, rgba(234, 211, 180, 0.5) 100%)',
          }}
        >
          <div className="max-w-2xl mx-auto text-center">
            <img
              src="/mascot-meditate.png"
              alt="ManifestDaily mascot"
              loading="lazy"
              className="w-20 h-20 mx-auto mb-6 object-contain mascot-bob"
            />
            <h2
              id="cta-heading"
              className="font-serif text-3xl sm:text-4xl text-[#3A3028] leading-snug mb-4"
            >
              Begin your daily practice today.
            </h2>
            <p className="text-base sm:text-lg text-[#7A6B5D] leading-relaxed mb-8">
              Download ManifestDaily on iOS or Android and take five quiet minutes for yourself.
            </p>
            <StoreButtons centered />
          </div>
        </section>
      </main>

      {/* 5. Footer */}
      <Footer />
    </div>
  )
}
