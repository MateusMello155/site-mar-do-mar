import React from 'react';
import { boatTour } from '../data/boatTour';

const boatImages = [
  '/assets/barco.jpg',
  '/assets/mardomar2.jpg',
  '/assets/mardomar3.jpg',
  '/assets/mardomar4.jpg',
];

export default function BoatShowcase() {
  const [current, setCurrent] = React.useState(0);
  const nextImage = () => setCurrent((current + 1) % boatImages.length);
  const prevImage = () => setCurrent((current - 1 + boatImages.length) % boatImages.length);

  return (
    <section className="w-full bg-gradient-to-b from-blue-50 to-white py-12">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-10 md:gap-16">
        <div className="w-full md:w-1/2 flex justify-center">
          <div className="relative w-full max-w-xl">
            <img
              src={boatImages[current]}
              alt={`Barco ${current + 1}`}
              className="rounded-2xl object-cover w-full h-64 md:h-96 shadow-xl border-4 border-white"
              style={{ background: '#e5e7eb' }}
            />
            {boatImages.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-blue-900 rounded-full p-2 shadow z-10"
                  aria-label="Foto anterior"
                  style={{ fontSize: 22 }}
                >
                  &#8592;
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-blue-900 rounded-full p-2 shadow z-10"
                  aria-label="Próxima foto"
                  style={{ fontSize: 22 }}
                >
                  &#8594;
                </button>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {boatImages.map((_, idx) => (
                    <span
                      key={idx}
                      className={`w-2 h-2 rounded-full ${idx === current ? 'bg-blue-700' : 'bg-white/60'} border border-blue-200`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
        {/* Informações do barco */}
        <div className="w-full md:w-1/2 text-black/80 flex flex-col items-start">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">SOBRE O NOSSO BARCO</h2>
          <ul className="text-lg md:text-xl space-y-2 font-medium">
            <li className="flex items-center gap-2">✓ <span>2 andares;</span></li>
            <li className="flex items-center gap-2">✓ <span>Toboágua;</span></li>
            <li className="flex items-center gap-2">✓ <span>Capacidade para {boatTour.capacity} passageiros;</span></li>
            <li className="flex items-center gap-2">✓ <span>Banheiro;</span></li>
            <li className="flex items-center gap-2">✓ <span>Wi-fi;</span></li>
            <li className="flex items-center gap-2">✓ <span>Bar a bordo;</span></li>
            <li className="flex items-center gap-2">✓ <span>Bote de Apoio para o desembarque.</span></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
