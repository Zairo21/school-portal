export default function ProgramCard({ program, onClick }) {
  const statusClass = program.status === 'active' ? 'badge-active'
    : program.status === 'phased out' ? 'badge-phased'
    : program.status === 'under review' ? 'badge-review'
    : 'badge-inactive'

  return (
    <div className="program-card" onClick={() => onClick(program)}>
      <div className="program-card-code">
        <span>{program.code}</span>
        <span className={`badge ${statusClass}`}>{program.status}</span>
      </div>
      <h3>{program.name}</h3>
      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
        {program.description.slice(0, 90)}...
      </p>
      <div className="program-card-meta">
        <div className="meta-item">
          <span>🎓</span>
          <span>{program.type}</span>
        </div>
        <div className="meta-item">
          <span>⏱️</span>
          <span>{program.duration} {program.duration === 1 ? 'Year' : 'Years'}</span>
        </div>
        <div className="meta-item">
          <span>📋</span>
          <span>{program.totalUnits} Units</span>
        </div>
      </div>
    </div>
  )
}
