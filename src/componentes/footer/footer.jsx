import { Instagram, Facebook } from 'lucide-react';
const Footer = () => (
  <footer className="bg-gray-800 text-white py-10">
    <div className="container mx-auto px-6 text-center">
      <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Milena Confeiteira</h3>
      <p className="mb-6">Realizando sonhos em forma de açúcar em Salvador, Bahia.</p>
      <div className="flex justify-center gap-6 mb-8">
        <a href="https://www.instagram.com/milena_confeiteira/" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors">
          <Instagram size={28} />
        </a>
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors">
          <Facebook size={28} />
        </a>
      </div>
      <p className="text-gray-400 text-sm">
        Atendemos em Salvador, BA | Encomendas via WhatsApp
      </p>
      <p className="text-gray-500 text-xs mt-4">
        &copy; {new Date().getFullYear()} Milena Confeiteira. Todos os direitos reservados.
      </p>
    </div>
  </footer>
);

export default Footer;