import { subjects } from '../data/mockData'

const BackIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
)

export default function ProgramDetails({ program, navigate }) {
  const statusClass = program.status === 'active' ? 'badge-active'
    : program.status === 'phased out' ? 'badge-phased'
    : 'badge-review'

  const yearLabels = { 1: '1st Year', 2: '2nd Year', 3: '3rd Year', 4: '4th Year', 5: '5th Year', 6: '6th Year' }
  const years = Object.keys(program.yearLevels || {}).map(Number).sort()

  const getSubjectTitle = (code) => {
    const s = subjects.find(sub => sub.code === code)
    return s ? s.title : code
  }

  return (
    <div className="animate-in">
      <button className="btn btn-back" style={{ marginBottom: 24, display: 'flex', alignItems: 'center', gap: 6 }}
        onClick={() => navigate('programs')}>
        <BackIcon /> Back to Programs
      </button>

      <div className="details-header">
        <div className="details-header-info" style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent-light)' }}>
              {program.code}
            </span>
            <span className={`badge ${statusClass}`}>{program.status}</span>
          </div>
          <h1>{program.name}</h1>
        </div>
      </div>

      {/* Info Grid */}
      <div className="details-section">
        <h3>Program Information</h3>
        <div className="detail-grid" style={{ marginBottom: 16 }}>
          <div className="detail-item">
            <label>Program Code</label>
            <span>{program.code}</span>
          </div>
          <div className="detail-item">
            <label>Program Type</label>
            <span>{program.type}</span>
          </div>
          <div className="detail-item">
            <label>Duration</label>
            <span>{program.duration} {program.duration === 1 ? 'Year' : 'Years'}</span>
          </div>
          <div className="detail-item">
            <label>Total Units Required</label>
            <span>{program.totalUnits}</span>
          </div>
        </div>
        {program.description && (
          <div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>{program.description}</p>
          </div>
        )}
      </div>

      {/* Year Levels */}
      {years.length > 0 && (
        <div className="details-section">
          <h3>Curriculum by Year Level</h3>
          {years.map(year => (
            <div key={year} className="year-section">
              <h4>{yearLabels[year] || `Year ${year}`}</h4>
              <div className="subject-chips">
                {(program.yearLevels[year] || []).map(code => (
                  <div
                    key={code}
                    className="subject-chip"
                    onClick={() => {
                      const s = subjects.find(sub => sub.code === code)
                      if (s) navigate('subject-details', s)
                    }}
                    title={getSubjectTitle(code)}
                  >
                    <span style={{ fontWeight: 700, color: 'var(--blue)' }}>{code}</span>
                    {' '}
                    <span style={{ fontSize: '0.75rem' }}>{getSubjectTitle(code) !== code ? `— ${getSubjectTitle(code)}` : ''}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
