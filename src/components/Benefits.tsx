import { Clock, DollarSign, Zap, Star, Users, Shield } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      icon: Clock,
      title: "Economize Dezenas de Horas Mensais",
      description: "Automatize tarefas repetitivas e foque no que realmente importa"
    },
    {
      icon: DollarSign, 
      title: "Reduza Custos Operacionais",
      description: "Elimine a necessidade de funcionários adicionais para tarefas rotineiras"
    },
    {
      icon: Zap,
      title: "Aumente a Velocidade de Resposta", 
      description: "Responda a clientes e leads em segundos, não em horas"
    },
    {
      icon: Star,
      title: "Melhore a Experiência do Cliente",
      description: "Forneça atendimento consistente e profissional 24/7"
    },
    {
      icon: Users,
      title: "Escale Sem Contratar",
      description: "Atenda mais clientes sem aumentar o tamanho da sua equipe"
    },
    {
      icon: Shield,
      title: "Elimine Erros Humanos",
      description: "Reduza erros e garanta qualidade consistente"
    }
  ];

  return (
    <section id="benefits" className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Por Que Escolher <span className="text-purple-400">Automação</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
            Automação não é um custo, é um investimento que se paga economizando tempo e aumentando receita.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div 
                key={index}
                className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700 hover:border-purple-500 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
              >
                <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg p-4 mb-6 w-fit">
                  <IconComponent size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">{benefit.title}</h3>
                <p className="text-gray-400 leading-relaxed">{benefit.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-xl p-8 border border-purple-500/30">
            <h3 className="text-2xl font-bold text-purple-300 mb-4">
              💡 Fato sobre ROI de Automação
            </h3>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Empresas que implementam automação normalmente veem um <span className="text-purple-400 font-semibold">ROI de 200-400%</span> nos 
              primeiros 6 meses através de economia de tempo e aumento de produtividade.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}