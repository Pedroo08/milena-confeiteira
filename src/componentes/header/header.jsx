import { ShoppingCart, MessageCircle, } from 'lucide-react';

const WHATSAPP_NUMBER = "557582796014"; // Coloque o número de WhatsApp aqui
const WHATSAPP_LINK_DUVIDA = `https://wa.me/${WHATSAPP_NUMBER}?text=Olá,%20Milena!%20Vi%20seu%20site%20e%20gostaria%20de%20tirar%20uma%20dúvida.`;
const WHATSAPP_LINK_ORCAMENTO = `https://wa.me/${WHATSAPP_NUMBER}?text=Olá,%20Milena!%20Gostaria%20de%20fazer%20um%20orçamento.`;

const Header = () => (
  <header className="relative h-screen flex items-center justify-center text-white text-center px-4">
    {/* Imagem de fundo com sobreposição escura para legibilidade */}
    <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/imagens/bolo-de-casamento.webp')" }}>
      <div className="absolute inset-0 bg-black opacity-50"></div>
    </div>
    
    {/* Conteúdo do Banner */}
    <div className="relative z-10">
      <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
        Transformando seus momentos em doces memórias
      </h1>
      <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8">
        Bolos, doces e sobremesas personalizadas para aniversários, casamentos e todas as suas celebrações especiais.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a 
          href={WHATSAPP_LINK_ORCAMENTO}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-8 rounded-full transition-transform transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
        >
          <ShoppingCart size={20} />
          Fazer um Orçamento
        </a>
        <a 
          href={WHATSAPP_LINK_DUVIDA}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-transparent border-2 border-white hover:bg-white hover:text-pink-500 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-lg flex items-center justify-center gap-2"
        >
          <MessageCircle size={20} />
          Tirar uma Dúvida
        </a>
      </div>
    </div>
  </header>
);

export default Header;