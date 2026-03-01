import { subjects } from '../data/mockData'

const BackIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
)

export default function SubjectDetails({ subject, navigate }) {
  const semClass = subject.semester === '1st' ? 'badge-1st'
    : subject.semester === '2nd' ? 'badge-2nd'
    : 'badge-both'
  const semLabel = subject.semester === 'both' ? 'Both Semesters'
    : subject.semester === '1st' ? '1st Semester' : '2nd Semester'

  const getSubjectTitle = (code) => {
    const s = subjects.find(sub => sub.code === code)
    return s ? s.title : null
  }

  const navigateToSubject = (code) => {
    const s = subjects.find(sub => sub.code === code)
    if (s) navigate('subject-details', s)
  }

  return (
    <div className="animate-in">
      <button className="btn btn-back" style={{ marginBottom: 24, display: 'flex', alignItems: 'center', gap: 6 }}
        onClick={() => navigate('subjects')}>
        <BackIcon /> Back to Subjects
      </button>

      <div className="details-header">
        <div className="details-header-info" style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--blue)' }}>
              {subject.code}
            </span>
            <span className={`badge ${semClass}`}>{semLabel}</span>
          </div>
          <h1>{subject.title}</h1>
        </div>
      </div>

      <div className="details-section">
        <h3>Subject Information</h3>
        <div className="detail-grid" style={{ marginBottom: 16 }}>
          <div className="detail-item">
            <label>Subject Code</label>
            <span>{subject.code}</span>
          </div>
          <div className="detail-item">
            <label>Units / Credits</label>
            <span>{subject.units} Units</span>
          </div>
          <div className="detail-item">
            <label>Semester / Term Offered</label>
            <span>{semLabel}</span>
          </div>
          <div className="detail-item">
            <label>Year Level</label>
            <span>
              {subject.yearLevel === 1 ? '1st Year'
                : subject.yearLevel === 2 ? '2nd Year'
                : subject.yearLevel === 3 ? '3rd Year'
                : subject.yearLevel === 4 ? '4th Year'
                : `Year ${subject.yearLevel}`}
            </span>
          </div>
          <div className="detail-item">
            <label>Program Assignment</label>
            <span>{subject.program}</span>
          </div>
        </div>
        {subject.description && (
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>{subject.description}</p>
        )}
      </div>

      <div className="grid-2">
        <div className="details-section">
          <h3>Pre-requisites</h3>
          {subject.prerequisites.length === 0 ? (
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>None</p>
          ) : (
            <div className="subject-chips">
              {subject.prerequisites.map(code => (
                <div key={code} className="subject-chip" onClick={() => navigateToSubject(code)}>
                  <span style={{ fontWeight: 700, color: 'var(--accent-light)' }}>{code}</span>
                  {getSubjectTitle(code) && (
                    <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'block' }}>{getSubjectTitle(code)}</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="details-section">
          <h3>Co-requisites</h3>
          {subject.corequisites.length === 0 ? (
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>None</p>
          ) : (
            <div className="subject-chips">
              {subject.corequisites.map(code => (
                <div key={code} className="subject-chip" onClick={() => navigateToSubject(code)}>
                  <span style={{ fontWeight: 700, color: 'var(--purple)' }}>{code}</span>
                  {getSubjectTitle(code) && (
                    <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'block' }}>{getSubjectTitle(code)}</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
