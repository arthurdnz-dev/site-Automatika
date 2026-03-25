import { Star, Quote } from 'lucide-react';
import type { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    quote: "A Automatika transformou nosso processo de geração de leads. Passamos de buscar leads manualmente para ter centenas de prospects qualificados entregues automaticamente.",
    result: "300% de aumento em leads",
    business: "Agência de Marketing",
    author: "Carlos Silva"
  },
  {
    quote: "A automação do WhatsApp que construíram para nós lida com 80% das consultas dos clientes automaticamente. Nosso tempo de resposta passou de horas para segundos.",
    result: "80% de redução no tempo de resposta",
    business: "Loja E-commerce",
    author: "Ana Costa"
  },
  {
    quote: "Costumávamos gastar 15 horas por semana em relatórios. Agora tudo é automatizado e temos insights em tempo real. É incrível!",
    result: "15 horas economizadas semanalmente",
    business: "Imobiliária",
    author: "Roberto Santos"
  },
  {
    quote: "A automação de agendamento eliminou agendamentos duplos e faltas. Nossa eficiência de compromissos aumentou drasticamente.",
    result: "90% de redução em erros de agendamento",
    business: "Clínica Médica",
    author: "Dra. Maria Oliveira"
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            O Que Nossos <span className="text-purple-400">Clientes Dizem</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Resultados reais de empresas reais que escolheram automação
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700 hover:border-purple-500 transition-all duration-300"
            >
              <div className="flex items-center mb-6">
                <Quote className="text-purple-400 mr-3" size={24} />
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-current" size={16} />
                  ))}
                </div>
              </div>
              
              <blockquote className="text-gray-300 text-lg leading-relaxed mb-6">
                "{testimonial.quote}"
              </blockquote>
              
              <div className="border-t border-slate-700 pt-6">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-white font-semibold">{testimonial.author}</p>
                    <p className="text-gray-400 text-sm">{testimonial.business}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-green-400 font-bold text-lg">{testimonial.result}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-xl p-8 border border-purple-500/30">
            <h3 className="text-2xl font-bold text-purple-300 mb-4">
              🎯 Junte-se a Centenas de Clientes Satisfeitos
            </h3>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-6">
              Não acredite apenas na nossa palavra. Veja como a automação pode transformar seu negócio também.
            </p>
            <a
              href="https://wa.me/5561998851318"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 rounded-lg inline-flex items-center space-x-2 transition-all duration-300 transform hover:scale-105"
            >
              <span className="font-semibold">Comece Sua História de Sucesso</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}