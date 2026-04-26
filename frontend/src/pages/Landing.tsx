import { Link } from 'react-router-dom'
import NavBar from '../components/NavBar'

const FEATURES = [
  {
    icon: '◈',
    title: 'Venue-Accurate Simulation',
    desc: "Each auditorium's projector output, lamp age, screen surface, and ambient light are modeled into a color transform that shows exactly how your slides will look.",
  },
  {
    icon: '◎',
    title: 'Legibility Scoring',
    desc: 'Every slide is analyzed for contrast ratio, text size, and color differentiation after projection loss — flagged critical, warning, or clear.',
  },
  {
    icon: '◇',
    title: 'Community Calibration',
    desc: 'Volunteers photograph a standardized chart in their room. Our backend derives the transform matrix and adds the auditorium to the database.',
  },
]

const STAT_ROWS = [
  ['Auditoriums indexed', '—'],
  ['Avg gamut coverage', '—%'],
  ['Slides analyzed', '—'],
]

export default function Landing() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'auto' }}>
      <title>AudiCheck — See your slides as the audience will</title>
      <NavBar />

      {/* Hero */}
      <section
        style={{
          padding: '80px 40px 72px',
          maxWidth: 860,
          margin: '0 auto',
          width: '100%',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            display: 'inline-block',
            fontSize: 9,
            fontFamily: 'IBM Plex Mono, monospace',
            letterSpacing: '0.14em',
            color: 'var(--t2)',
            textTransform: 'uppercase',
            border: '1px solid var(--bd)',
            padding: '3px 10px',
            borderRadius: 2,
            marginBottom: 28,
          }}
        >
          Projection Accuracy Tool
        </div>

        <h1
          style={{
            fontSize: 'clamp(32px, 5vw, 58px)',
            fontWeight: 300,
            color: 'var(--t0)',
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            marginBottom: 20,
          }}
        >
          See your slides{' '}
          <span style={{ fontWeight: 600 }}>as the audience will</span>
        </h1>

        <p
          style={{
            fontSize: 15,
            color: 'var(--t1)',
            lineHeight: 1.7,
            maxWidth: 580,
            margin: '0 auto 36px',
          }}
        >
          Upload your presentation and preview it through the exact projector,
          lamp, and ambient conditions of your target auditorium — before you
          step on stage.
        </p>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link
            to="/app"
            style={{
              padding: '10px 28px',
              background: 'var(--blue)',
              color: '#fff',
              borderRadius: 4,
              fontSize: 13,
              fontWeight: 500,
              textDecoration: 'none',
              letterSpacing: '0.03em',
            }}
          >
            Check My Slides
          </Link>
          <Link
            to="/auditoriums"
            style={{
              padding: '10px 24px',
              background: 'var(--bg2)',
              color: 'var(--t1)',
              border: '1px solid var(--bd)',
              borderRadius: 4,
              fontSize: 13,
              textDecoration: 'none',
            }}
          >
            Browse Auditoriums
          </Link>
        </div>
      </section>

      {/* Preview placeholder */}
      <section style={{ padding: '0 40px 64px', maxWidth: 1000, margin: '0 auto', width: '100%' }}>
        <div
          style={{
            aspectRatio: '16/7',
            background: 'var(--bg2)',
            border: '1px solid var(--bd)',
            borderRadius: 6,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                width: 48,
                height: 48,
                background: 'var(--bg3)',
                borderRadius: 4,
                margin: '0 auto 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 20,
                color: 'var(--t2)',
              }}
            >
              ▣
            </div>
            <p style={{ fontSize: 11, color: 'var(--t2)', fontFamily: 'IBM Plex Mono, monospace' }}>
              App preview — Phase 2
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '0 40px 64px', maxWidth: 1000, margin: '0 auto', width: '100%' }}>
        <div
          style={{
            fontSize: 9,
            fontFamily: 'IBM Plex Mono, monospace',
            color: 'var(--t2)',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: 32,
            textAlign: 'center',
          }}
        >
          How it works
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
          {FEATURES.map((f) => (
            <div
              key={f.title}
              style={{
                background: 'var(--bg1)',
                border: '1px solid var(--bd)',
                borderRadius: 4,
                padding: '20px 18px',
              }}
            >
              <div
                style={{
                  fontSize: 18,
                  color: 'var(--blue)',
                  marginBottom: 12,
                  fontFamily: 'IBM Plex Mono, monospace',
                }}
              >
                {f.icon}
              </div>
              <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--t0)', marginBottom: 6 }}>
                {f.title}
              </div>
              <div style={{ fontSize: 11, color: 'var(--t2)', lineHeight: 1.6 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats strip */}
      <section
        style={{
          borderTop: '1px solid var(--bd)',
          borderBottom: '1px solid var(--bd)',
          padding: '20px 40px',
          display: 'flex',
          justifyContent: 'center',
          gap: 64,
          flexWrap: 'wrap',
        }}
      >
        {STAT_ROWS.map(([label, val]) => (
          <div key={label} style={{ textAlign: 'center' }}>
            <div
              style={{
                fontSize: 22,
                fontFamily: 'IBM Plex Mono, monospace',
                fontWeight: 500,
                color: 'var(--t0)',
                marginBottom: 4,
              }}
            >
              {val}
            </div>
            <div style={{ fontSize: 10, color: 'var(--t2)' }}>{label}</div>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer
        style={{
          padding: '20px 40px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 10,
          color: 'var(--t2)',
          flexWrap: 'wrap',
          gap: 8,
        }}
      >
        <span style={{ fontFamily: 'IBM Plex Mono, monospace' }}>AudiCheck</span>
        <Link to="/volunteer" style={{ color: 'var(--t2)', textDecoration: 'none' }}>
          Add your auditorium →
        </Link>
      </footer>
    </div>
  )
}
