import { programs, subjects } from '../data/mockData'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'

const COLORS = ['#c9a84c', '#4a90d9', '#3fb68e', '#9b72d6']

export default function Dashboard({ navigate }) {
  const totalPrograms = programs.length
  const totalSubjects = subjects.length
  const activePrograms = programs.filter(p => p.status === 'active').length
  const inactivePrograms = programs.filter(p => p.status !== 'active').length

  const subjectsByTerm = [
    { name: '1st Sem', value: subjects.filter(s => s.semester === '1st').length },
    { name: '2nd Sem', value: subjects.filter(s => s.semester === '2nd').length },
    { name: 'Both', value: subjects.filter(s => s.semester === 'both').length },
  ]

  const withPrereqs = subjects.filter(s => s.prerequisites.length > 0).length
  const withoutPrereqs = subjects.filter(s => s.prerequisites.length === 0).length

  const prereqData = [
    { name: 'With Pre-reqs', value: withPrereqs },
    { name: 'No Pre-reqs', value: withoutPrereqs },
  ]

  const programStatusData = [
    { name: 'Active', value: activePrograms },
    { name: 'Inactive', value: inactivePrograms },
  ]

  const recentPrograms = [...programs].slice(-3).reverse()
  const recentSubjects = [...subjects].slice(-4).reverse()

  const stats = [
    { label: 'Total Programs', value: totalPrograms, color: 'gold', icon: '📚' },
    { label: 'Total Subjects', value: totalSubjects, color: 'blue', icon: '📖' },
    { label: 'Active Programs', value: activePrograms, color: 'green', icon: '✅' },
    { label: 'Inactive Programs', value: inactivePrograms, color: 'purple', icon: '⏸️' },
  ]

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ background: '#1c2230', border: '1px solid #2a3244', borderRadius: 8, padding: '8px 14px', fontSize: '0.82rem' }}>
          <p style={{ color: '#e6edf3', fontWeight: 600 }}>{payload[0].name}: {payload[0].value}</p>
        </div>
      )
    }
    return null
  }

  return (
    <div>
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Overview of academic programs and subjects</p>
      </div>

      {/* Stat Cards */}
      <div className="grid-4" style={{ marginBottom: 32 }}>
        {stats.map((s, i) => (
          <div key={s.label} className={`stat-card ${s.color}`} style={{ animationDelay: `${i * 0.07}s` }}>
            <div className={`stat-icon ${s.color}`}>{s.icon}</div>
            <div className="stat-number">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid-2" style={{ marginBottom: 28 }}>
        <div className="details-section chart-wrapper">
          <h3>Subjects per Semester</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={subjectsByTerm} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <XAxis dataKey="name" tick={{ fill: '#7d8fa8', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#7d8fa8', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" fill="#c9a84c" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="details-section chart-wrapper">
          <h3>Program Status</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={programStatusData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={4} dataKey="value">
                {programStatusData.map((entry, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '0.8rem', color: '#7d8fa8' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Pre-reqs chart + Recent rows */}
      <div className="grid-2" style={{ marginBottom: 28 }}>
        <div className="details-section chart-wrapper">
          <h3>Subjects with Pre-requisites</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={prereqData} cx="50%" cy="50%" outerRadius={70} paddingAngle={4} dataKey="value">
                <Cell fill="#4a90d9" />
                <Cell fill="#2a3244" />
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '0.8rem', color: '#7d8fa8' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="details-section">
          <h3>Recently Added Programs</h3>
          <div className="recent-list">
            {recentPrograms.map(p => (
              <div key={p.id} className="recent-item" onClick={() => navigate('program-details', p)}>
                <div className="recent-item-info">
                  <span className="recent-item-code">{p.code}</span>
                  <span className="recent-item-name">{p.name}</span>
                </div>
                <span className={`badge badge-${p.status === 'active' ? 'active' : p.status === 'phased out' ? 'phased' : 'review'}`}>
                  {p.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Subjects */}
      <div className="details-section">
        <h3>Recently Added Subjects</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
          {recentSubjects.map(s => (
            <div key={s.id} className="recent-item" onClick={() => navigate('subject-details', s)}>
              <div className="recent-item-info">
                <span className="recent-item-code" style={{ color: '#4a90d9' }}>{s.code}</span>
                <span className="recent-item-name">{s.title}</span>
              </div>
              <span className={`badge badge-${s.semester === '1st' ? '1st' : s.semester === '2nd' ? '2nd' : 'both'}`}>
                {s.semester === 'both' ? 'Both' : `${s.semester} Sem`}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
