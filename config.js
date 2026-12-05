/* ============================================================
   CONFIGURAÇÃO DO SITE — edite só este arquivo para ajustar
   preços, WhatsApp, Pix e o lançamento do hinário completo.
   ============================================================ */
window.CONFIG = {
  // WhatsApp que recebe os pedidos: só números, com 55 + DDD + número
  whatsapp: "5512974087661",

  // Chave Pix mostrada ao cliente (CPF, e-mail, celular ou chave aleatória)
  pix: { chave: "meuidwp@duck.com", nome: "" },

  // Preços de cada versão ficam em produtos.js (avulso = por hino, completo = hinário inteiro)

  // Quantos hinos tem cada hinário
  totalHinos: 480,

  // PACKS de hinários completos: ao escolher N ou mais completos, o desconto vale sobre a soma deles
  packs: [
    { qtd: 3, desconto: 0.15 },   // 3 hinários: 15% de desconto
    { qtd: 5, desconto: 0.25 }    // 5 ou mais: 25% de desconto
  ],

  // Canal do YouTube (deixe "" para esconder os botões do canal)
  youtube: "https://youtube.com/@digitahinospiano",

  marca: "DigitaHinos · Hinário nº 5"
};
