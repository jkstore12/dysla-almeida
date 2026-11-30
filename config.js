/* Personalize o que estiver entre colchetes. Links de pagamento são exemplos — não são contas reais. */

window.STUDIO_CONFIG = {
  nome: "Dysla Almeida",
  nomeSalao: "Lash Dysla Almeida",
  palavraMarca: "Dysla Almeida",
  saudacao: "Oiiie, minhas Borboletas!",
  fraseExperiencia: "Agora não é só ir fazer os cílios, agora é: viver uma experiência!",
  fraseAsas: "O pássaro não pousa no galho confiando que o galho não vai quebrar. Ele pousa confiando nas suas próprias asas.",
  instagram: "@lash_dyslaalmeida",
  instagramUrl: "https://www.instagram.com/lash_dyslaalmeida/",

  whatsapp: "558699855819",
  whatsappExibicao: "(86) 9985-5819",
  whatsappCursos: "558699855819",

  /* Agenda principal: SalonSoft já usado por ela. */
  salonsoftUrl: "https://agendeonline.salonsoft.com.br/agendamentos_online",

  credenciais: [
    "Master Educadora / CNPB",
    "Melhor Lash — Anape 23/24/25",
    "Certificados Nacional e Internacional"
  ],
  destaques: [
    "Artista Revelação 2026 — Congress Lash Design Nordeste (Teresina/PI)",
    "Big Lash Fortal",
    "Interlash"
  ],

  cidade: "Cocal da Estação",
  estado: "Piauí",
  cidadeUf: "Cocal da Estação — PI",
  endereco: "Rua [Endereço], nº [Número] — [Bairro]",
  cep: "CEP [00000-000]",
  pontoReferencia: "[Ponto de referência ou como chegar]",
  mapaUrl: "https://maps.google.com/?q=Cocal+Piaui",

  horarios: [
    { dia: "Segunda a sábado", horas: "8h às 19h30" },
    { dia: "Intervalo", horas: "12h às 13h30" },
    { dia: "Domingo", horas: "Fechado" }
  ],
  horariosFonte: "Horários do agendamento online (SalonSoft), consultados em 30/11/2026.",

  pix: {
    tipo: "Chave Pix",
    chave: "cole-aqui-sua-chave-pix",
    titular: "Dysla Almeida"
  },

  curso: {
    nome: "VIP Iniciante e Avançado",
    slogan: "Seja uma lash e… transforme a sua vida!",
    vagas: "Vagas limitadas",
    itens: [
      "Apostila com conteúdo e método exclusivo",
      "Aulas presenciais e prática",
      "Kit completo de materiais",
      "Certificado",
      "Suporte pós-curso",
      "Aperfeiçoamento e técnicas tendência (Avançado)"
    ],
    preco: null,
    precoTexto: "Investimento a confirmar",
    sinal: 200,
    sinalNota: "Sugestão de sinal para reservar a vaga — confirme o valor com ela.",
    linkPagamento: "https://link.mercadopago.com.br/SEU-LINK-CURSO"
  },

  /* Preços e durações vieram do SalonSoft em 30/11/2026. */
  servicosDestaque: ["volume-expresso", "fox-eyes", "efeito-cisne"],
  servicos: [
    { id: "volume-expresso", nome: "Volume Expresso", resumo: "A técnica que ela destaca no perfil: volume com acabamento rápido e olhar marcado.", duracaoMin: 120, preco: 100, sinal: 30, linkPagamento: "https://link.mercadopago.com.br/SEU-LINK-EXPRESSO", fontePreco: "salonsoft" },
    { id: "fox-eyes", nome: "Fox eyes delineado", resumo: "Efeito alongado, com o olhar puxado e desenhado.", duracaoMin: 120, preco: 170, sinal: 50, linkPagamento: "https://link.mercadopago.com.br/SEU-LINK-FOX", fontePreco: "salonsoft" },
    { id: "efeito-cisne", nome: "Efeito Cisne", resumo: "Um olhar alongado e elegante, com desenho próprio da técnica.", duracaoMin: 120, preco: 150, sinal: 45, linkPagamento: "https://link.mercadopago.com.br/SEU-LINK-CISNE", fontePreco: "salonsoft" },
    { id: "fio-a-fio", nome: "Classic realista fio a fio", resumo: "Extensão natural, fio por fio, para um olhar delicado e realista.", duracaoMin: 120, preco: 130, sinal: 40, linkPagamento: "https://link.mercadopago.com.br/SEU-LINK-FIOAFIO", fontePreco: "salonsoft" },
    { id: "volume-brasileiro", nome: "Volume brasileiro", resumo: "Mais densidade, com acabamento leve e marcado.", duracaoMin: 120, preco: 120, sinal: 40, linkPagamento: "https://link.mercadopago.com.br/SEU-LINK-BRASILEIRO", fontePreco: "salonsoft" },
    { id: "volume-egipcio", nome: "Volume egípcio", resumo: "Volume com desenho próprio da técnica egípcia.", duracaoMin: 120, preco: 130, sinal: 40, linkPagamento: "https://link.mercadopago.com.br/SEU-LINK-EGIPCIO", fontePreco: "salonsoft" },
    { id: "anime-pluma", nome: "Animê / Pluma", resumo: "Efeito leve e destacado, com fios mais abertos.", duracaoMin: 120, preco: 199.99, sinal: 60, linkPagamento: "https://link.mercadopago.com.br/SEU-LINK-ANIME", fontePreco: "salonsoft" },
    { id: "capping", nome: "Capping 30+", resumo: "Retoque e preenchimento para quem já está com a extensão.", duracaoMin: 120, preco: 150, sinal: 45, linkPagamento: "https://link.mercadopago.com.br/SEU-LINK-CAPPING", fontePreco: "salonsoft" },
    { id: "sirena", nome: "Efeito Sirena", resumo: "Um olhar ondulado e luminoso, com acabamento exclusivo.", duracaoMin: 120, preco: 100, sinal: 30, linkPagamento: "https://link.mercadopago.com.br/SEU-LINK-SIRENA", fontePreco: "salonsoft" },
    { id: "color-brown", nome: "Color Brown", resumo: "Aplicação em tom brown, para um resultado mais natural.", duracaoMin: 120, preco: 100, sinal: 30, linkPagamento: "https://link.mercadopago.com.br/SEU-LINK-BROWN", fontePreco: "salonsoft" },
    { id: "inferiores", nome: "Cílios inferiores", resumo: "Aplicação nos cílios de baixo, para completar o olhar.", duracaoMin: 120, preco: 75, sinal: 25, linkPagamento: "https://link.mercadopago.com.br/SEU-LINK-INFERIORES", fontePreco: "salonsoft" },
    { id: "lifting-coreano", nome: "Lash lifting coreano", resumo: "Curvatura e realce dos fios naturais, sem extensão.", duracaoMin: 120, preco: 199.99, sinal: 60, linkPagamento: "https://link.mercadopago.com.br/SEU-LINK-LIFTING", fontePreco: "salonsoft" },
    { id: "remocao", nome: "Remoção", resumo: "Retirada segura da extensão, com cuidado para o fio natural.", duracaoMin: 30, preco: 20, sinal: 10, linkPagamento: "https://link.mercadopago.com.br/SEU-LINK-REMOCAO", fontePreco: "salonsoft" }
  ]
};
