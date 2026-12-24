export interface BoatTour {
  name: string;
  description: string;
  duration: string;
  capacity: number;
  price: number;
  boardingFee: number;
  included: string[];
  service: string[];
  schedule: {
    title: string;
    description: string;
    image?: string;
    duration?: string;
  }[];
  gallery: {
    image: string;
    title: string;
    description: string;
  }[];
}

export const boatTour: BoatTour = {
  name: "Passeio Completo Arraial do Cabo",
  description: "Descubra as praias mais paradisíacas do Brasil a bordo da embarcação Mar do Mar. Um passeio inesquecível pelas águas cristalinas do Caribe Brasileiro com paradas nas melhores praias e pontos turísticos.",
  duration: "4 horas",
  capacity: 45,
  price: 150,
  boardingFee: 10,
  included: [
    "Água mineral",
    "Refrigerante",
    "Caipirinha de cortesia",
    "Guia local especializado",
    "Equipamentos de salvatagem (coletes, boias circulares)",
    "Música ambiente",
    "Wi-Fi a bordo"
  ],
  service: [
    "Espetinhos variados disponíveis para compra a bordo",
    "Cervejas geladas disponíveis para compra a bordo",
    "Fotos profissionais",
    "Aluguel de snorkel e máscara",
    "Taxa de embarque da Marinha"
  ],
  schedule: [
    {
      title: "Praia do Farol",
      description: "Reserva da Marinha considerada uma das praias mais bonitas do mundo, com areias brancas e águas cristalinas",
      image: '/assets/praia-do-farol.jpg',
      duration: "1 Hora de praia"
    },
    {
      title: "Enseada da Ilha do Farol",
      description: "Mergulho em águas rasas e cristalinas, ideal para observar a vida marinha local",
      image: '/assets/enseada-da-ilha-do-farol.jpg',
      duration: "20 Minutos de mergulho recreativo"
    },
    {
      title: "Prainhas do Pontal do Atalaia",
      description: "Famosa praia com escadarias de madeira e águas transparentes",
      image: '/assets/prainhas_do_pontal_do_atalaia.jpg',
      duration: "1 Hora de praia"
    },
    {
      title: "Praia do Forno",
      description: "Praia tranquila com águas calmas e quentes",
      image: '/assets/praia-do-forno.jpg',
      duration: "30 Minutos de mergulho recreativo"
    },
    {
      title: "Gruta Azul",
      description: "Fenômeno natural único com águas azul-turquesa de tirar o fôlego",
      image: '/assets/gruta-azul.jpg',
      duration: "Panorâmica"
    },
    {
      title: "Pedra do perfil do gorila",
      description: "3 pedras que formam o perfil de um gorila, um dos pontos turísticos mais famosos de Arraial do Cabo",
      image: '/assets/pedra-perfil-do-gorila.jpg',
      duration: "Panorâmica"
    },
    {
      title: "Fenda de Nossa Senhora",
      description: "Formação rochosa espetacular que proporciona um cenário único para fotos",
      image: '/assets/fenda-de-nossa-senhora.jpg',
      duration: "Panorâmica"
    }

  ],
  gallery: [
    {
      image: '/assets/praia-do-farol.jpg',
      title: "Praia do Farol",
      description: "Reserva da Marinha considerada uma das praias mais bonitas do mundo, com areias brancas e águas cristalinas"
    },
    {
      image: '/assets/prainhas_do_pontal_do_atalaia.jpg',
      title: "Prainhas do pontal do atalaia",
      description: "Famosa praia das escadarias de madeira com águas transparentes e natureza preservada"
    },
    {
      image: '/assets/gruta-azul.jpg',
      title: "Gruta Azul",
      description: "Fenômeno natural único com águas azul-turquesa de tirar o fôlego"
    },
    {
      image: '/assets/pedra-perfil-do-gorila.jpg',
      title: "Pedra do perfil do gorila",
      description: "3 pedras que formam o perfil de um gorila, um dos pontos turísticos mais famosos de Arraial do Cabo"
    },
    {
      image: '/assets/praia-do-forno.jpg',
      title: "Praia do Forno",
      description: "Praia tranquila com águas calmas, ideal para famílias e crianças"
    },
    {
      image: '/assets/fenda-de-nossa-senhora.jpg',
      title: "Fenda de Nossa Senhora",
      description: "Formação rochosa espetacular que proporciona um cenário único para fotos"
    }


  ]
};