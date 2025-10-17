import {  CakeSlice, MessageCircle, Heart } from 'lucide-react';


const Pedir = () => (
    <section id="how-to-order" className="py-20 bg-white">
        <div className="container mx-auto px-6 text-center">
            {/* SEO: H2 otimizado */}
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                Como Encomendar seu Bolo em Salvador
            </h2>
            <p className="text-gray-600 mb-12">Em 3 passos simples, sua festa terá um bolo inesquecível.</p>
            <div className="flex flex-col md:flex-row justify-center gap-8">
                <div className="flex-1 text-center p-6">
                    <div className="bg-pink-500 text-white rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 transform hover:scale-110 transition-transform duration-300">
                        <CakeSlice size={40} />
                    </div>
                    <h3 className="text-xl font-bold mb-2">1. Inspire-se</h3>
                    <p className="text-gray-600">Navegue em nossa galeria e cardápio para escolher o bolo dos seus sonhos.</p>
                </div>
                <div className="flex-1 text-center p-6">
                    <div className="bg-pink-500 text-white rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 transform hover:scale-110 transition-transform duration-300">
                        <MessageCircle size={40} />
                    </div>
                    <h3 className="text-xl font-bold mb-2">2. Fale Conosco</h3>
                    <p className="text-gray-600">Clique em "Fazer um Orçamento" e nos conte sua ideia, sabor, tamanho e tema.</p>
                </div>
                <div className="flex-1 text-center p-6">
                    <div className="bg-pink-500 text-white rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 transform hover:scale-110 transition-transform duration-300">
                        <Heart size={40} />
                    </div>
                    <h3 className="text-xl font-bold mb-2">3. Agende e Celebre</h3>
                    <p className="text-gray-600">Confirmaremos os detalhes e a data para garantir que seu doce chegue perfeito para a festa.</p>
                </div>
            </div>
        </div>
    </section>
);

export default Pedir;