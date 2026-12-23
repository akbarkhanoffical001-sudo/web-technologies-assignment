import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

export default function Modal({ title, onClose, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog ref={ref} aria-label={title} onCancel={(e) => { e.preventDefault(); onClose() }}
      className="m-auto max-h-[90vh] w-[min(28rem,92vw)] rounded-lg p-6 text-slate-600 shadow-xl backdrop:bg-slate-900/50">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-800">{title}</h2>
        <button onClick={onClose} aria-label="Close"><X size={20} /></button>
      </div>
      {children}
    </dialog>
  )
}
