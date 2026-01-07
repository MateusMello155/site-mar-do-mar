import React, { useEffect, useState } from 'react'

type Tour = { name: string; price: number } | null

type Props = {
  open: boolean
  onClose: () => void
  tour?: Tour
}

export default function ReservationModal({ open, onClose, tour }: Props) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [date, setDate] = useState('')
  const [people, setPeople] = useState(1)
  const [sending, setSending] = useState(false)

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    if (open) {
      document.addEventListener('keydown', onKey)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = 'auto'
    }
  }, [open, onClose])

  useEffect(() => {
    if (!open) {
      setName('')
      setPhone('')
      setDate('')
      setPeople(1)
      setSending(false)
    }
  }, [open])

  if (!open) return null

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name || !phone || !date) return alert('Por favor preencha nome, telefone e data')
    setSending(true)

    const tourName = tour?.name || 'Passeio Mar do Mar'
    const tourPrice = tour?.price ? `R$ ${tour.price} por pessoa` : ''
    const message = `Olá, gostaria de reservar o passeio de barco em Arraial do Cabo.\nNome: ${name}\nData: ${date}\nPessoas: ${people}`

    const href = `https://wa.me/5522997777891?text=${encodeURIComponent(message)}`
    window.open(href, '_blank')

    setTimeout(() => {
      setSending(false)
      onClose()
    }, 400)
  }

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 bg-black/50 flex items-center justify-center p-4" onClick={onClose}>
      <form onSubmit={onSubmit} className="bg-white rounded-2xl p-6 max-w-xl w-full shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold">Reservar Passeio</h3>
            <div className="text-sm text-gray-500">{tour?.name || 'Passeio Mar do Mar'}</div>
          </div>
          <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600">✕</button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="flex flex-col">
            <span className="text-sm text-gray-600">Nome</span>
            <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 border rounded px-3 py-2" />
          </label>

          <label className="flex flex-col">
            <span className="text-sm text-gray-600">Telefone</span>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1 border rounded px-3 py-2" placeholder="(XX) 9XXXX-XXXX" />
          </label>

          <label className="flex flex-col">
            <span className="text-sm text-gray-600">Data</span>
            <input value={date} onChange={(e) => setDate(e.target.value)} type="date" className="mt-1 border rounded px-3 py-2" />
          </label>

          <label className="flex flex-col">
            <span className="text-sm text-gray-600">Pessoas</span>
            <input value={people} onChange={(e) => setPeople(Number(e.target.value))} type="number" min={1} className="mt-1 border rounded px-3 py-2" />
          </label>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <button type="submit" disabled={sending} className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-3 rounded-xl font-semibold">{sending ? 'Abrindo WhatsApp...' : `Enviar informações`}</button>
        </div>
      </form>
    </div>
  )
}
