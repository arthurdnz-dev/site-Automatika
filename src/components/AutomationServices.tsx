import { MessageCircle, Users, TrendingUp, Smartphone, BarChart, Settings, Calendar } from 'lucide-react';
import type { AutomationService } from '../types';

const automations: AutomationService[] = [
  {
    title: "Automação WhatsApp",
    description: "Responda automaticamente aos leads, qualifique prospects, envie follow-ups e gerencie conversas 24/7.",
    benefits: [
      "Nunca mais perca um lead",
      "Respostas instantâneas",
      "Aumente as taxas de conversão",
      "Atenda múltiplos clientes simultaneamente"
    ],
    icon: "MessageCircle"
  },
  {
    title: "Automação de Geração de Leads",
    description: "Extraia automaticamente leads do Google Maps, sites e plataformas de redes sociais.",
    benefits: [
      "Gere centenas de clientes potenciais",
      "Elimine a prospecção manual",
      "Construa listas de leads segmentadas"
    ],
    icon: "Users"
  },
  {
    title: "Automação de Follow-up de Vendas",
    description: "Envie automaticamente mensagens de follow-up para leads que não fecharam.",
    benefits: [
      "Recupere leads perdidos",
      "Aumente as conversões de vendas",
      "Mantenha leads engajados automaticamente"
    ],
    icon: "TrendingUp"
  },
  {
    title: "Automação de Conteúdo",
    description: "Gere automaticamente posts, carrosséis e vídeos usando IA.",
    benefits: [
      "Economize tempo criando conteúdo",
      "Mantenha consistência",
      "Cresça nas redes sociais mais rápido"
    ],
    icon: "Smartphone"
  },
  {
    title: "Automação de Relatórios",
    description: "Gere automaticamente relatórios de negócios e análises.",
    benefits: [
      "Transforme horas em segundos",
      "Melhore a tomada de decisões"
    ],
    icon: "BarChart"
  },
  {
    title: "Automação de Processos Empresariais",
    description: "Automatize fluxos de trabalho internos como atualizações de CRM, notificações e entrada de dados.",
    benefits: [
      "Reduza custos",
      "Aumente a eficiência",
      "Elimine tarefas repetitivas"
    ],
    icon: "Settings"
  },
  {
    title: "Automação de Agendamento",
    description: "Permita que clientes agendem compromissos automaticamente.",
    benefits: [
      "Reduza faltas em compromissos",
      "Melhore a organização",
      "Melhor experiência do cliente"
    ],
    icon: "Calendar"
  }
];

const iconMap = {
  MessageCircle,
  Users,
  TrendingUp,
  Smartphone,
  BarChart,
  Settings,
  Calendar
};

export default function AutomationServices() {
  return (
    <section id="automations" className="py-20 bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Automações Poderosas que <span className="text-purple-400">Transformam Negócios</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {automations.map((automation, index) => {
            const IconComponent = iconMap[automation.icon as keyof typeof iconMap];
            return (
              <div 
                key={index}
                className="bg-slate-900 rounded-xl p-6 border border-slate-700 hover:border-purple-500 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
              >
                <div className="flex items-center mb-4">
                  <div className="bg-purple-600 rounded-lg p-3 mr-4">
                    <IconComponent size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{automation.title}</h3>
                </div>
                <p className="text-gray-400 mb-6">{automation.description}</p>
                <ul className="space-y-2">
                  {automation.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex} className="flex items-center text-gray-300">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3 flex-shrink-0"></div>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <p className="text-lg text-purple-300 mb-8 font-medium">
            Cada automação pode ser totalmente personalizada com base nas necessidades do seu negócio.
          </p>
        </div>
      </div>
    </section>
  );
}