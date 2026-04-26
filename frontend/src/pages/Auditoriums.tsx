// Auditoriums directory — Phase 0: static shell with placeholder cards
import NavBar from '../components/NavBar'

const PLACEHOLDER_CARDS = [
  { name: 'Kresge Auditorium', city: 'Cambridge', country: 'USA', seats: 847, grade: 'D', projector: 'NEC PA803U', ambient: 'High' },
  { name: 'Sciences Hall 101', city: 'Boston', country: 'USA', seats: 240, grade: 'B', projector: 'BenQ LU951ST', ambient: 'Medium' },
  { name: 'Whitman Forum', city: 'Chicago', country: 'USA', seats: 1380, grade: 'A', projector: 'Barco DP2K-15C', ambient: 'Controlled' },
  { name: 'Engineering LH-B', city: 'Ann Arbor', country: 'USA', seats: 378, grade: 'C', projector: 'Epson Pro G7500U', ambient: 'Medium' },
  { name: 'Humanities 215', city: 'Madison', country: 'USA', seats: 94, grade: 'F', projector: 'Sony VPL-EW435', ambient: 'High' },
]

const GRADE_COL: Record<string, string> = {
  A: 'var(--green)',
  'B+': 'oklch(0.65 0.14 168)',
  B: 'oklch(0.65 0.14 168)',
  C: 'var(--amber)',
  D: 'oklch(0.62 0.15 35)',
  F: 'var(--red)',
}

const AMBIENT_COL: Record<string, string> = {
  Controlled: 'var(--green)',
  Low: 'var(--green)',
  Medium: 'var(--amber)',
  High: 'var(--red)',
}

export default function Auditoriums() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <title>AudiCheck — Auditoriums</title>
      <NavBar />

      {/* Page header */}
      <div
        style={{
          padding: '20px 28px 0',
          borderBottom: '1px solid var(--bd)',
          background: 'var(--bg1)',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            gap: 16,
            marginBottom: 16,
            flexWrap: 'wrap',
          }}
        >
          <div>
            <div
              style={{
                fontSize: 9,
                fontFamily: 'IBM Plex Mono, monospace',
                color: 'var(--t2)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: 6,
              }}
            >
              Directory
            </div>
            <h1
              style={{
                fontSize: 20,
                fontWeight: 500,
                color: 'var(--t0)',
                letterSpacing: '-0.01em',
              }}
            >
              Registered Auditoriums
            </h1>
          </div>
          <div style={{ flex: 1 }} />
          {/* Search box */}
          <div style={{ position: 'relative' }}>
            <svg
              style={{
                position: 'absolute',
                left: 9,
                top: '50%',
                transform: 'translateY(-50%)',
                pointerEvents: 'none',
              }}
              width="13"
              height="13"
              viewBox="0 0 13 13"
            >
              <circle cx="5.5" cy="5.5" r="4" stroke="var(--t2)" strokeWidth="1.2" fill="none" />
              <line x1="8.5" y1="8.5" x2="12" y2="12" stroke="var(--t2)" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
            <input
              disabled
              placeholder="Search by university or city…"
              style={{
                background: 'var(--bg2)',
                border: '1px solid var(--bd)',
                borderRadius: 3,
                padding: '6px 10px 6px 28px',
                fontSize: 12,
                color: 'var(--t0)',
                outline: 'none',
                width: 260,
              }}
            />
          </div>
        </div>

        {/* Filter strip */}
        <div style={{ display: 'flex', gap: 6, paddingBottom: 1 }}>
          {['All', 'Grade A–B', 'Grade C', 'Grade D–F', 'Controlled Ambient'].map((f) => (
            <button
              key={f}
              disabled
              style={{
                padding: '4px 12px',
                fontSize: 11,
                color: 'var(--t2)',
                border: '1px solid var(--bd)',
                borderBottom: 'none',
                borderRadius: '3px 3px 0 0',
                background: f === 'All' ? 'var(--bg0)' : 'var(--bg1)',
                cursor: 'default',
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: 24,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 16,
          alignContent: 'start',
        }}
      >
        {PLACEHOLDER_CARDS.map((room) => (
          <div
            key={room.name}
            style={{
              background: 'var(--bg1)',
              border: '1px solid var(--bd)',
              borderRadius: 4,
              overflow: 'hidden',
            }}
          >
            {/* Room thumbnail placeholder */}
            <div
              style={{
                aspectRatio: '16/7',
                background: 'var(--bg3)',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {/* Screen placeholder */}
              <div
                style={{
                  width: '70%',
                  height: '40%',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 2,
                }}
              />
              {/* Grade badge */}
              <div
                style={{
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  background: GRADE_COL[room.grade] ?? 'var(--t2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 11,
                  fontWeight: 700,
                  fontFamily: 'IBM Plex Mono, monospace',
                  color: '#000',
                }}
              >
                {room.grade}
              </div>
            </div>

            {/* Card body */}
            <div style={{ padding: '12px 14px' }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--t0)', marginBottom: 2 }}>
                {room.name}
              </div>
              <div style={{ fontSize: 10, color: 'var(--t2)', marginBottom: 10 }}>
                {room.city}, {room.country}
              </div>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
                <div style={{ fontSize: 9, fontFamily: 'IBM Plex Mono, monospace', color: 'var(--t2)' }}>
                  {room.seats} seats
                </div>
                <span style={{ color: 'var(--bd2)', fontSize: 10 }}>·</span>
                <div style={{ fontSize: 9, fontFamily: 'IBM Plex Mono, monospace', color: 'var(--t2)' }}>
                  {room.projector}
                </div>
              </div>

              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: AMBIENT_COL[room.ambient] ?? 'var(--t2)',
                    flexShrink: 0,
                  }}
                />
                <span style={{ fontSize: 9, color: 'var(--t2)' }}>
                  {room.ambient} ambient
                </span>
              </div>
            </div>
          </div>
        ))}

        {/* "Add yours" card */}
        <a
          href="/volunteer"
          style={{
            background: 'transparent',
            border: '1px dashed var(--bd2)',
            borderRadius: 4,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
            textDecoration: 'none',
            gap: 8,
            minHeight: 180,
          }}
        >
          <div style={{ fontSize: 22, color: 'var(--t2)' }}>+</div>
          <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--t1)' }}>Add Your Auditorium</div>
          <div style={{ fontSize: 10, color: 'var(--t2)', textAlign: 'center', lineHeight: 1.5 }}>
            Photograph the calibration chart in your room and submit it as a volunteer
          </div>
        </a>
      </div>
    </div>
  )
}
