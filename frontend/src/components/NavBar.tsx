import { Link, useLocation } from 'react-router-dom'

const Logo = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <rect x="2" y="2" width="18" height="18" rx="2" fill="var(--blue)" opacity="0.15" />
    <rect x="2" y="2" width="18" height="18" rx="2" stroke="var(--blue)" strokeWidth="1.2" />
    <line x1="6" y1="16" x2="6" y2="10" stroke="var(--blue)" strokeWidth="2" strokeLinecap="round" />
    <line x1="10" y1="16" x2="10" y2="7" stroke="var(--blue)" strokeWidth="2" strokeLinecap="round" />
    <line x1="14" y1="16" x2="14" y2="12" stroke="var(--blue)" strokeWidth="2" strokeLinecap="round" />
    <circle cx="17" cy="5" r="2.2" fill="var(--amber)" />
  </svg>
)

const NAV_LINKS = [
  { to: '/app', label: 'Check Slides' },
  { to: '/auditoriums', label: 'Auditoriums' },
  { to: '/volunteer', label: 'Add Room' },
]

export default function NavBar() {
  const { pathname } = useLocation()

  return (
    <nav
      style={{
        height: 52,
        borderBottom: '1px solid var(--bd)',
        background: 'var(--bg1)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 24px',
        gap: 24,
        flexShrink: 0,
      }}
    >
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
        <Logo />
        <span style={{ fontSize: 14, fontWeight: 600, letterSpacing: '0.04em', color: 'var(--t0)' }}>
          AudiCheck
        </span>
        <span style={{ fontSize: 9, fontFamily: 'IBM Plex Mono, monospace', color: 'var(--t2)', letterSpacing: '0.06em' }}>
          v0.1
        </span>
      </Link>

      <div style={{ width: 1, height: 18, background: 'var(--bd)' }} />

      <div style={{ display: 'flex', gap: 4 }}>
        {NAV_LINKS.map(({ to, label }) => {
          const active = pathname === to
          return (
            <Link
              key={to}
              to={to}
              style={{
                padding: '4px 12px',
                borderRadius: 3,
                fontSize: 12,
                fontWeight: active ? 500 : 400,
                color: active ? 'var(--t0)' : 'var(--t1)',
                background: active ? 'var(--bg3)' : 'transparent',
                textDecoration: 'none',
                transition: 'background 0.15s, color 0.15s',
              }}
            >
              {label}
            </Link>
          )
        })}
      </div>

      <div style={{ flex: 1 }} />

      <Link
        to="/volunteer"
        style={{
          padding: '5px 14px',
          borderRadius: 3,
          fontSize: 11,
          fontWeight: 500,
          color: '#fff',
          background: 'var(--blue)',
          textDecoration: 'none',
          letterSpacing: '0.03em',
        }}
      >
        Add Your Room
      </Link>
    </nav>
  )
}
