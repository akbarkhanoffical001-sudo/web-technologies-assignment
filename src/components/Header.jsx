import { Menu, Search, Plus, ChevronRight } from 'lucide-react'

export default function Header({ search, onSearch, onAdd, onMenu, disabled }) {
  return (
    <header>
      <div className="flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-3 sm:px-5">
        <button className="lg:hidden" onClick={onMenu} aria-label="Open menu"><Menu /></button>
        <label className="relative min-w-0 flex-1 sm:max-w-xs">
          <Search size={16} className="absolute top-2.5 left-3 text-slate-400" />
          <input type="search" value={search} onChange={(e) => onSearch(e.target.value)} placeholder="Search contacts" aria-label="Search contacts"
            className="w-full rounded bg-slate-100 py-2 pr-3 pl-9 text-sm outline-blue-500" />
        </label>
        <button className="btn btn-primary ml-auto shrink-0" onClick={onAdd} disabled={disabled}><Plus size={16} />Add Contact</button>
      </div>
      <div className="flex items-center justify-between px-4 pt-5 sm:px-5">
        <h1 className="text-lg font-semibold text-slate-800">Contacts</h1>
        <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm">Apps <ChevronRight size={14} /> <span aria-current="page">Contacts</span></nav>
      </div>
    </header>
  )
}
