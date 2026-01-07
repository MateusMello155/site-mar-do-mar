import React from 'react'

export default function Footer() {
  const phoneDigits = '5522997777891'
  const waHref = `https://wa.me/${phoneDigits}?text=${encodeURIComponent('Olá, tenho uma dúvida sobre os passeios')}`
  const insta = 'https://www.instagram.com/mardomar_1/'

  return (
    <footer className="bg-gray-900 text-white py-10 mt-12">
      <div className="container mx-auto px-4 flex flex-col md:flex-row flex-wrap items-start justify-between gap-8">

        <div className="text-center min-w-[200px] flex-1">
          <div className="font-semibold mb-2">Contato</div>
          <div className="text-gray-400">Telefone: <a href={waHref} className="text-white underline">+55 22 99777-7891</a></div>
          <div className="text-gray-400">Endereço: Rua Gonçalves Dias, 26, Praia dos Anjos<br />Arraial do Cabo - RJ</div>
        </div>

        <div className="text-center min-w-[200px] flex-1">
          <div className="font-semibold mb-2">Formas de Pagamento</div>
          <div className="text-gray-300">Cartões, dinheiro e Pix</div>
        </div>

        <div className="text-center min-w-[200px] flex-1">
          <div className="font-semibold mb-2">Siga-nos</div>
          <div className="flex items-center gap-3 justify-center">
            <a href={insta} target="_blank" rel="noreferrer" aria-label="Instagram" className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 px-3 py-2 rounded">
              <img src="/assets/instagram.svg" alt="Instagram" className="h-6 w-6" />
              <span className="text-sm text-white">@mardomar1</span>
            </a>
            <a href={waHref} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="inline-flex items-center gap-2 bg-black/50 text-white px-3 py-2 rounded">
              <img src="/assets/whatsapp.svg" alt="WhatsApp" className="h-6 w-6" />
              <span className="text-sm text-white">WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8 text-center text-gray-500 text-xs">© {new Date().getFullYear()} Mar do Mar — Todos os direitos reservados</div>
    </footer>
  )
}
