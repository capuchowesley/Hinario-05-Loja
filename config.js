/* ============================================================
   CONFIGURAÇÃO DO SITE — edite só este arquivo para ajustar
   preços, WhatsApp, Pix e o lançamento do hinário completo.
   ============================================================ */
window.CONFIG = {
  // WhatsApp que recebe os pedidos: só números, com 55 + DDD + número
  whatsapp: "5512974087661",

  // Chave Pix mostrada ao cliente (CPF, e-mail, celular ou chave aleatória)
  pix: { chave: "meuidwp@duck.com", nome: "" },

  // Preço de cada hino (PDF), em reais
  precoAvulso: 2,

  // Quantos hinos tem o hinário completo
  totalHinos: 480,

  /* ---------- HINÁRIO COMPLETO (já preparado) ----------
     Enquanto estiver em produção, deixe  pronto: false.
     Quando terminar:
       1) coloque o valor em  preco  (ex.: 99.9)
       2) troque  pronto  para  true
     O botão passa de "Avise-me no lançamento" para "Quero o hinário completo"
     e a economia frente aos avulsos é calculada sozinha. */
  completo: {
    pronto: true,
    preco: 29.9,        // valor do hinário completo, em reais
    paginas: 1213,      // páginas do PDF (A4 em retrato)
    previas: [          // imagens mostradas no card do hinário completo
      { img: "img/completo/capa.jpg",   legenda: "Capa" },
      { img: "img/completo/guia.jpg",   legenda: "Guia do pianista" },
      { img: "img/completo/indice.jpg", legenda: "Índice dos 480 hinos" },
      { img: "img/completo/hino.jpg",   legenda: "Exemplo: hino 001" }
    ]
  },

  // Canal do YouTube (deixe "" para esconder os botões do canal)
  youtube: "https://youtube.com/@digitahinospiano",

  marca: "DigitaHinos · Piano dos Hinos"
};
