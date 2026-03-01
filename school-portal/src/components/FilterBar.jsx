const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
)

export default function FilterBar({ search, setSearch, filters = [], onAdd, addLabel = '+ Add' }) {
  return (
    <div className="filter-bar">
      <div className="search-wrapper">
        <SearchIcon />
        <input
          className="search-input"
          type="text"
          placeholder="Search..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>
      {filters.map(f => (
        <select key={f.key} className="filter-select" value={f.value} onChange={e => f.onChange(e.target.value)}>
          {f.options.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      ))}
      {onAdd && (
        <button className="btn btn-primary" onClick={onAdd}>{addLabel}</button>
      )}
    </div>
  )
}
