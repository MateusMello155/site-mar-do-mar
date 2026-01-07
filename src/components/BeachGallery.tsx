import React, { useState, useEffect } from 'react'


const passeioImages = [
  '/assets/arraial-do-cabo1.jpg',
  '/assets/arraial-do-cabo2.jpg',
  '/assets/arraial-do-cabo3.jpg',
  '/assets/arraial-do-cabo4.jpg',
  '/assets/buraco-do-meteoro.jpg',
  '/assets/enseada-da-ilha-do-farol.jpg',
  '/assets/fenda-de-nossa-senhora.jpg',
  '/assets/gruta-azul.jpg',
  '/assets/pedra-perfil-do-gorila.jpg',
  '/assets/praia-do-farol.jpg',
  '/assets/praia-do-forno.jpg',
  '/assets/prainhas_do_pontal_do_atalaia.jpg',
];

const barcoImages = [
  '/assets/barco.jpg',
  '/assets/mardomar2.jpg',
  '/assets/mardomar3.jpg',
  '/assets/mardomar4.jpg',
];


function Carousel({ images, label }: { images: string[]; label: string }) {
  const [current, setCurrent] = useState(0);
  const nextImage = () => setCurrent((current + 1) % images.length);
  const prevImage = () => setCurrent((current - 1 + images.length) % images.length);

  useEffect(() => {
    const timer = setTimeout(() => {
      nextImage();
    }, 4000);
    return () => clearTimeout(timer);
  }, [current]);

  return (
    <div className="relative w-full">
      <img
        src={images[current]}
        alt={`${label} ${current + 1}`}
        className="w-full h-96 md:h-[32rem] object-cover rounded-2xl shadow-lg transition-all duration-700"
      />
      <button
        onClick={prevImage}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-gray-700 rounded-full p-2 shadow transition z-10"
        aria-label="Foto anterior"
        style={{ fontSize: 22 }}
      >
        &#8592;
      </button>
      <button
        onClick={nextImage}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-gray-700 rounded-full p-2 shadow transition z-10"
        aria-label="Próxima foto"
        style={{ fontSize: 22 }}
      >
        &#8594;
      </button>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, idx) => (
          <span
            key={idx}
            className={`w-2 h-2 rounded-full ${idx === current ? 'bg-blue-600' : 'bg-white/60'} border border-blue-200`}
          />
        ))}
      </div>
    </div>
  );
}

export default function BeachGallery() {
  return (
    <section id="beaches" className="py-5 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Galeria de Fotos</h2>
          <p className="text-gray-600 text-base md:text-lg">Veja um pouco das paisagens e do barco do passeio</p>
        </div>
        <div className="flex justify-center">
          <div className="w-full max-w-4xl">
            <Carousel images={passeioImages} label="Passeio" />
          </div>
        </div>
      </div>
    </section>
  );
}
