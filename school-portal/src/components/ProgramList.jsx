import { useState } from 'react'
import { programs as initialPrograms } from '../data/mockData'
import ProgramCard from './ProgramCard'
import FilterBar from './FilterBar'

export default function ProgramList({ navigate }) {
  const [programs, setPrograms] = useState(initialPrograms)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ code: '', name: '', type: "Bachelor's", duration: 4, totalUnits: '', status: 'active', description: '' })

  const filtered = programs.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.code.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'all' || p.status === statusFilter
    const matchType = typeFilter === 'all' || p.type === typeFilter
    return matchSearch && matchStatus && matchType
  })

  const handleAdd = () => {
    if (!form.code || !form.name) return
    const newProgram = {
      ...form,
      id: programs.length + 1,
      duration: Number(form.duration),
      totalUnits: Number(form.totalUnits),
      yearLevels: {}
    }
    setPrograms(prev => [...prev, newProgram])
    setShowModal(false)
    setForm({ code: '', name: '', type: "Bachelor's", duration: 4, totalUnits: '', status: 'active', description: '' })
  }

  const filters = [
    {
      key: 'status', value: statusFilter, onChange: setStatusFilter,
      options: [
        { value: 'all', label: 'All Statuses' },
        { value: 'active', label: 'Active' },
        { value: 'phased out', label: 'Phased Out' },
        { value: 'under review', label: 'Under Review' },
      ]
    },
    {
      key: 'type', value: typeFilter, onChange: setTypeFilter,
      options: [
        { value: 'all', label: 'All Types' },
        { value: "Bachelor's", label: "Bachelor's" },
        { value: 'Diploma', label: 'Diploma' },
        { value: "Master's", label: "Master's" },
      ]
    }
  ]

  return (
    <div>
      <div className="page-header">
        <h1>Program Offerings</h1>
        <p>Browse and manage all academic programs</p>
      </div>

      <FilterBar
        search={search}
        setSearch={setSearch}
        filters={filters}
        onAdd={() => setShowModal(true)}
        addLabel="+ Add Program"
      />

      {filtered.length === 0 ? (
        <div className="empty-state">
          <h3>No programs found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      ) : (
        <div className="grid-3">
          {filtered.map((p, i) => (
            <div key={p.id} style={{ animationDelay: `${i * 0.05}s` }}>
              <ProgramCard program={p} onClick={(prog) => navigate('program-details', prog)} />
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>Add Program</h2>
            <p className="modal-subtitle">Fill in the details for the new academic program</p>
            <div className="modal-row">
              <div className="modal-field">
                <label>Program Code *</label>
                <input value={form.code} onChange={e => setForm(f => ({ ...f, code: e.target.value }))} placeholder="e.g., BSIT" />
              </div>
              <div className="modal-field">
                <label>Program Type</label>
                <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
                  <option>Bachelor's</option>
                  <option>Diploma</option>
                  <option>Master's</option>
                  <option>Doctoral</option>
                </select>
              </div>
            </div>
            <div className="modal-field">
              <label>Program Name *</label>
              <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g., Bachelor of Science in Information Technology" />
            </div>
            <div className="modal-row">
              <div className="modal-field">
                <label>Duration (years)</label>
                <input type="number" value={form.duration} onChange={e => setForm(f => ({ ...f, duration: e.target.value }))} min={1} max={10} />
              </div>
              <div className="modal-field">
                <label>Total Units</label>
                <input type="number" value={form.totalUnits} onChange={e => setForm(f => ({ ...f, totalUnits: e.target.value }))} placeholder="e.g., 152" />
              </div>
            </div>
            <div className="modal-field">
              <label>Status</label>
              <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                <option value="active">Active</option>
                <option value="phased out">Phased Out</option>
                <option value="under review">Under Review</option>
              </select>
            </div>
            <div className="modal-field">
              <label>Description</label>
              <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Program description..." />
            </div>
            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleAdd}>Add Program</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
