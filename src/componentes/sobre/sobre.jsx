
const Secao = () => (
  <section id="about" className="py-20 bg-pink-50">
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2">
          <img 
            src="/imagens/Milena.png" 
            // SEO: Alt text otimizado
            alt="Milena, a confeiteira, em seu ateliê de bolos em Salvador" 
            className="rounded-lg shadow-2xl mx-auto w-full max-w-md object-cover h-[480px]"
          />
        </div>
        <div className="md:w-1/2 text-center md:text-left">
          {/* SEO: H2 otimizado */}
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Confeitaria com Amor em Salvador
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Olá, eu sou a Milena! Desde pequena, a cozinha sempre foi o meu lugar favorito. O cheiro de bolo assando e a alegria de ver um doce tomando forma me fascinavam. Hoje, transformei essa paixão em profissão aqui em Salvador.
          </p>
          <p className="text-gray-600 leading-relaxed mt-4">
            Na Milena Confeiteira, cada bolo e cada doce são feitos com os melhores ingredientes, muito carinho e atenção aos detalhes. Meu objetivo é mais do que entregar uma sobremesa: é participar dos seus momentos mais felizes, criando memórias doces que durarão para sempre.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default Secao;