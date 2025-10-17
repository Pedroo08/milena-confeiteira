const Galeria = () => {
  const images = [
    // SEO: Alt text das imagens otimizado com palavras-chave e localização
    { src: '/imagens/galeria/bolo-casamento.png', alt: 'Bolo de casamento de três andares com flores azuis, feito sob encomenda em Salvador' },
    { src: '/imagens/galeria/aniversario_50.png', alt: 'Bolo temático festa de aniversário em Salvador' },
    { src: '/imagens/galeria/15 anos.png', alt: 'Bolo  temático para festa de 15 anos em Salvador' },
    { src: '/imagens/galeria/doces.png', alt: 'Docinhos e brigadeiros gourmet para eventos em Salvador, BA' },
  ];

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-6 text-center">
        {/* SEO: H2 otimizado */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
          Galeria de Bolos para Festas em Salvador
        </h2>
        <p className="text-gray-600 mb-12">Um pouco do nosso trabalho feito com muito amor para clientes em toda a Bahia.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {images.map((image, index) => (
            <div key={index} className="group overflow-hidden rounded-lg shadow-lg relative">
              <img src={image.src} alt={image.alt} className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-lg font-bold text-center p-4">{image.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Galeria;