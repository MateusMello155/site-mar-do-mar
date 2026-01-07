import React, { useState, useEffect } from 'react'

export default function Hero() {
  const images = [
    '/assets/arraial-do-cabo1.jpg',
    '/assets/arraial-do-cabo4.jpg',
    '/assets/arraial-do-cabo2.jpg',
     '/assets/mardomar3.jpg',
  ];
  const [current, setCurrent] = useState(0);
  const nextImage = () => setCurrent((current + 1) % images.length);
  const prevImage = () => setCurrent((current - 1 + images.length) % images.length);

  useEffect(() => {
    const timer = setTimeout(() => {
      nextImage();
    }, 3000);
    return () => clearTimeout(timer);
  }, [current]);
  return (
    <section className="relative min-h-[60vh] sm:min-h-[70vh] lg:min-h-[80vh] flex items-center justify-center bg-gradient-to-b from-blue-50 to-white">
      <div className="absolute inset-0">
        <img
          src={images[current]}
          alt={`Arraial do Cabo ${current + 1}`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" aria-hidden="true" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center text-white">
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold drop-shadow-lg leading-tight">Passeio de Barco em Arraial do Cabo</h1>
        <p className="mt-4 text-base sm:text-lg md:text-2xl drop-shadow-md text-white/90">Viva uma experiência inesquecível nas praias mais bonitas</p>
        <div className="pointer-events-none">
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white rounded-full p-3 transition z-20 pointer-events-auto"
            aria-label="Imagem anterior"
            style={{ fontSize: 28 }}
          >
            &#8592;
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white rounded-full p-3 transition z-20 pointer-events-auto"
            aria-label="Próxima imagem"
            style={{ fontSize: 28 }}
          >
            &#8594;
          </button>
        </div>
      </div>
    </section>
  )
}
