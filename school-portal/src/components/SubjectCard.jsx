export default function SubjectCard({ subject, onClick }) {
  const semClass = subject.semester === '1st' ? 'badge-1st'
    : subject.semester === '2nd' ? 'badge-2nd'
    : 'badge-both'
  const semLabel = subject.semester === 'both' ? 'Both Semesters'
    : subject.semester === '1st' ? '1st Semester' : '2nd Semester'

  return (
    <div className="subject-card" onClick={() => onClick(subject)}>
      <div className="subject-card-code">
        <span>{subject.code}</span>
        <span className={`badge ${semClass}`}>{semLabel}</span>
      </div>
      <h3>{subject.title}</h3>
      {subject.description && (
        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
          {subject.description.slice(0, 80)}...
        </p>
      )}
      <div className="subject-card-meta">
        <div className="meta-item">
          <span>📋</span>
          <span>{subject.units} Units</span>
        </div>
        <div className="meta-item">
          <span>🎓</span>
          <span>{subject.program}</span>
        </div>
        {subject.prerequisites.length > 0 && (
          <div className="meta-item">
            <span>🔗</span>
            <span>{subject.prerequisites.length} Pre-req{subject.prerequisites.length > 1 ? 's' : ''}</span>
          </div>
        )}
      </div>
    </div>
  )
}
