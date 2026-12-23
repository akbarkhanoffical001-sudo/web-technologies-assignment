import { MapPin, Phone, Mail, Pencil, Trash2 } from 'lucide-react'
import Avatar from './Avatar'

export default function ContactCard({ contact, onView, onEdit, onDelete }) {
  const rows = [[MapPin, contact.location, 'text-red-500'], [Mail, contact.email, 'text-blue-500'], [Phone, contact.phone, 'text-green-600']]
  return (
    <article className="flex min-w-0 flex-col rounded-lg border border-slate-200 bg-white p-5 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Avatar name={contact.name} url={contact.avatar_url} />
      <h2 className="mt-4 mb-1 truncate text-lg font-medium text-slate-800" title={contact.name}>{contact.name}</h2>
      {rows.map(([Icon, text, color], i) => (
        <p key={i} className="mt-1 flex min-w-0 items-center justify-center gap-1.5 text-sm">
          <Icon size={14} className={`shrink-0 ${color}`} /><span className="truncate" title={text || ''}>{text || 'Not provided'}</span>
        </p>
      ))}
      <div className="mt-5 flex justify-center gap-2">
        <button className="btn btn-outline" onClick={() => onView(contact)}>View Profile</button>
        <button className="btn border-slate-200 hover:bg-slate-100" onClick={() => onEdit(contact)} aria-label={`Edit ${contact.name}`} title="Edit"><Pencil size={16} /></button>
        <button className="btn border-slate-200 text-red-600 hover:bg-red-50" onClick={() => onDelete(contact)} aria-label={`Delete ${contact.name}`} title="Delete"><Trash2 size={16} /></button>
      </div>
    </article>
  )
}
