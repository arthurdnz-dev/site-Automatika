import { ArrowRight, CheckCircle } from 'lucide-react';

export default function CustomAutomation() {
  const features = [
    "Adaptada ao seu fluxo de trabalho",
    "Construída para suas necessidades de negócio",
    "Flexível e escalável",
    "Funciona com suas ferramentas existentes"
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-slate-900 to-blue-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Automação Personalizada Construída para <span className="text-purple-400">Seu Negócio</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Cada negócio é diferente, e seus processos também. A Automatika cria sistemas de 
            automação totalmente personalizados projetados especificamente para suas operações.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="text-green-500 flex-shrink-0" size={24} />
                  <span className="text-gray-300 text-lg">{feature}</span>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <p className="text-2xl font-semibold text-purple-300 mb-8">
                "Se você consegue descrever o processo, nós conseguimos automatizar."
              </p>
              
              <a
                href="https://wa.me/5561998851318"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 rounded-lg flex items-center space-x-2 transition-all duration-300 transform hover:scale-105 inline-flex"
              >
                <span className="font-semibold">Solicite Sua Automação Personalizada</span>
                <ArrowRight size={18} />
              </a>
            </div>
          </div>

          <div className="lg:pl-8">
            <div className="bg-slate-800 rounded-xl p-8 border border-slate-700">
              <h3 className="text-2xl font-bold text-white mb-6">O Que Podemos Automatizar:</h3>
              <div className="space-y-4">
                <div className="border-l-4 border-purple-500 pl-4">
                  <h4 className="text-lg font-semibold text-purple-300 mb-1">Fluxos de Marketing</h4>
                  <p className="text-gray-400">Captura de leads, nutrição, criação de conteúdo, postagem em redes sociais</p>
                </div>
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="text-lg font-semibold text-blue-300 mb-1">Processos de Vendas</h4>
                  <p className="text-gray-400">Follow-ups, geração de propostas, atualizações de CRM, gestão de pipeline</p>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <h4 className="text-lg font-semibold text-green-300 mb-1">Suporte ao Cliente</h4>
                  <p className="text-gray-400">Roteamento de tickets, automação de respostas, pesquisas de satisfação</p>
                </div>
                <div className="border-l-4 border-yellow-500 pl-4">
                  <h4 className="text-lg font-semibold text-yellow-300 mb-1">Operações</h4>
                  <p className="text-gray-400">Entrada de dados, relatórios, notificações, integração entre ferramentas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}