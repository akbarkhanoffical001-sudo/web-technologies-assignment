import { useState } from 'react'
import Modal from './Modal'

const fields = [['name', 'Full name', 'text', true], ['email', 'Email', 'email', true], ['phone', 'Phone', 'tel', true], ['location', 'Location', 'text', true], ['avatar_url', 'Image URL (optional)', 'url', false]]

function validate(v) {
  const errors = {}
  fields.forEach(([key, label, , required]) => { if (required && !v[key]) errors[key] = `${label} is required.` })
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errors.email = 'Enter a valid email address.'
  if (v.phone && (!/^[+\d\s()-]+$/.test(v.phone) || v.phone.replace(/\D/g, '').length < 7)) errors.phone = 'Enter at least 7 digits.'
  if (v.avatar_url && !/^https?:\/\//i.test(v.avatar_url)) errors.avatar_url = 'Start the URL with http:// or https://.'
  return errors
}

export default function ContactForm({ contact, onSave, onClose }) {
  const [values, setValues] = useState(() => Object.fromEntries(fields.map(([k]) => [k, contact?.[k] ?? ''])))
  const [errors, setErrors] = useState({})
  const [saveError, setSaveError] = useState('')
  const [saving, setSaving] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    if (saving) return
    const clean = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.trim()]))
    const found = validate(clean)
    setErrors(found)
    if (Object.keys(found).length) return
    setSaving(true)
    setSaveError('')
    try {
      await onSave(clean)
    } catch (err) {
      setSaveError(`Could not save: ${err.message}`)
      setSaving(false)
    }
  }

  const close = () => { if (!saving) onClose() }

  return (
    <Modal title={contact ? 'Edit contact' : 'Add contact'} onClose={close}>
      <form onSubmit={handleSubmit} noValidate className="space-y-3">
        {fields.map(([key, label, type]) => (
          <label key={key} className="block text-sm font-medium">{label}
            <input type={type} value={values[key]} onChange={(e) => setValues({ ...values, [key]: e.target.value })}
              aria-invalid={!!errors[key]} className="mt-1 w-full rounded border border-slate-300 px-3 py-2 font-normal outline-blue-500" />
            {errors[key] && <span className="font-normal text-red-600">{errors[key]}</span>}
          </label>
        ))}
        {saveError && <p role="alert" className="text-sm text-red-600">{saveError}</p>}
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" className="btn border-slate-300" onClick={close} disabled={saving}>Cancel</button>
          <button className="btn btn-primary" disabled={saving}>{saving ? 'Saving…' : 'Save contact'}</button>
        </div>
      </form>
    </Modal>
  )
}
