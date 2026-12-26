import { motion, useReducedMotion } from 'motion/react'

interface FeatureHighlight {
  title: string
  detail: string
}

interface ScreenShowcase {
  id: string
  number: string
  screenName: string
  title: string
  description: string
  highlights: FeatureHighlight[]
  image: string
  imageAlt: string
}

const SCREEN_SHOWCASES: ScreenShowcase[] = [
  {
    id: 'home',
    number: '01',
    screenName: 'Home',
    title: 'Begin every day with a quiet intention',
    description:
      'Open to a gentle daily greeting, your current focus theme, and today’s affirmation—designed to center your mind in under a minute.',
    highlights: [
      {
        title: 'Personal daily overview',
        detail: 'Greets you with your active focus path and Nimbus meditating alongside you.',
      },
      {
        title: 'Today’s affirmation card',
        detail: 'Read, favorite, or share your daily affirmation right from the home screen.',
      },
      {
        title: 'One-tap focus launch',
        detail: 'Step straight into a 25-minute quiet session whenever you are ready.',
      },
    ],
    image: '/screenshots/home.jpg',
    imageAlt: 'ManifestDaily Home screen showing daily affirmation and focus session shortcut',
  },
  {
    id: 'affirmations',
    number: '02',
    screenName: 'Affirmations',
    title: 'Words that gently shift your inner dialogue',
    description:
      'Full-screen reflection cards paired with serene backdrops help each affirmation land without rushing past.',
    highlights: [
      {
        title: 'Tailored to your focus',
        detail: 'Explore affirmations aligned with themes like Career Success, calm, and growth.',
      },
      {
        title: 'Browse or create your own',
        detail: 'Filter across categories or tap + to write personal affirmations in your own voice.',
      },
      {
        title: 'Save & share effortlessly',
        detail: 'Heart the words that resonate most or send a calm reminder to someone you love.',
      },
    ],
    image: '/screenshots/affirmations.jpg',
    imageAlt: 'ManifestDaily Affirmations screen displaying a serene reflection card',
  },
  {
    id: 'focus',
    number: '03',
    screenName: 'Focus',
    title: 'Settle into calm, distraction-free sessions',
    description:
      'Choose a session length, pair it with natural ambient sound, and carve out protected quiet time for the work or rest that matters.',
    highlights: [
      {
        title: 'Flexible timer presets',
        detail: 'Pick 15, 25, or 45-minute sessions, or set a custom duration for your flow.',
      },
      {
        title: 'Natural ambient soundscapes',
        detail: 'Unwind with Rain, Ocean, Forest, or complete silence while the timer runs.',
      },
      {
        title: 'Recent session log',
        detail: 'See your completed focus sessions recorded gently in one calm place.',
      },
    ],
    image: '/screenshots/focus.jpg',
    imageAlt: 'ManifestDaily Focus screen with 15, 25, 45 minute presets and ambient sound options',
  },
  {
    id: 'vault',
    number: '04',
    screenName: 'Vault',
    title: 'Write sealed letters to who you’re becoming',
    description:
      'Capture honest reflections, promises, and hopes for the future—then seal them away until the exact day they are meant to be opened.',
    highlights: [
      {
        title: 'Time-locked messages',
        detail: 'Choose a future unlock date and seal your letter with a single tap.',
      },
      {
        title: 'A private space to reflect',
        detail: 'Speak candidly to your future self without feeds, likes, or outside noise.',
      },
      {
        title: 'Anticipation that grounds you',
        detail: 'Return to the Vault whenever you want to leave another note for tomorrow.',
      },
    ],
    image: '/screenshots/vault.jpg',
    imageAlt: 'ManifestDaily Vault screen showing a sealed letter with its future unlock date',
  },
  {
    id: 'progress',
    number: '05',
    screenName: 'Progress',
    title: 'Watch your consistency grow without pressure',
    description:
      'Reflect on your daily momentum through clear metrics and a calm monthly calendar that celebrates simply showing up.',
    highlights: [
      {
        title: 'Mindful practice metrics',
        detail: 'Track your day streak, best streak, completed sessions, and total focus hours.',
      },
      {
        title: 'Monthly activity calendar',
        detail: 'See your rhythm unfold across the month at a single peaceful glance.',
      },
      {
        title: 'Gentle pattern insights',
        detail: 'Notice the times of day when your practice feels easiest and most consistent.',
      },
    ],
    image: '/screenshots/progress.jpg',
    imageAlt: 'ManifestDaily Progress screen with streak stats and monthly activity calendar',
  },
]

export default function ProductShowcase() {
  const prefersReducedMotion = useReducedMotion()

  const motionProps = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.18 },
          transition: { duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] as const },
        }

  return (
    <section
      id="product"
      aria-label="Inside ManifestDaily"
      className="relative w-full"
      style={{ zIndex: 5 }}
    >
      {/* Section Overview Header */}
      <div className="max-w-5xl mx-auto px-6 pt-12 sm:pt-20 pb-12 sm:pb-16 text-center flex flex-col items-center">
        <motion.div
          {...motionProps(0)}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-6"
          style={{
            background: 'rgba(255, 253, 249, 0.62)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            border: '1px solid rgba(255, 255, 255, 0.6)',
            boxShadow: '0 8px 24px rgba(58, 48, 40, 0.06)',
          }}
        >
          <span
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: '#D6A87A',
              display: 'inline-block',
            }}
          />
          <span
            style={{
              fontSize: '0.74rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              fontWeight: 500,
              color: '#7A6B5D',
            }}
          >
            Inside the app
          </span>
        </motion.div>

        <motion.h2
          {...motionProps(0.08)}
          className="font-serif font-normal"
          style={{
            color: '#3A3028',
            fontSize: 'clamp(2rem, 4.4vw, 3.3rem)',
            lineHeight: 1.08,
            letterSpacing: '-0.01em',
            maxWidth: '18ch',
            textShadow: '0 1px 0 rgba(255,253,249,0.65)',
          }}
        >
          Five quiet spaces for your{' '}
          <em style={{ fontStyle: 'italic', color: '#4a3b2c' }}>daily practice</em>.
        </motion.h2>

        <motion.p
          {...motionProps(0.16)}
          className="font-sans font-light mt-4"
          style={{
            color: '#7A6B5D',
            fontSize: 'clamp(0.98rem, 1.3vw, 1.12rem)',
            lineHeight: 1.65,
            maxWidth: '46ch',
          }}
        >
          Every screen in ManifestDaily is crafted to feel unhurried—helping you pause,
          refocus, and stay connected to who you are becoming.
        </motion.p>
      </div>

      {/* Alternating Screen Showcase Rows */}
      <div className="max-w-6xl mx-auto px-6 pb-20 sm:pb-28 flex flex-col gap-20 sm:gap-28">
        {SCREEN_SHOWCASES.map((item, idx) => {
          const textOnLeft = idx % 2 === 0

          return (
            <div
              key={item.screenName}
              id={`feature-${item.id}`}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center scroll-mt-12"
            >
              {/* Screen Name & Feature Details */}
              <motion.div
                {...motionProps(0.05)}
                className={`lg:col-span-6 order-1 ${
                  textOnLeft ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <div
                  className="rounded-[30px] p-7 sm:p-10"
                  style={{
                    background: 'rgba(255, 253, 249, 0.64)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255, 255, 255, 0.65)',
                    boxShadow: '0 14px 40px rgba(58, 48, 40, 0.06)',
                  }}
                >
                  {/* Screen Name Pill */}
                  <div className="flex items-center gap-3 mb-5">
                    <span
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full"
                      style={{
                        background: 'rgba(251, 243, 231, 0.9)',
                        border: '1px solid rgba(214, 168, 122, 0.35)',
                        fontSize: '0.75rem',
                        letterSpacing: '0.16em',
                        textTransform: 'uppercase',
                        fontWeight: 500,
                        color: '#3A3028',
                      }}
                    >
                      <span style={{ color: '#D6A87A' }}>{item.number}</span>
                      <span
                        style={{
                          width: '3px',
                          height: '3px',
                          borderRadius: '50%',
                          background: '#D6A87A',
                          display: 'inline-block',
                        }}
                      />
                      <span>{item.screenName}</span>
                    </span>
                  </div>

                  {/* Screen Feature Title */}
                  <h3
                    className="font-serif font-normal"
                    style={{
                      color: '#3A3028',
                      fontSize: 'clamp(1.65rem, 3vw, 2.35rem)',
                      lineHeight: 1.12,
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {item.title}
                  </h3>

                  {/* Screen Overview */}
                  <p
                    className="font-sans font-light mt-4"
                    style={{
                      color: '#7A6B5D',
                      fontSize: '1.02rem',
                      lineHeight: 1.65,
                    }}
                  >
                    {item.description}
                  </p>

                  {/* Feature List */}
                  <ul className="mt-7 flex flex-col gap-4">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight.title}
                        className="flex items-start gap-3.5 rounded-2xl px-4 py-3.5"
                        style={{
                          background: 'rgba(255, 255, 255, 0.55)',
                          border: '1px solid rgba(236, 223, 206, 0.75)',
                        }}
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 shrink-0"
                          style={{
                            width: '7px',
                            height: '7px',
                            borderRadius: '50%',
                            background: '#D6A87A',
                            boxShadow: '0 0 0 4px rgba(214, 168, 122, 0.16)',
                          }}
                        />
                        <div>
                          <div
                            className="font-sans font-medium"
                            style={{
                              color: '#3A3028',
                              fontSize: '0.96rem',
                              lineHeight: 1.35,
                            }}
                          >
                            {highlight.title}
                          </div>
                          <div
                            className="font-sans font-light mt-0.5"
                            style={{
                              color: '#7A6B5D',
                              fontSize: '0.9rem',
                              lineHeight: 1.5,
                            }}
                          >
                            {highlight.detail}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              {/* App Screenshot Mockup */}
              <motion.div
                {...motionProps(0.12)}
                className={`lg:col-span-6 order-2 flex justify-center ${
                  textOnLeft ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div className="relative flex items-center justify-center py-2">
                  {/* Soft warm halo behind phone */}
                  <div
                    aria-hidden="true"
                    className="absolute rounded-full pointer-events-none"
                    style={{
                      width: '340px',
                      height: '340px',
                      background:
                        'radial-gradient(circle, rgba(214,168,122,0.22) 0%, rgba(234,211,180,0.10) 48%, rgba(214,168,122,0) 74%)',
                      zIndex: 0,
                    }}
                  />

                  {/* Phone-like Silhouette Frame (from NewUpdate) */}
                  <div className="relative z-10 w-60 sm:w-[272px] phone-frame">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      className="phone-screen"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          )
        })}
      </div>

    </section>
  )
}
