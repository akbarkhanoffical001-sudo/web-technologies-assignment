import { useState } from 'react'

// Shows initials when there is no image or the image fails to load
export default function Avatar({ name, url }) {
  const [failedUrl, setFailedUrl] = useState('')
  const initials = name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()
  return (
    <div className="mx-auto grid size-24 place-items-center overflow-hidden rounded-full border-4 border-white bg-blue-100 text-2xl font-semibold text-blue-700 ring-1 ring-slate-200">
      {url && url !== failedUrl
        ? <img src={url} alt={name} className="size-full object-cover" onError={() => setFailedUrl(url)} />
        : initials}
    </div>
  )
}
