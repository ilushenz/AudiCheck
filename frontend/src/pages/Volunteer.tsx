// Volunteer submission form — Phase 0: static multi-step shell
import NavBar from '../components/NavBar'

const STEPS = ['Room Details', 'Photo Uploads', 'Review & Submit']

function StepIndicator({ current }: { current: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 0, marginBottom: 32 }}>
      {STEPS.map((label, i) => {
        const done = i < current
        const active = i === current
        return (
          <div key={label} style={{ display: 'flex', alignItems: 'center', flex: i < STEPS.length - 1 ? 1 : 0 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 11,
                  fontFamily: 'IBM Plex Mono, monospace',
                  fontWeight: 500,
                  background: done
                    ? 'var(--green)'
                    : active
                    ? 'var(--blue)'
                    : 'var(--bg3)',
                  color: done || active ? '#000' : 'var(--t2)',
                  border: `1.5px solid ${done ? 'var(--green)' : active ? 'var(--blue)' : 'var(--bd2)'}`,
                  transition: 'background 0.2s, border-color 0.2s',
                }}
              >
                {done ? '✓' : i + 1}
              </div>
              <span
                style={{
                  fontSize: 9,
                  fontFamily: 'IBM Plex Mono, monospace',
                  color: active ? 'var(--t0)' : 'var(--t2)',
                  whiteSpace: 'nowrap',
                  letterSpacing: '0.06em',
                }}
              >
                {label.toUpperCase()}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                style={{
                  flex: 1,
                  height: 1,
                  background: done ? 'var(--green)' : 'var(--bd)',
                  margin: '0 8px',
                  marginBottom: 22,
                  transition: 'background 0.2s',
                }}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

function FieldRow({ label, hint, disabled = true }: { label: string; hint?: string; disabled?: boolean }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ fontSize: 11, color: 'var(--t1)', display: 'block', marginBottom: 5 }}>
        {label}
      </label>
      <input
        disabled={disabled}
        placeholder={hint ?? label}
        style={{
          width: '100%',
          background: 'var(--bg2)',
          border: '1px solid var(--bd)',
          borderRadius: 3,
          padding: '7px 10px',
          fontSize: 12,
          color: 'var(--t0)',
          outline: 'none',
        }}
      />
    </div>
  )
}

function UploadZone({ label, required }: { label: string; required?: boolean }) {
  return (
    <div
      style={{
        border: '1px dashed var(--bd2)',
        borderRadius: 4,
        padding: '20px 16px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 6,
        background: 'var(--bg2)',
        marginBottom: 12,
      }}
    >
      <div style={{ fontSize: 18, color: 'var(--t2)' }}>↑</div>
      <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--t1)' }}>
        {label}
        {required && (
          <span style={{ color: 'var(--red)', marginLeft: 4 }}>*</span>
        )}
      </div>
      <div style={{ fontSize: 9, color: 'var(--t2)', fontFamily: 'IBM Plex Mono, monospace' }}>
        JPG / PNG · min 2MP · drag &amp; drop or click
      </div>
    </div>
  )
}

export default function Volunteer() {
  const currentStep = 0 // Phase 0: static, always show step 1

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <title>AudiCheck — Add Your Auditorium</title>
      <NavBar />

      <div style={{ flex: 1, overflowY: 'auto', padding: '40px 24px' }}>
        <div style={{ maxWidth: 640, margin: '0 auto' }}>
          {/* Page title */}
          <div
            style={{
              fontSize: 9,
              fontFamily: 'IBM Plex Mono, monospace',
              color: 'var(--t2)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: 8,
            }}
          >
            Volunteer Program
          </div>
          <h1
            style={{
              fontSize: 22,
              fontWeight: 500,
              color: 'var(--t0)',
              letterSpacing: '-0.01em',
              marginBottom: 8,
            }}
          >
            Add Your Auditorium
          </h1>
          <p style={{ fontSize: 12, color: 'var(--t2)', marginBottom: 32, lineHeight: 1.6 }}>
            Help others by photographing our calibration chart in your room. We'll derive the
            color transform and add it to the database.
          </p>

          <StepIndicator current={currentStep} />

          {/* Step 1: Room Details */}
          <div
            style={{
              background: 'var(--bg1)',
              border: '1px solid var(--bd)',
              borderRadius: 6,
              padding: '24px',
              marginBottom: 16,
            }}
          >
            <div
              style={{
                fontSize: 9,
                fontFamily: 'IBM Plex Mono, monospace',
                color: 'var(--t2)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: 18,
              }}
            >
              Step 1 — Room Details
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
              <div style={{ gridColumn: '1 / -1' }}>
                <FieldRow label="University name" hint="e.g. University of Michigan" />
              </div>
              <FieldRow label="Room / hall name" hint="e.g. Engineering LH-B" />
              <FieldRow label="Capacity" hint="e.g. 378" />
              <FieldRow label="City" hint="e.g. Ann Arbor" />
              <FieldRow label="Country" hint="e.g. USA" />
              <FieldRow label="Projector make" hint="e.g. Epson" />
              <FieldRow label="Projector model" hint="e.g. Pro G7500U" />
              <FieldRow label="Screen width (m)" hint="e.g. 5.2" />
              <FieldRow label="Screen height (m)" hint="e.g. 2.9" />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 11, color: 'var(--t1)', display: 'block', marginBottom: 5 }}>
                Ambient light level
              </label>
              <div style={{ display: 'flex', gap: 8 }}>
                {['Dim', 'Moderate', 'Bright'].map((lvl) => (
                  <button
                    key={lvl}
                    disabled
                    style={{
                      flex: 1,
                      padding: '6px',
                      fontSize: 11,
                      color: 'var(--t2)',
                      background: 'var(--bg2)',
                      border: '1px solid var(--bd)',
                      borderRadius: 3,
                      cursor: 'default',
                    }}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Step 2 preview: Photo Uploads */}
          <div
            style={{
              background: 'var(--bg1)',
              border: '1px solid var(--bd)',
              borderRadius: 6,
              padding: '24px',
              marginBottom: 16,
              opacity: 0.45,
            }}
          >
            <div
              style={{
                fontSize: 9,
                fontFamily: 'IBM Plex Mono, monospace',
                color: 'var(--t2)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: 18,
              }}
            >
              Step 2 — Photo Uploads
            </div>
            <UploadZone label="Calibration chart — center of audience" required />
            <UploadZone label="Calibration chart — back row" required />
            <UploadZone label="Wide-angle room photo" required />
          </div>

          {/* Step 3 preview: Review & Submit */}
          <div
            style={{
              background: 'var(--bg1)',
              border: '1px solid var(--bd)',
              borderRadius: 6,
              padding: '24px',
              marginBottom: 24,
              opacity: 0.3,
            }}
          >
            <div
              style={{
                fontSize: 9,
                fontFamily: 'IBM Plex Mono, monospace',
                color: 'var(--t2)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: 18,
              }}
            >
              Step 3 — Review &amp; Submit
            </div>
            <div style={{ fontSize: 11, color: 'var(--t2)', fontStyle: 'italic' }}>
              Review your submission and confirm before sending.
            </div>
          </div>

          {/* Navigation */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
            <button
              disabled
              style={{
                padding: '8px 20px',
                fontSize: 12,
                color: 'var(--t2)',
                background: 'var(--bg2)',
                border: '1px solid var(--bd)',
                borderRadius: 3,
                cursor: 'not-allowed',
              }}
            >
              Back
            </button>
            <button
              disabled
              style={{
                padding: '8px 24px',
                fontSize: 12,
                fontWeight: 500,
                color: '#fff',
                background: 'var(--blue)',
                borderRadius: 3,
                cursor: 'not-allowed',
                opacity: 0.5,
              }}
            >
              Continue →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
