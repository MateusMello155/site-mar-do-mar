import React from 'react'
import { boatTour } from '../data/boatTour'

export default function BoatInfo() {
  const boatInfo = {
    name: boatTour.name,
    type: 'Escuna de Turismo',
    capacity: boatTour.capacity,
    features: [
      'Banheiro a bordo',
      'Som ambiente',
      'Área coberta e descoberta',
      'Coletes salva-vidas para todos os passageiros',
      'Bote de apoio para o desembarque nas praias',
      'Macarrões de flutuação'
    ],
    safety: [
      'Licenciada pela Marinha do Brasil',
      'Seguro marítimo completo',
      'Equipamentos de segurança certificados',
      'Tripulação experiente e habilitada',
      'Rádio de comunicação VHF',
    ]
  }

  return (
    <section id="boat" className="py-20 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Conheça a Embarcação Mar do Mar</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">Nossa embarcação é totalmente equipada e licenciada para proporcionar segurança e conforto durante todo o passeio</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="relative space-y-6">
            <img src="/assets/barco.jpg" alt="Embarcação Mar do Mar" className="w-full h-96 object-cover rounded-3xl shadow-2xl" />
            <img src="/assets/mardomar3.jpg" alt="Embarcação Mar do Mar" className="w-full h-96 object-cover rounded-3xl shadow-2xl" />
            <img src="/assets/mardomar4.jpg" alt="Embarcação Mar do Mar" className="w-full h-96 object-cover rounded-3xl shadow-2xl" />

          </div>

          <div className="space-y-8">
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <h4 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3"><span className="text-3xl"></span>Especificações Técnicas</h4>
              <div className="grid grid-cols-1 gap-6">
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <div className="text-2xl font-bold text-blue-600">{boatInfo.capacity}</div>
                  <div className="text-gray-600">Passageiros</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-xl p-8">
              <h4 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3"><span className="text-3xl"></span>Equipamentos e Conforto</h4>
              <div className="grid grid-cols-1 gap-3">
                {boatInfo.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <span className="text-blue-500 text-lg">✓</span>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-xl p-8">
              <h4 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3"><span className="text-3xl"></span>Segurança e Licenças</h4>
              <div className="grid grid-cols-1 gap-3">
                {boatInfo.safety.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="text-green-500 text-lg">✓</span>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-8">
              <div className="bg-white rounded-3xl shadow-xl p-8">
                <h4 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3"><span className="text-3xl">📸</span>Veja mais fotos no nosso Instagram</h4>
                <a href="https://www.instagram.com/mardomar_1/" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline flex items-center gap-2">
                  <img src="./assets/instagram.svg" alt="Instagram Mar do Mar" />
                  <h3>Clique aqui e acesse nosso instagram</h3>
                </a>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
