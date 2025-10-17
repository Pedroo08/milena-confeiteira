import {Star} from 'lucide-react';
const Testemunhas = () => {
    const testimonials = [
        { name: "Ana Clara S.", text: "O bolo do aniversário do meu filho ficou perfeito! Lindo e delicioso, todos amaram. A Milena é super atenciosa. Recomendo demais!", stars: 5 },
        { name: "Marcos Andrade", text: "Encomendei os docinhos para uma festa da empresa e foi um sucesso. Qualidade impecável e sabor incrível. Virei cliente fiel.", stars: 5 },
        { name: "Juliana Costa", text: "O bolo de casamento foi o ponto alto da festa. Exatamente como sonhei. Obrigada, Milena, por fazer parte desse momento!", stars: 5 },
    ];

    return (
        <section id="testimonials" className="py-20 bg-pink-50">
            <div className="container mx-auto px-6 text-center">
                {/* SEO: H2 otimizado */}
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Clientes Satisfeitos em Salvador
                </h2>
                <p className="text-gray-600 mb-12">A maior recompensa é a sua felicidade.</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="bg-white p-8 rounded-lg shadow-lg text-left transform hover:-translate-y-2 transition-transform duration-300">
                            <div className="flex mb-4">
                                {[...Array(testimonial.stars)].map((_, i) => <Star key={i} className="text-yellow-400" fill="currentColor" />)}
                            </div>
                            <p className="text-gray-600 italic mb-4">"{testimonial.text}"</p>
                            <p className="font-bold text-pink-600">- {testimonial.name}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
export default Testemunhas;