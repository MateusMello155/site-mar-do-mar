import React from 'react'

export default function Header() {
  const phoneDigits = '5522997690338'
  const waHref = `https://wa.me/${phoneDigits}?text=${encodeURIComponent('Olá, tenho uma dúvida sobre os passeios')}`
  const insta = 'https://www.instagram.com/mardomar_1/'

  return (
    <header className="bg-blue-200">
      <div className="container mx-auto px-4 py-2 flex items-center justify-between">
      <div>
        <span className="text-xl sm:text-2xl whitespace-nowrap font-extrabold text-blue-900 tracking-wide drop-shadow-sm select-none">Mar do Mar</span>
      </div>

       <div className="text-center">
          <div className="flex items-center gap-3 justify-center">
            <a href={insta} target="_blank" rel="noreferrer" aria-label="Instagram" className="inline-flex items-center gap-2 hover:bg-white/10 px-3 py-2 rounded">
             <img src="/assets/instagram.svg" alt="" />
              <span className="hidden sm:inline text-sm text-black">@mardomar_1</span>
            </a>

            <a href={waHref} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="inline-flex items-center gap-2 text-white px-3 py-2 rounded">
              <img src="/assets/whatsapp.svg" alt="" />
              <span className="hidden sm:inline text-sm text-black">WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
