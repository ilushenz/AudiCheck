// Main app page — three-column shell (Phase 0: static placeholders)
import { Link } from 'react-router-dom'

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

const PLACEHOLDER_ROOMS = [
  { id: 'a', name: 'Kresge Auditorium', building: 'Main Campus', seats: 847, grade: 'D' },
  { id: 'b', name: 'Sciences Hall 101', building: 'Science Complex', seats: 240, grade: 'B' },
  { id: 'c', name: 'Whitman Forum', building: 'Arts & Culture Ctr', seats: 1380, grade: 'A' },
  { id: 'd', name: 'Engineering LH-B', building: 'Thornton Engineering', seats: 378, grade: 'C' },
  { id: 'e', name: 'Humanities 215', building: 'Humanities Block', seats: 94, grade: 'F' },
]

const GRADE_COL: Record<string, string> = {
  A: 'var(--green)',
  'B+': 'oklch(0.65 0.14 168)',
  B: 'oklch(0.65 0.14 168)',
  C: 'var(--amber)',
  D: 'oklch(0.62 0.15 35)',
  F: 'var(--red)',
}

function TopBar() {
  return (
    <div
      style={{
        height: 42,
        borderBottom: '1px solid var(--bd)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 16px',
        gap: 16,
        background: 'var(--bg1)',
        flexShrink: 0,
      }}
    >
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
        <Logo />
        <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.04em', color: 'var(--t0)' }}>
          AudiCheck
        </span>
        <span style={{ fontSize: 9, fontFamily: 'IBM Plex Mono, monospace', color: 'var(--t2)', letterSpacing: '0.06em', marginLeft: 2 }}>
          v0.1
        </span>
      </Link>

      <div style={{ width: 1, height: 18, background: 'var(--bd)' }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <svg width="11" height="13" viewBox="0 0 11 13" fill="none">
          <rect x="1" y="1" width="7" height="11" rx="1" stroke="var(--t2)" strokeWidth="1" />
          <line x1="7" y1="1" x2="9" y2="3" stroke="var(--t2)" strokeWidth="1" />
          <line x1="7" y1="1" x2="7" y2="3" stroke="var(--t2)" strokeWidth="1" />
          <line x1="7" y1="3" x2="9" y2="3" stroke="var(--t2)" strokeWidth="1" />
        </svg>
        <span style={{ fontSize: 11, color: 'var(--t2)', fontStyle: 'italic' }}>
          No file uploaded
        </span>
      </div>

      <div style={{ flex: 1 }} />

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          padding: '3px 10px',
          background: 'var(--bg2)',
          border: '1px solid var(--bd)',
          borderRadius: 3,
        }}
      >
        <span style={{ fontSize: 10, color: 'var(--t2)' }}>No room selected</span>
      </div>

      <button
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          padding: '4px 12px',
          background: 'var(--bg3)',
          border: '1px solid var(--bd2)',
          borderRadius: 3,
          color: 'var(--t1)',
          fontSize: 11,
        }}
      >
        ↑ Upload Deck
      </button>
    </div>
  )
}

function LeftPanel() {
  return (
    <div
      style={{
        width: 272,
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        borderRight: '1px solid var(--bd)',
        background: 'var(--bg1)',
      }}
    >
      <div style={{ padding: '10px 14px 8px', borderBottom: '1px solid var(--bd)' }}>
        <div
          style={{
            fontSize: 9,
            fontFamily: 'IBM Plex Mono, monospace',
            color: 'var(--t2)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: 8,
          }}
        >
          Auditorium
        </div>
        <div style={{ position: 'relative' }}>
          <svg
            style={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
            width="13"
            height="13"
            viewBox="0 0 13 13"
          >
            <circle cx="5.5" cy="5.5" r="4" stroke="var(--t2)" strokeWidth="1.2" fill="none" />
            <line x1="8.5" y1="8.5" x2="12" y2="12" stroke="var(--t2)" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          <input
            disabled
            placeholder="Search rooms…"
            style={{
              width: '100%',
              background: 'var(--bg2)',
              border: '1px solid var(--bd)',
              borderRadius: 3,
              padding: '5px 8px 5px 26px',
              fontSize: 12,
              color: 'var(--t0)',
              outline: 'none',
            }}
          />
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '6px 0' }}>
        {PLACEHOLDER_ROOMS.map((room) => (
          <div
            key={room.id}
            style={{
              width: '100%',
              padding: '8px 14px',
              borderLeft: '2px solid transparent',
              display: 'flex',
              gap: 10,
              alignItems: 'center',
            }}
          >
            <div
              style={{
                width: 52,
                height: 35,
                background: 'var(--bg3)',
                borderRadius: 3,
                flexShrink: 0,
              }}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 500,
                  color: 'var(--t1)',
                  marginBottom: 2,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {room.name}
              </div>
              <div style={{ fontSize: 10, color: 'var(--t2)', marginBottom: 4 }}>{room.building}</div>
              <div style={{ fontSize: 9, fontFamily: 'IBM Plex Mono, monospace', color: 'var(--t2)' }}>
                {room.seats} seats
              </div>
            </div>
            <div
              style={{
                fontSize: 15,
                fontWeight: 700,
                fontFamily: 'IBM Plex Mono, monospace',
                color: GRADE_COL[room.grade] ?? 'var(--t2)',
                flexShrink: 0,
              }}
            >
              {room.grade}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          borderTop: '1px solid var(--bd)',
          padding: '10px 14px',
          background: 'var(--bg0)',
          fontSize: 10,
          color: 'var(--t2)',
          fontStyle: 'italic',
          textAlign: 'center',
        }}
      >
        Select a room to see projector specs
      </div>
    </div>
  )
}

function CenterPanel() {
  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        background: 'var(--bg0)',
        minWidth: 0,
      }}
    >
      {/* Toolbar */}
      <div
        style={{
          height: 38,
          borderBottom: '1px solid var(--bd)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 14px',
          gap: 12,
          flexShrink: 0,
        }}
      >
        <div
          style={{
            fontSize: 9,
            fontFamily: 'IBM Plex Mono, monospace',
            color: 'var(--t2)',
            letterSpacing: '0.1em',
          }}
        >
          SLIDE — / —
        </div>
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: 11, color: 'var(--t2)', padding: '3px 8px' }}>◀ PREV</span>
        <span style={{ fontSize: 11, color: 'var(--t2)', padding: '3px 8px' }}>NEXT ▶</span>
        <div style={{ width: 1, height: 16, background: 'var(--bd)' }} />
        <div
          style={{
            fontSize: 9,
            fontFamily: 'IBM Plex Mono, monospace',
            color: 'var(--t2)',
            letterSpacing: '0.06em',
          }}
        >
          ← DRAG TO COMPARE →
        </div>
      </div>

      {/* Slide viewer placeholder */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 18,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: '100%',
            aspectRatio: '16/9',
            maxHeight: '100%',
            background: 'var(--bg2)',
            border: '1px solid var(--bd)',
            borderRadius: 3,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
          }}
        >
          <div
            style={{
              width: 56,
              height: 40,
              background: 'var(--bg3)',
              borderRadius: 3,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--t2)',
              fontSize: 18,
            }}
          >
            ▣
          </div>
          <div
            style={{
              textAlign: 'center',
              fontSize: 11,
              color: 'var(--t2)',
              lineHeight: 1.6,
              fontFamily: 'IBM Plex Mono, monospace',
            }}
          >
            Upload a PDF to preview slides
            <br />
            <span style={{ fontSize: 9 }}>Drag &amp; drop or click Upload Deck above</span>
          </div>
        </div>
      </div>

      {/* Slide strip placeholder */}
      <div
        style={{
          borderTop: '1px solid var(--bd)',
          background: 'var(--bg0)',
          padding: '8px 12px',
          display: 'flex',
          gap: 8,
          overflowX: 'auto',
        }}
      >
        {[1, 2, 3, 4, 5].map((n) => (
          <div
            key={n}
            style={{
              flexShrink: 0,
              width: 96,
              border: '1.5px solid var(--bd)',
              borderRadius: 3,
              overflow: 'hidden',
              background: 'var(--bg2)',
            }}
          >
            <div
              style={{
                aspectRatio: '16/9',
                background: 'var(--bg3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 9,
                color: 'var(--t2)',
                fontFamily: 'IBM Plex Mono, monospace',
              }}
            >
              {n}
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '3px 5px',
                background: 'var(--bg1)',
              }}
            >
              <span style={{ fontSize: 8, color: 'var(--t2)' }}>Slide {n}</span>
              <span style={{ fontSize: 9, fontFamily: 'IBM Plex Mono, monospace', color: 'var(--t2)' }}>—</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function RightPanel() {
  return (
    <div
      style={{
        width: 282,
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        borderLeft: '1px solid var(--bd)',
        background: 'var(--bg1)',
        overflow: 'hidden',
      }}
    >
      <div style={{ padding: '10px 14px 8px', borderBottom: '1px solid var(--bd)' }}>
        <div
          style={{
            fontSize: 9,
            fontFamily: 'IBM Plex Mono, monospace',
            color: 'var(--t2)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: 8,
          }}
        >
          Legibility Report
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          {/* Grade ring placeholder */}
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              border: '5px solid var(--bg4)',
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 11,
              color: 'var(--t2)',
              fontFamily: 'IBM Plex Mono, monospace',
            }}
          >
            —
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, color: 'var(--t2)', marginBottom: 4 }}>Select a room and</div>
            <div style={{ fontSize: 11, color: 'var(--t2)' }}>upload slides to see</div>
            <div style={{ fontSize: 11, color: 'var(--t2)' }}>your legibility report</div>
          </div>
        </div>
      </div>

      {/* Output characteristics placeholder */}
      <div style={{ padding: '10px 14px', borderBottom: '1px solid var(--bd)' }}>
        <div
          style={{
            fontSize: 9,
            fontFamily: 'IBM Plex Mono, monospace',
            color: 'var(--t2)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: 8,
          }}
        >
          Output Characteristics
        </div>
        {['Brightness', 'Contrast', 'Color Gamut', 'Ambient Rej.'].map((label) => (
          <div key={label} style={{ marginBottom: 10 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: 4,
              }}
            >
              <span style={{ fontSize: 10, color: 'var(--t1)' }}>{label}</span>
              <span style={{ fontSize: 10, fontFamily: 'IBM Plex Mono, monospace', color: 'var(--t2)' }}>—</span>
            </div>
            <div
              style={{
                width: '100%',
                height: 4,
                background: 'var(--bg4)',
                borderRadius: 2,
              }}
            />
          </div>
        ))}
      </div>

      {/* Per-slide placeholder */}
      <div style={{ flex: 1, padding: '10px 14px', overflow: 'auto' }}>
        <div
          style={{
            fontSize: 9,
            fontFamily: 'IBM Plex Mono, monospace',
            color: 'var(--t2)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: 8,
          }}
        >
          Issues Detected — —
        </div>
        <div style={{ fontSize: 11, color: 'var(--t2)', fontStyle: 'italic', lineHeight: 1.6 }}>
          No data yet. Upload a file and select an auditorium to generate the report.
        </div>
      </div>

      <div style={{ borderTop: '1px solid var(--bd)', padding: '10px 14px' }}>
        <button
          disabled
          style={{
            width: '100%',
            background: 'var(--bg3)',
            color: 'var(--t2)',
            padding: '7px 0',
            fontSize: 11,
            fontWeight: 500,
            borderRadius: 3,
            letterSpacing: '0.04em',
            cursor: 'not-allowed',
          }}
        >
          Export Report PDF
        </button>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <title>AudiCheck — Check Slides</title>
      <TopBar />
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        <LeftPanel />
        <CenterPanel />
        <RightPanel />
      </div>
    </div>
  )
}
