import React from 'react'
import { boatTour } from '../data/boatTour'

type Props = { onReserve: () => void }

export default function Hero({ onReserve }: Props) {
  return (
    <section className="relative min-h-[70vh] lg:min-h-[80vh] flex items-center justify-center bg-blue-900">
      <div className="absolute inset-0">
        <img
          src="/assets/mardomar3.jpg"
          alt="Barco Mar do Mar nas águas de Arraial do Cabo"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" aria-hidden="true" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 py-12 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-lg leading-tight">Passeio de Barco em Arraial do Cabo</h1>
        <p className="mt-4 text-lg md:text-2xl drop-shadow-md">Viva uma experiência inesquecível nas praias mais bonitas</p>

        <p className="mt-8 text-lg drop-shadow-md">
          <span className="text-3xl font-extrabold">R$ {boatTour.price}</span> por pessoa · {boatTour.duration}
        </p>
        <p className="mt-1 text-sm drop-shadow-md">+ R$ {boatTour.boardingFee} de taxa de embarque</p>

        <button
          type="button"
          onClick={onReserve}
          className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl transition-colors"
        >
          Reservar passeio
        </button>
      </div>
    </section>
  )
}
