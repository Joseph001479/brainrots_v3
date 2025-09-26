// TODOS SEUS PRODUTOS ORGANIZADOS AQUI
const todosProdutos = [
  {
    id: 1,
    nome: "🌮 TACORITA BICICLETA - 16.5M/S💸",
    imagem: "img/Tacorita.png",
    precoOriginal: 94.11,
    precoAtual: 64.90,
    categoria: "brainrot",
    linkCompra: "https://pedidosgarantido.online/checkout/cmfylwdso00emyj8qzd43b1i4?offer=Y3JLJYE"
  },
  {
    id: 2,
    nome: "🐵🦈🦐 LOS COMBINASIONAS - 15M/S💸",
    imagem: "img/los.png",
    precoOriginal: 72.35,
    precoAtual: 49.90,
    categoria: "brainrot",
    linkCompra: "https://seugateway.com/checkout/produto1"
  },
  {
    id: 3,
    nome: "🐵🦈🦐 LA GRANDE COMBINASSION - 10M/S💸",
    imagem: "img/la.png",
    precoOriginal: 85.41,
    precoAtual: 58.90,
    categoria: "brainrot",
    linkCompra: "https://seugateway.com/checkout/produto1"
  },
  {
    id: 4,
    nome: "🌮 LOS NOOO MY HOTSPOTSITOS - 5M/S💸",
    imagem: "img/nooo.png",
    precoOriginal: 53.50,
    precoAtual: 36.90,
    categoria: "brainrot",
    linkCompra: "https://seugateway.com/checkout/produto1"
  },
  {
    id: 5,
    nome: "🚲 CHICLETEIRA BICICLETEIRA - 3.5M/S💸",
    imagem: "img/chicleteira.png",
    precoOriginal: 72.35,
    precoAtual: 49.90,
    categoria: "brainrot",
    linkCompra: "https://seugateway.com/checkout/produto1"
  },
  {
    id: 6,
    nome: "🪸 LA EXTINCT GRANDE - 23.5M/S💸",
    imagem: "img/extinct.png",
    precoOriginal: 115.86,
    precoAtual: 79.90,
    categoria: "brainrot",
    linkCompra: "https://seugateway.com/checkout/produto1"
  },
  {
    id: 7,
    nome: "🦈 LOS BROS - 24M/S💸",
    imagem: "img/bros.png",
    precoOriginal: 115.86,
    precoAtual: 79.90,
    categoria: "brainrot",
    linkCompra: "https://seugateway.com/checkout/produto1"
  },
  {
    id: 8,
    nome: "💀 LOS HOTSPOTSITOS - 20M/S💸",
    imagem: "img/hots.png",
    precoOriginal: 130.36,
    precoAtual: 89.90,
    categoria: "brainrot",
    linkCompra: "https://seugateway.com/checkout/produto1"
  },
  {
    id: 9,
    nome: "🕰 ESOK SEKOLAH - 30M/S💸",
    imagem: "img/esok.png",
    precoOriginal: 130.36,
    precoAtual: 89.90,
    categoria: "brainrot",
    linkCompra: "https://seugateway.com/checkout/produto1"
  },
  {
    id: 10,
    nome: "✈ NUCLEARO DINOSSAURO - 15M/S Á 100M/S💸",
    imagem: "img/dinossauro.png",
    precoOriginal: 347.86,
    precoAtual: 239.90,
    categoria: "brainrot",
    linkCompra: "https://seugateway.com/checkout/produto1"
  },
  {
    id: 11,
    nome: "🦈 TRALALEDON - 27.5M/S💸",
    imagem: "img/tralaledon.png",
    precoOriginal: 362.36,
    precoAtual: 249.90,
    categoria: "brainrot",
    linkCompra: "https://seugateway.com/checkout/produto1"
  },
  {
    id: 12,
    nome: "🪸 LA SUPREME COMBINASION - 40M/S💸",
    imagem: "img/supreme.png",
    precoOriginal: 434.85,
    precoAtual: 299.90,
    categoria: "brainrot",
    linkCompra: "https://seugateway.com/checkout/produto1"
  },
  {
    id: 13,
    nome: "🍝 SPAGHETTI TUALETTI - 60M/S💸",
    imagem: "img/tualetti.png",
    precoOriginal: 289.86,
    precoAtual: 199.90,
    categoria: "brainrot",
    linkCompra: "https://seugateway.com/checkout/produto1"
  },
  {
    id: 14,
    nome: "👑 GARAMA AND MADUNDUNG 50M/S💸 Á 75M/S💸",
    imagem: "img/garama.png",
    precoOriginal: 362.36,
    precoAtual: 249.90,
    categoria: "brainrot",
    linkCompra: "https://seugateway.com/checkout/produto1"
  },
  {
    id: 15,
    nome: "👑 GARAMA AND MADUNDUNG 400M/S💸 (LIMITADO)",
    imagem: "img/garama.png",
    precoOriginal: 1014.86,
    precoAtual: 699.90,
    categoria: "brainrot",
    linkCompra: "https://seugateway.com/checkout/produto1"
  },
  {
    id: 16,
    nome: "⭐ BRAINROT SECRETO DE 1M/S💸 Á 5M/S💸",
    imagem: "img/BRAINROT SECRETO.png",
    precoOriginal: 17.26,
    precoAtual: 11.90,
    categoria: "secreto",
    linkCompra: "https://seugateway.com/checkout/produto1"
  },
  {
    id: 17,
    nome: "⭐ BRAINROT SECRETO DE 5M/S💸 Á 10M/S💸",
    imagem: "img/BRAINROT SECRETO.png",
    precoOriginal: 31.76,
    precoAtual: 21.90,
    categoria: "secreto",
    linkCompra: "https://seugateway.com/checkout/produto1"
  },
  {
    id: 18,
    nome: "⭐ BRAINROT SECRETO DE 25M/S💸 Á 50M/S💸",
    imagem: "img/BRAINROT SECRETO.png",
    precoOriginal: 72.35,
    precoAtual: 49.90,
    categoria: "secreto",
    linkCompra: "https://seugateway.com/checkout/produto1"
  },
  {
    id: 19,
    nome: "⭐ BRAINROT SECRETO DE 50M/S💸 Á 74M/S💸",
    imagem: "img/BRAINROT SECRETO.png",
    precoOriginal: 144.86,
    precoAtual: 99.90,
    categoria: "secreto",
    linkCompra: "https://seugateway.com/checkout/produto1"
  },
  {
    id: 20,
    nome: "⭐ BRAINROT SECRETO DE 75M/S💸 Á 100M/S💸",
    imagem: "img/BRAINROT SECRETO.png",
    precoOriginal: 181.11,
    precoAtual: 124.90,
    categoria: "secreto",
    linkCompra: "https://seugateway.com/checkout/produto1"
  },
  {
    id: 21,
    nome: "⭐ BRAINROT SECRETO DE 100M/S💸 Á 150M/S💸",
    imagem: "img/BRAINROT SECRETO.png",
    precoOriginal: 217.36,
    precoAtual: 149.90,
    categoria: "secreto",
    linkCompra: "https://seugateway.com/checkout/produto1"
  },
  {
    id: 22,
    nome: "⭐ BRAINROT SECRETO DE 150M/S💸 Á 250M/S💸",
    imagem: "img/BRAINROT SECRETO.png",
    precoOriginal: 289.86,
    precoAtual: 199.90,
    categoria: "secreto",
    linkCompra: "https://seugateway.com/checkout/produto1"

  },
  {
    id: 23,
    nome: "⭐ BRAINROT SECRETO DE 250M/S💸 Á 350M/S💸",
    imagem: "img/BRAINROT SECRETO.png",
    precoOriginal: 434.85,
    precoAtual: 299.90,
    categoria: "secreto",
    linkCompra: "https://seugateway.com/checkout/produto1"
  },
  {
    id: 24,
    nome: "⭐ BRAINROT SECRETO DE 500M/S💸",
    imagem: "img/BRAINROT SECRETO.png",
    precoOriginal: 1159.86,
    precoAtual: 799.90,
    categoria: "secreto",
    linkCompra: "https://seugateway.com/checkout/produto1"
  }
];