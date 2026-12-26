import { useState } from 'react'

interface OrbitFeature {
  id: 'home' | 'affirmations' | 'focus' | 'vault' | 'progress'
  label: string
  tagline: string
  angleDeg: number
}

const ORBIT_FEATURES: OrbitFeature[] = [
  { id: 'home', label: 'Home', tagline: 'Daily anchor', angleDeg: 0 },
  { id: 'affirmations', label: 'Affirmations', tagline: 'Calm words', angleDeg: 72 },
  { id: 'focus', label: 'Focus', tagline: 'Quiet timers', angleDeg: 144 },
  { id: 'vault', label: 'Vault', tagline: 'Future letters', angleDeg: 216 },
  { id: 'progress', label: 'Progress', tagline: 'Steady rhythm', angleDeg: 288 },
]

function FeatureIcon({
  id,
  filled,
}: {
  id: OrbitFeature['id']
  filled: boolean
}) {
  switch (id) {
    case 'home':
      return filled ? (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.71 2.29a1 1 0 0 0-1.42 0l-9 9a1 1 0 0 0 .71 1.71H5v7a2 2 0 0 0 2 2h3v-6h4v6h3a2 2 0 0 0 2-2v-7h2a1 1 0 0 0 .71-1.71l-9-9Z" />
        </svg>
      ) : (
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V19a1.5 1.5 0 0 0 1.5 1.5h3.5v-5h4v5h3.5A1.5 1.5 0 0 0 19 19V9.5" />
        </svg>
      )

    case 'affirmations':
      return filled ? (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="12" cy="12" r="5" />
          <g stroke="currentColor" strokeWidth="2.1" strokeLinecap="round">
            <line x1="12" y1="2.2" x2="12" y2="4.4" />
            <line x1="12" y1="19.6" x2="12" y2="21.8" />
            <line x1="2.2" y1="12" x2="4.4" y2="12" />
            <line x1="19.6" y1="12" x2="21.8" y2="12" />
            <line x1="5.05" y1="5.05" x2="6.6" y2="6.6" />
            <line x1="17.4" y1="17.4" x2="18.95" y2="18.95" />
            <line x1="18.95" y1="5.05" x2="17.4" y2="6.6" />
            <line x1="6.6" y1="17.4" x2="5.05" y2="18.95" />
          </g>
        </svg>
      ) : (
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <line x1="12" y1="2.5" x2="12" y2="4.5" />
          <line x1="12" y1="19.5" x2="12" y2="21.5" />
          <line x1="2.5" y1="12" x2="4.5" y2="12" />
          <line x1="19.5" y1="12" x2="21.5" y2="12" />
          <line x1="5.3" y1="5.3" x2="6.7" y2="6.7" />
          <line x1="17.3" y1="17.3" x2="18.7" y2="18.7" />
          <line x1="18.7" y1="5.3" x2="17.3" y2="6.7" />
          <line x1="6.7" y1="17.3" x2="5.3" y2="18.7" />
        </svg>
      )

    case 'focus':
      return filled ? (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="2.1" />
          <circle cx="12" cy="12" r="4.8" stroke="currentColor" strokeWidth="2" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        </svg>
      ) : (
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="4.5" />
          <circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" />
        </svg>
      )

    case 'vault':
      return filled ? (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17 10h-1V7a4 4 0 0 0-8 0v3H7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2Zm-7-3a2 2 0 1 1 4 0v3h-4V7Zm2 10a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z" />
        </svg>
      ) : (
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
          <path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" />
          <circle cx="12" cy="15.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      )

    case 'progress':
      return filled ? (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <rect x="4.5" y="12" width="3.4" height="8" rx="1.5" />
          <rect x="10.3" y="4.5" width="3.4" height="15.5" rx="1.5" />
          <rect x="16.1" y="8.5" width="3.4" height="11.5" rx="1.5" />
        </svg>
      ) : (
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <line x1="6.5" y1="19.5" x2="6.5" y2="12.5" />
          <line x1="12" y1="19.5" x2="12" y2="5" />
          <line x1="17.5" y1="19.5" x2="17.5" y2="9.5" />
        </svg>
      )
  }
}

export default function MascotOrbit() {
  const [activeId, setActiveId] = useState<OrbitFeature['id'] | null>(null)
  const activeFeature = ORBIT_FEATURES.find((f) => f.id === activeId) ?? null

  const jumpToFeature = (id: OrbitFeature['id']) => {
    const target = document.getElementById(`feature-${id}`)
    target?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  const handleCircleClick = (id: OrbitFeature['id']) => {
    if (activeId === id) {
      jumpToFeature(id)
      return
    }
    setActiveId(id)
  }

  return (
    <div
      className="rise-in relative flex flex-col items-center"
      style={{ '--delay': '0s' } as React.CSSProperties}
    >
      {/* Orbit Ring Container around Mascot */}
      <div
        className="orbit-ring relative grid place-items-center"
        style={{
          width: 'clamp(204px, 28vh, 256px)',
          height: 'clamp(204px, 28vh, 256px)',
        }}
      >
        {/* Breathing warm glow */}
        <div
          aria-hidden="true"
          className="absolute inset-4 rounded-full mascot-breathe pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(214,168,122,0.18) 0%, rgba(214,168,122,0.08) 44%, rgba(214,168,122,0) 72%)',
            zIndex: 0,
          }}
        />

        {/* Delicate circular track */}
        <div
          aria-hidden="true"
          className="absolute inset-2 rounded-full pointer-events-none"
          style={{
            border: '1px dashed rgba(214, 168, 122, 0.34)',
            zIndex: 1,
          }}
        />

        {/* Rotating ring of 5 app feature circles */}
        <div className="orbit-spin absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
          {ORBIT_FEATURES.map((feature) => {
            const isSelected = activeId === feature.id
            const rad = ((feature.angleDeg - 90) * Math.PI) / 180
            const radiusPct = 46
            const left = 50 + radiusPct * Math.cos(rad)
            const top = 50 + radiusPct * Math.sin(rad)

            return (
              <div
                key={feature.id}
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
                style={{ left: `${left}%`, top: `${top}%` }}
              >
                <div className="orbit-counter">
                  <button
                    type="button"
                    onClick={() => handleCircleClick(feature.id)}
                    aria-pressed={isSelected}
                    aria-label={`${feature.label}: ${feature.tagline}`}
                    title={`${feature.label} — ${feature.tagline}`}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A87A]"
                    style={{
                      background: isSelected
                        ? 'linear-gradient(135deg, #D6A87A 0%, #B88456 100%)'
                        : 'rgba(255, 253, 249, 0.72)',
                      color: isSelected ? '#FFFDF9' : '#7A6B5D',
                      border: isSelected
                        ? '1.5px solid rgba(255, 253, 249, 0.85)'
                        : '1px solid rgba(214, 168, 122, 0.42)',
                      backdropFilter: 'blur(10px)',
                      WebkitBackdropFilter: 'blur(10px)',
                      boxShadow: isSelected
                        ? '0 0 0 5px rgba(214, 168, 122, 0.22), 0 8px 20px rgba(58, 48, 40, 0.16)'
                        : '0 4px 14px rgba(58, 48, 40, 0.08)',
                      transform: isSelected ? 'scale(1.14)' : 'scale(1)',
                      cursor: 'pointer',
                    }}
                  >
                    <FeatureIcon id={feature.id} filled={isSelected} />
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Center Mascot */}
        <img
          src="/mascot-meditate.png"
          alt="Nimbus, a calm meditating cloud"
          className="mascot-bob relative pointer-events-none"
          style={{
            width: 'clamp(92px, 13.5vh, 132px)',
            height: 'auto',
            filter: 'drop-shadow(0 14px 26px rgba(58,48,40,0.12))',
            zIndex: 2,
          }}
        />
      </div>

      {/* Selected Feature Pill — floats cleanly below orbit without shifting layout */}
      <div
        className="mt-1.5 h-7 flex items-center justify-center"
        aria-live="polite"
      >
        {activeFeature ? (
          <button
            type="button"
            onClick={() => jumpToFeature(activeFeature.id)}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full transition-transform duration-200 hover:-translate-y-0.5"
            style={{
              background: 'rgba(255, 253, 249, 0.72)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: '1px solid rgba(214, 168, 122, 0.4)',
              boxShadow: '0 6px 18px rgba(58, 48, 40, 0.07)',
              fontSize: '0.78rem',
              color: '#3A3028',
              cursor: 'pointer',
            }}
          >
            <span className="font-medium">{activeFeature.label}</span>
            <span style={{ color: '#7A6B5D' }}>· {activeFeature.tagline}</span>
            <span style={{ color: '#D6A87A' }} aria-hidden="true">
              ↓
            </span>
          </button>
        ) : (
          <span
            style={{
              fontSize: '0.72rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#8A7B66',
              opacity: 0.75,
            }}
          >
            Tap a circle to explore
          </span>
        )}
      </div>
    </div>
  )
}
