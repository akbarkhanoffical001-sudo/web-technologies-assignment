import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Contacts from './pages/Contacts'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <div className="min-h-screen lg:pl-64">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <Contacts onMenu={() => setMenuOpen(true)} />
    </div>
  )
}
