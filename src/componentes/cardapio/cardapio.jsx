const cardapio = () => {
    const menuItems = {
        "Massas": ["Baunilha", "Chocolate", "Amanteigada"],
        "Recheios": ["Brigadeiro", "Chocolate", "Morango", "Coco", "Creme belga"],
        "Tamanhos": ["15cm - serve 15", "20cm - serve 20", "25cm - serve 30", "30cm - serve 40+", "35cm - serve 50+", "45cm - serve 60+"],
        "Doces": ["Brigadeiro", "Beijinho", "Casadinho", "Bicho de Pé"]
    }

    return (
        <section id="menu" className="py-20 bg-pink-50">
            <div className="container mx-auto px-6 text-center">
                {/* SEO: H2 otimizado */}
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Cardápio de Bolos e Doces
                </h2>
                <p className="text-gray-600 mb-12">Opções deliciosas para montar o bolo perfeito para seu evento em Salvador.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {Object.entries(menuItems).map(([category, items]) => (
                        <div key={category} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                            <h3 className="text-xl font-bold text-pink-600 mb-4">{category}</h3>
                            <ul className="text-gray-600 text-left">
                                {items.map(item => <li key={item} className="mb-2 pl-4 border-l-2 border-pink-200">{item}</li>)}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
export default cardapio;