import { useState } from 'react'
import Dashboard from './components/Dashboard'
import ProgramList from './components/ProgramList'
import ProgramDetails from './components/ProgramDetails'
import SubjectList from './components/SubjectList'
import SubjectDetails from './components/SubjectDetails'

const IconDashboard = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
    <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
  </svg>
)
const IconProgram = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
)
const IconSubject = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
  </svg>
)

export default function App() {
  const [page, setPage] = useState('dashboard')
  const [selectedProgram, setSelectedProgram] = useState(null)
  const [selectedSubject, setSelectedSubject] = useState(null)

  const navigate = (p, data = null) => {
    setPage(p)
    if (p === 'program-details') setSelectedProgram(data)
    if (p === 'subject-details') setSelectedSubject(data)
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <IconDashboard /> },
    { id: 'programs', label: 'Programs', icon: <IconProgram /> },
    { id: 'subjects', label: 'Subjects', icon: <IconSubject /> },
  ]

  const currentPage = ['program-details'].includes(page) ? 'programs'
    : ['subject-details'].includes(page) ? 'subjects'
    : page

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <h2>AcadPortal</h2>
          <p>Academic Management</p>
        </div>
        <nav className="sidebar-nav">
          <label>Menu</label>
          {navItems.map(item => (
            <button
              key={item.id}
              className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => navigate(item.id)}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="main-content">
        {page === 'dashboard' && <Dashboard navigate={navigate} />}
        {page === 'programs' && <ProgramList navigate={navigate} />}
        {page === 'program-details' && selectedProgram && (
          <ProgramDetails program={selectedProgram} navigate={navigate} />
        )}
        {page === 'subjects' && <SubjectList navigate={navigate} />}
        {page === 'subject-details' && selectedSubject && (
          <SubjectDetails subject={selectedSubject} navigate={navigate} />
        )}
      </main>
    </div>
  )
}
