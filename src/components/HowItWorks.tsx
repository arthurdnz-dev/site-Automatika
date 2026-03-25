import { MessageCircle, Search, Code, Rocket } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: MessageCircle,
      title: "Entre em Contato",
      description: "Fale conosco via WhatsApp para discutir suas necessidades de automação",
      color: "from-green-500 to-green-600"
    },
    {
      icon: Search,
      title: "Análise de Automação", 
      description: "Analisamos seus fluxos de trabalho e identificamos oportunidades de automação",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Code,
      title: "Desenvolvimento",
      description: "Nossa equipe constrói seu sistema de automação personalizado",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Rocket,
      title: "Implementação",
      description: "Implementamos, testamos e ficamos responsáveis pela manutenção",
      color: "from-orange-500 to-orange-600"
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Como <span className="text-purple-400">Funciona</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Da ideia à implementação em apenas 4 passos simples
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div key={index} className="text-center">
                <div className="relative mb-6">
                  <div className={`bg-gradient-to-br ${step.color} rounded-full p-6 mx-auto w-20 h-20 flex items-center justify-center shadow-lg`}>
                    <IconComponent size={32} className="text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 bg-slate-900 text-purple-400 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 border-purple-500">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed">{step.description}</p>
              </div>
            );
          })}
        </div>

        {/* Connection lines for desktop */}
        <div className="hidden lg:block relative mt-16">
          <div className="absolute top-0 left-0 w-full h-1 flex items-center justify-between">
            {[1, 2, 3].map((_, index) => (
              <div key={index} className="flex-1 mx-8">
                <div className="h-0.5 bg-gradient-to-r from-purple-500 to-blue-500"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}