import React from 'react'

const GoogleIcon = () => (
 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
  <path fill="#4285f4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
  <path fill="#34a853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
  <path fill="#fbbc05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
  <path fill="#ea4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
</svg>

);

function Stars({ n }: { n: number }) {
  const full = '★'.repeat(Math.round(n));
  const empty = '☆'.repeat(5 - Math.round(n));
  return <div className="text-yellow-400 text-lg">{full}{empty}</div>;
}

export default function CustomerReviews() {
  const reviews = [
    { author_name: 'Alexandre Lisboa', rating: 5, text: 'Ótima experiência, atendimento excelente e passeio inesquecível. Recomendo para todos que querem conhecer Arraial do Cabo.' },
    { author_name: 'Milton Uemura', rating: 5, text: 'Equipe muito atenciosa, barco confortável e paisagens incríveis. Voltarei com certeza!' },
    { author_name: 'Erika Brito', rating: 5, text: 'Passeio maravilhoso, tudo muito organizado e seguro. Agradeço a toda equipe pelo carinho.' },
    { author_name: 'Pedro Guimarães', rating: 5, text: 'Foi minha primeira vez no mar, e a experiência com a companhia dessa galera foi de uma soma gigantesca! Excelente!.' }
  ];

  return (
    <section className="w-full bg-gradient-to-b from-blue-50 to-white py-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto overflow-x-auto">
        {reviews.map((r, idx) => {
          const initial = r.author_name.trim()[0].toUpperCase();
          const lastInicial = r.author_name.trim().split(' ').slice(-1)[0][0].toUpperCase();
          return (
            <div key={idx} className="bg-white shadow-md rounded-xl p-6 text-left flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-xl font-bold text-gray-700 mb-2 border border-gray-300">
                  {initial}{lastInicial}
                </div>
              <Stars n={r.rating} />
              <p className="text-gray-700 text-base mt-2 mb-4 text-center">{r.text.length > 200 ? r.text.slice(0, 200) + '...' : r.text}</p>
              <div className="flex flex-col items-center mt-auto">
                <div className="font-semibold text-sm text-gray-900 mb-1">{r.author_name}</div>
                <div className="flex items-center gap-1">
                  <GoogleIcon />
                  <span className="text-xs text-gray-500">Avaliação Google</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
