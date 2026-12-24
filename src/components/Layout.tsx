import React, { ReactNode, useEffect } from 'react'
import WhatsAppButton from './WhatsAppButton'

type Props = { title?: string; children: ReactNode }

export default function Layout({ title, children }: Props) {
  useEffect(() => {
    if (title) document.title = title
  }, [title])

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {children}
      <WhatsAppButton phone="+5522997690338" message="Olá, gostaria de saber mais informações sobre o passeio de barco" />
    </div>
  )
}
