import React, { useState } from 'react'
import Layout from '../components/Layout'
import Header from '../components/Header'
import Hero from '../components/Hero'
import TourDetails from '../components/TourDetails'
import Footer from '../components/Footer'
import ReservationModal from '../components/ReservationModal'
import CustomerReviews from '../components/CustomerReviews'
import BoatInfo from '../components/BoatInfo'
import BeachGallery from '../components/BeachGallery'
import BoatShowcase from '../components/BoatShowcase'
import { boatTour } from '../data/boatTour'

export default function Home() {
  const [isReservationOpen, setReservationOpen] = useState(false)
  const [selectedTour, setSelectedTour] = useState<any | null>(null)

  return (
    <Layout title="Mar do Mar - Passeio de Barco em Arraial do Cabo">
      <Header />
      <Hero onReserve={() => { setSelectedTour(boatTour); setReservationOpen(true) }} />
      <TourDetails onReserve={(tour) => { setSelectedTour(tour); setReservationOpen(true) }} />
      <BeachGallery />
      <BoatShowcase />


      <section className="py-12 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">O que nossos clientes dizem</h2>
          <p className="text-gray-700 max-w-2xl mx-auto mb-6">Avaliações reais do Google — confiáveis e atualizadas.</p>

          <CustomerReviews />

          <div className="mt-4">
            <a href="https://www.google.com/maps/place/Mar+do+Mar/@-22.9708319,-42.026422,17z/data=!4m8!3m7!1s0x97199ec53ebc69:0x452e42aad2a800d3!8m2!3d-22.9708369!4d-42.0238471!9m1!1b1!16s%2Fg%2F11h3cb7p2t?hl=pt-BR&entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-black px-4 py-2 rounded-full text-sm font-semibold shadow-sm">

              Ver avaliações no Google Maps
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          </div>

          <div className="mt-8">
            <button
              type="button"
              onClick={() => setReservationOpen(true)}
              className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold text-base hover:bg-blue-700 transition-all transform hover:scale-105 shadow-xl"
            >
              Quero Viver Essa Experiência!
            </button>
          </div>
        </div>
      </section>
      <Footer />
      <ReservationModal open={isReservationOpen} onClose={() => setReservationOpen(false)} tour={selectedTour} />
    </Layout>
  )
}
