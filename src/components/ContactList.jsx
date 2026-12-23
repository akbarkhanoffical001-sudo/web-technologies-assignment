import ContactCard from './ContactCard'

export default function ContactList({ contacts, ...actions }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {contacts.map((c) => <ContactCard key={c.id} contact={c} {...actions} />)}
    </div>
  )
}
