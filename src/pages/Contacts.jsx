import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import Header from '../components/Header'
import ContactList from '../components/ContactList'
import ContactForm from '../components/ContactForm'
import ProfileModal from '../components/ProfileModal'
import Modal from '../components/Modal'

export default function Contacts({ onMenu }) {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(!!supabase)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [dialog, setDialog] = useState(null) // { type: 'add' | 'edit' | 'view' | 'delete', contact }
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')

  // READ
  async function loadContacts() {
    if (!supabase) return
    setLoading(true)
    setError('')
    const { data, error } = await supabase.from('contacts').select('*').order('created_at', { ascending: true })
    if (error) setError(error.message)
    else setContacts(data)
    setLoading(false)
  }

  useEffect(() => { loadContacts() }, [])

  const close = () => { setDialog(null); setDeleteError('') }

  // CREATE and UPDATE. Errors are thrown so the form can show them.
  async function saveContact(values) {
    const table = supabase.from('contacts')
    const query = dialog.type === 'edit' ? table.update(values).eq('id', dialog.contact.id) : table.insert(values)
    const { error } = await query.select().single()
    if (error) throw error
    close()
    await loadContacts()
  }

  // DELETE. select().single() reports an error if no row was actually removed.
  async function deleteContact() {
    setDeleting(true)
    setDeleteError('')
    const { error } = await supabase.from('contacts').delete().eq('id', dialog.contact.id).select().single()
    setDeleting(false)
    if (error) return setDeleteError(`Could not delete: ${error.message}`)
    close()
    await loadContacts()
  }

  const term = search.trim().toLowerCase()
  const visible = contacts.filter((c) => [c.name, c.email, c.phone, c.location].some((v) => (v || '').toLowerCase().includes(term)))
  const open = (type) => (contact) => setDialog({ type, contact })

  let content
  if (!supabase) content = <p>Supabase is not connected. Copy <code>.env.example</code> to <code>.env</code>, add your project URL and key, then restart the dev server.</p>
  else if (loading && !contacts.length) content = <p role="status">Loading contacts…</p>
  else if (error) content = (
    <div role="alert"><p className="mb-3 text-red-600">Could not load contacts: {error}</p><button className="btn btn-outline" onClick={loadContacts}>Try again</button></div>
  )
  else if (!contacts.length) content = <p>No contacts yet. Select Add Contact to create the first one.</p>
  else if (!visible.length) content = <p>No contacts match “{search}”. Try a different name, email, phone or location.</p>
  else content = <ContactList contacts={visible} onView={open('view')} onEdit={open('edit')} onDelete={open('delete')} />

  return (
    <main>
      <Header search={search} onSearch={setSearch} onAdd={() => setDialog({ type: 'add' })} onMenu={onMenu} disabled={!supabase} />
      <section className="p-4 sm:p-5">{content}</section>
      {(dialog?.type === 'add' || dialog?.type === 'edit') && <ContactForm contact={dialog.contact} onSave={saveContact} onClose={close} />}
      {dialog?.type === 'view' && <ProfileModal contact={dialog.contact} onClose={close} />}
      {dialog?.type === 'delete' && (
        <Modal title="Delete contact?" onClose={() => !deleting && close()}>
          <p>{dialog.contact.name} will be permanently removed.</p>
          {deleteError && <p role="alert" className="mt-2 text-sm text-red-600">{deleteError}</p>}
          <div className="mt-5 flex justify-end gap-2">
            <button className="btn border-slate-300" onClick={close} disabled={deleting}>Cancel</button>
            <button className="btn border-red-600 bg-red-600 text-white" onClick={deleteContact} disabled={deleting}>{deleting ? 'Deleting…' : 'Delete contact'}</button>
          </div>
        </Modal>
      )}
    </main>
  )
}
