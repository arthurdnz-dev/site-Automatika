import { ArrowRight, MessageCircle, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="pt-20 pb-16 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Pare de Perder Horas com <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                Trabalho Manual
              </span>
            </h1>
            <h2 className="text-xl md:text-2xl text-gray-300 mb-6 leading-relaxed max-w-4xl mx-auto">
              Tenha Automações Personalizadas Criadas para Seu Negócio
            </h2>
          </div>

          <div className="animate-fade-in-up animation-delay-200 max-w-3xl mx-auto">
            <p className="text-lg md:text-xl text-gray-400 mb-8 leading-relaxed">
              A Automatika constrói sistemas de automação inteligentes sob medida para seu negócio, 
              eliminando tarefas repetitivas, reduzindo custos e aumentando a produtividade.
            </p>
            <p className="text-base md:text-lg text-purple-300 mb-10 font-medium">
              Não vendemos soluções genéricas. Cada automação é projetada para atender exatamente seus fluxos de trabalho, necessidades e objetivos de negócio.
            </p>
          </div>

          <div className="animate-fade-in-up animation-delay-400 flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
            <a
              href="https://wa.me/5561998851318"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 rounded-lg flex items-center space-x-2 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <MessageCircle size={20} />
              <span className="font-semibold">Falar com Especialista em Automação</span>
              <ArrowRight size={18} />
            </a>
            <a
              href="https://wa.me/5561998851318"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gray-600 hover:border-purple-400 text-gray-300 hover:text-white px-8 py-4 rounded-lg flex items-center space-x-2 transition-all duration-300 hover:bg-slate-800"
            >
              <Play size={18} />
              <span className="font-semibold">Ver Automações</span>
            </a>
          </div>

          <p className="text-sm text-gray-500 animate-fade-in-up animation-delay-600">
            Sem compromisso. Resposta rápida.
          </p>
        </div>
      </div>

      <style jsx>{`
        .animate-fade-in-up {
          opacity: 0;
          animation: fadeInUp 0.8s ease-out forwards;
        }
        .animation-delay-200 {
          animation-delay: 0.2s;
        }
        .animation-delay-400 {
          animation-delay: 0.4s;
        }
        .animation-delay-600 {
          animation-delay: 0.6s;
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}