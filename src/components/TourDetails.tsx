import React from 'react'
import { boatTour } from '../data/boatTour'

type Props = { onReserve?: (tour: typeof boatTour) => void }

export default function TourDetails({ onReserve }: Props) {
  const phoneDigits = '5522997690338'

  return (
    <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold mb-4">Roteiro</h3>
              <div className="space-y-4">
                {boatTour.schedule.map((s) => (
                  <div key={s.title} className="flex gap-4 items-start bg-white p-4 rounded-xl shadow-md group">
                    {s.image && (
                      <img
                        src={s.image}
                        alt={s.title}
                        className="w-28 h-20 object-cover rounded-lg flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
                      />
                    )}
                    <div>
                      <div className="font-semibold text-lg">{s.title} <span className="text-sm text-gray-500">· {s.duration}</span></div>
                      <div className="text-gray-600">{s.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="sticky top-24 bg-white rounded-2xl p-6 shadow-xl flex flex-col gap-4">
            <div className="mb-4">
              <div className="text-sm text-gray-500">Duração</div>
              <div className="text-xl font-bold">{boatTour.duration + ' de passeio'}</div>
            </div>

            <div className="mb-4">
              <div className="text-sm text-gray-500">Preço</div>
              <div className="text-3xl font-extrabold text-green-600">R$ {boatTour.price} <span className="text-sm text-gray-500 font-normal">/pessoa</span></div>
              <div className="text-sm text-gray-600 mt-1">+ R$ {boatTour.boardingFee} de taxa de embarque</div>
            </div>

            <div className="mb-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-semibold mb-3 flex items-center gap-2 text-green-700">✓ Incluso</h4>
                <ul className="text-gray-700 text-sm space-y-2">
                  {boatTour.included.map((i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 bg-white rounded-lg border border-gray-100">
                <h4 className="font-semibold mb-3 flex items-center gap-2 text-gray-700">✕ Não incluso</h4>
                <ul className="text-gray-600 text-sm space-y-2">
                  {boatTour.service.map((s) => (
                    <li key={s} className="flex items-start gap-3">
                      <span className="text-gray-400 mt-1">—</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={() => onReserve && onReserve(boatTour)} className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-3 rounded-xl font-semibold shadow hover:scale-[1.02] transition-transform">Reservar</button>
            </div>
            <div className="bg-white/80 rounded-xl shadow p-5">
              <h4 className="text-lg font-bold text-blue-700 mb-2">Informações Importantes</h4>
              <ul className="text-gray-700 text-sm list-disc list-inside space-y-1">
                <li>Crianças de 0 a 4 anos não pagam.</li>
                <li>Crianças de 5 a 9 anos pagam meia.</li>
                <li>Check-in sempre 30 minutos antes do horário do passeio.</li>
                <li>Taxa de embarque R$ {boatTour.boardingFee},00.</li>
                <li>Local de embarque: Beira da praia dos anjos ou na nossa agência.</li>
                <li className='text-black font-semibold italic'> 
                 ⚠️ Atenção o roteiro poderá sofrer alterações devido às condições climáticas ou por ordem da Marinha do Brasil.
                </li>

              </ul>

            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
