import { Building, Home, Heart, ShoppingCart, Briefcase } from 'lucide-react';
import type { Solution } from '../types';

const solutions: Solution[] = [
  {
    industry: "Agências de Marketing",
    services: ["Geração de leads", "Automação de conteúdo", "Relatórios"]
  },
  {
    industry: "Imobiliárias", 
    services: ["Captura de leads", "Follow-up", "Agendamento"]
  },
  {
    industry: "Clínicas",
    services: ["Agendamento", "Lembretes", "Comunicação"]
  },
  {
    industry: "E-commerce",
    services: ["Automação de suporte", "Notificações", "Relatórios"]
  },
  {
    industry: "Pequenas Empresas",
    services: ["Automação WhatsApp", "Gestão de leads", "Fluxos de trabalho"]
  }
];

const iconMap = [Building, Home, Heart, ShoppingCart, Briefcase];

export default function Solutions() {
  return (
    <section id="solutions" className="py-20 bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Soluções por <span className="text-purple-400">Setor</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Estratégias de automação sob medida para cada tipo de negócio
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => {
            const IconComponent = iconMap[index];
            return (
              <div 
                key={index}
                className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-8 border border-slate-700 hover:border-purple-500 transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex items-center mb-6">
                  <div className="bg-purple-600 rounded-lg p-3 mr-4">
                    <IconComponent size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{solution.industry}</h3>
                </div>
                
                <ul className="space-y-3">
                  {solution.services.map((service, serviceIndex) => (
                    <li key={serviceIndex} className="flex items-center text-gray-300">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3 flex-shrink-0"></div>
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}