import React, { useEffect } from 'react'
import { tourPackages } from '../data/packages'

export default function PackageModal() {
  useEffect(() => {
    (window as any).openModal = (packageId: string) => {
      const modal = document.getElementById(`modal-${packageId}`)
      if (modal) {
        modal.classList.remove('hidden')
        modal.classList.add('flex')
        document.body.style.overflow = 'hidden'
      }
    }

    (window as any).closeModal = (packageId: string) => {
      const modal = document.getElementById(`modal-${packageId}`)
      if (modal) {
        modal.classList.add('hidden')
        modal.classList.remove('flex')
        document.body.style.overflow = 'auto'
      }
    }

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target && target.classList.contains('backdrop-blur-sm')) {
        const modals = document.querySelectorAll('[id^="modal-"]')
        modals.forEach((modal) => {
          modal.classList.add('hidden')
          modal.classList.remove('flex')
        })
        document.body.style.overflow = 'auto'
      }
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return (
    <>
      {tourPackages.map((pkg) => (
        <div key={pkg.id} id={`modal-${pkg.id}`} className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 hidden items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <img src={pkg.image} alt={pkg.title} className="w-full h-64 object-cover rounded-t-2xl" />
              <button onClick={() => (window as any).closeModal(pkg.id)} className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm w-10 h-10 rounded-full flex items-center justify-center text-gray-600 hover:text-gray-800">✕</button>
            </div>

            <div className="p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">{pkg.title}</h2>
                  <p className="text-gray-600 text-lg">{pkg.description}</p>
                </div>
                <div className="text-right">
                  {pkg.originalPrice && (
                    <div className="text-gray-400 line-through text-xl">R$ {pkg.originalPrice}</div>
                  )}
                  <div className="text-4xl font-bold text-blue-600">R$ {pkg.price}</div>
                  <div className="text-gray-500">por pessoa</div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold mb-4 text-gray-800">Programação</h3>
                  <div className="space-y-3">
                    {pkg.schedule.map((item) => (
                      <div key={item} className="flex items-start gap-3">
                        <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                        <span className="text-gray-600">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-4 text-gray-800">Incluso no Pacote</h3>
                  <div className="space-y-2">
                    {pkg.included.map((item) => (
                      <div key={item} className="flex items-center gap-2">
                        <span className="text-green-500">✓</span>
                        <span className="text-gray-600">{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-semibold text-gray-700">Duração:</span>
                        <div className="text-gray-600">{pkg.duration}</div>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-700">Dificuldade:</span>
                        <div className="text-gray-600">{pkg.difficulty}</div>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-700">Máx. Pessoas:</span>
                        <div className="text-gray-600">{pkg.maxPeople}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t">
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href={`https://wa.me/5522997777891?text=${encodeURIComponent(`Olá, tenho interesse no ${pkg.title} — R$ ${pkg.price} por pessoa. Tem disponibilidade?`)}`} target="_blank" rel="noreferrer" className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white py-4 rounded-xl font-semibold hover:from-green-700 hover:to-green-800 transition-all text-center">💬 WhatsApp — R$ {pkg.price}</a>

                  <a href={`mailto:contato@mardomar.com.br?subject=${encodeURIComponent(`Reserva - ${pkg.title}`)}&body=${encodeURIComponent(`Olá, gostaria de reservar o pacote ${pkg.title} por R$ ${pkg.price} por pessoa. Favor confirmar disponibilidade.`)}`} className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all text-center">📧 Reservar por Email</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  )
}
