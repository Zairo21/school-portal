import { useState } from 'react'
import { subjects as initialSubjects, programs } from '../data/mockData'
import SubjectCard from './SubjectCard'
import FilterBar from './FilterBar'

export default function SubjectList({ navigate }) {
  const [subjects, setSubjects] = useState(initialSubjects)
  const [search, setSearch] = useState('')
  const [semFilter, setSemFilter] = useState('all')
  const [unitFilter, setUnitFilter] = useState('all')
  const [prereqFilter, setPrereqFilter] = useState('all')
  const [programFilter, setProgramFilter] = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({
    code: '', title: '', units: 3, semester: '1st', program: 'BSIT',
    description: '', prerequisites: '', corequisites: '', yearLevel: 1
  })

  const filtered = subjects.filter(s => {
    const matchSearch = s.title.toLowerCase().includes(search.toLowerCase()) || s.code.toLowerCase().includes(search.toLowerCase())
    const matchSem = semFilter === 'all' || s.semester === semFilter
    const matchUnit = unitFilter === 'all' || String(s.units) === unitFilter
    const matchPrereq = prereqFilter === 'all'
      || (prereqFilter === 'with' && s.prerequisites.length > 0)
      || (prereqFilter === 'without' && s.prerequisites.length === 0)
    const matchProg = programFilter === 'all' || s.program === programFilter
    return matchSearch && matchSem && matchUnit && matchPrereq && matchProg
  })

  const handleAdd = () => {
    if (!form.code || !form.title) return
    const newSubject = {
      ...form,
      id: subjects.length + 1,
      units: Number(form.units),
      yearLevel: Number(form.yearLevel),
      prerequisites: form.prerequisites ? form.prerequisites.split(',').map(s => s.trim()).filter(Boolean) : [],
      corequisites: form.corequisites ? form.corequisites.split(',').map(s => s.trim()).filter(Boolean) : [],
    }
    setSubjects(prev => [...prev, newSubject])
    setShowModal(false)
    setForm({ code: '', title: '', units: 3, semester: '1st', program: 'BSIT', description: '', prerequisites: '', corequisites: '', yearLevel: 1 })
  }

  const uniquePrograms = [...new Set(subjects.map(s => s.program))]
  const uniqueUnits = [...new Set(subjects.map(s => s.units))].sort((a, b) => a - b)

  const filters = [
    {
      key: 'sem', value: semFilter, onChange: setSemFilter,
      options: [
        { value: 'all', label: 'All Semesters' },
        { value: '1st', label: '1st Semester' },
        { value: '2nd', label: '2nd Semester' },
        { value: 'both', label: 'Both' },
      ]
    },
    {
      key: 'units', value: unitFilter, onChange: setUnitFilter,
      options: [
        { value: 'all', label: 'All Units' },
        ...uniqueUnits.map(u => ({ value: String(u), label: `${u} Units` }))
      ]
    },
    {
      key: 'prereq', value: prereqFilter, onChange: setPrereqFilter,
      options: [
        { value: 'all', label: 'Pre-reqs: All' },
        { value: 'with', label: 'Has Pre-reqs' },
        { value: 'without', label: 'No Pre-reqs' },
      ]
    },
    {
      key: 'program', value: programFilter, onChange: setProgramFilter,
      options: [
        { value: 'all', label: 'All Programs' },
        ...uniquePrograms.map(p => ({ value: p, label: p }))
      ]
    }
  ]

  return (
    <div>
      <div className="page-header">
        <h1>Subject Offerings</h1>
        <p>Browse and manage all academic subjects</p>
      </div>

      <FilterBar
        search={search}
        setSearch={setSearch}
        filters={filters}
        onAdd={() => setShowModal(true)}
        addLabel="+ Add Subject"
      />

      <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 16 }}>
        Showing {filtered.length} of {subjects.length} subjects
      </p>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <h3>No subjects found</h3>
          <p>Try adjusting your search or filters</p>
        </div>
      ) : (
        <div className="grid-3">
          {filtered.map((s, i) => (
            <div key={s.id} style={{ animationDelay: `${i * 0.04}s` }}>
              <SubjectCard subject={s} onClick={(sub) => navigate('subject-details', sub)} />
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>Add Subject</h2>
            <p className="modal-subtitle">Fill in the details for the new subject</p>
            <div className="modal-row">
              <div className="modal-field">
                <label>Subject Code *</label>
                <input value={form.code} onChange={e => setForm(f => ({ ...f, code: e.target.value }))} placeholder="e.g., IT101" />
              </div>
              <div className="modal-field">
                <label>Units</label>
                <input type="number" value={form.units} onChange={e => setForm(f => ({ ...f, units: e.target.value }))} min={1} max={12} />
              </div>
            </div>
            <div className="modal-field">
              <label>Subject Title *</label>
              <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="e.g., Introduction to Computing" />
            </div>
            <div className="modal-row">
              <div className="modal-field">
                <label>Semester Offered</label>
                <select value={form.semester} onChange={e => setForm(f => ({ ...f, semester: e.target.value }))}>
                  <option value="1st">1st Semester</option>
                  <option value="2nd">2nd Semester</option>
                  <option value="both">Both</option>
                </select>
              </div>
              <div className="modal-field">
                <label>Year Level</label>
                <select value={form.yearLevel} onChange={e => setForm(f => ({ ...f, yearLevel: e.target.value }))}>
                  <option value={1}>1st Year</option>
                  <option value={2}>2nd Year</option>
                  <option value={3}>3rd Year</option>
                  <option value={4}>4th Year</option>
                </select>
              </div>
            </div>
            <div className="modal-field">
              <label>Program</label>
              <select value={form.program} onChange={e => setForm(f => ({ ...f, program: e.target.value }))}>
                {programs.map(p => <option key={p.id} value={p.code}>{p.code} — {p.name}</option>)}
              </select>
            </div>
            <div className="modal-field">
              <label>Pre-requisites (comma-separated codes)</label>
              <input value={form.prerequisites} onChange={e => setForm(f => ({ ...f, prerequisites: e.target.value }))} placeholder="e.g., IT101, IT102" />
            </div>
            <div className="modal-field">
              <label>Co-requisites (comma-separated codes)</label>
              <input value={form.corequisites} onChange={e => setForm(f => ({ ...f, corequisites: e.target.value }))} placeholder="e.g., IT203" />
            </div>
            <div className="modal-field">
              <label>Description</label>
              <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Subject description..." />
            </div>
            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleAdd}>Add Subject</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
