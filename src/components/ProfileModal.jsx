import Modal from './Modal'
import Avatar from './Avatar'

export default function ProfileModal({ contact, onClose }) {
  const details = [['Email', contact.email], ['Phone', contact.phone], ['Location', contact.location], ['Added', new Date(contact.created_at).toLocaleDateString()]]
  return (
    <Modal title="Contact profile" onClose={onClose}>
      <Avatar name={contact.name} url={contact.avatar_url} />
      <h3 className="my-3 text-center text-xl font-medium break-words text-slate-800">{contact.name}</h3>
      <dl className="divide-y divide-slate-100">
        {details.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 py-2 text-sm">
            <dt className="text-slate-400">{label}</dt><dd className="min-w-0 text-right break-words">{value || 'Not provided'}</dd>
          </div>
        ))}
      </dl>
    </Modal>
  )
}
