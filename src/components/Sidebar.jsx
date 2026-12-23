import { useState } from 'react'
import { ShoppingBag, MessageCircle, Mail, Calendar, ListTodo, Smile, CircleUser, Receipt, Copy, Lock, Gift, X } from 'lucide-react'

const groups = [
  ['Apps', [['Ecommerce', ShoppingBag], ['Chat', MessageCircle], ['Email', Mail], ['Calendar', Calendar], ['Todo', ListTodo], ['Social', Smile], ['Contacts', CircleUser], ['Invoices', Receipt]]],
  ['Custom', [['Pages', Copy], ['Authentication', Lock], ['Widgets', Gift]]],
]

export default function Sidebar({ open, onClose }) {
  const [notice, setNotice] = useState('')
  const select = (label) => {
    setNotice(label === 'Contacts' ? '' : `${label} is not part of this demo.`)
    if (label === 'Contacts') onClose()
  }
  return (
    <>
      {open && <div className="fixed inset-0 z-20 bg-slate-900/40 lg:hidden" onClick={onClose} />}
      <aside className={`fixed inset-y-0 left-0 z-30 w-64 overflow-y-auto border-r border-slate-200 bg-white py-4 transition-all lg:visible lg:translate-x-0 ${open ? '' : 'invisible -translate-x-full'}`}>
        <button className="absolute top-3 right-3 lg:hidden" onClick={onClose} aria-label="Close menu"><X size={20} /></button>
        {groups.map(([title, items]) => (
          <nav key={title} className="mb-3">
            <h2 className="px-5 py-2 text-xs font-semibold text-slate-400">{title}</h2>
            {items.map(([label, Icon]) => (
              <button key={label} onClick={() => select(label)} aria-current={label === 'Contacts' ? 'page' : undefined}
                className={`flex w-full items-center gap-3 px-5 py-2.5 text-[15px] ${label === 'Contacts' ? 'bg-gradient-to-r from-blue-50 to-transparent font-medium text-slate-800' : 'text-slate-500 hover:bg-slate-50 hover:text-blue-600'}`}>
                <Icon size={18} className={label === 'Contacts' ? 'text-blue-600' : ''} />{label}
              </button>
            ))}
          </nav>
        ))}
        <p role="status" className="px-5 text-sm text-slate-400">{notice}</p>
      </aside>
    </>
  )
}
