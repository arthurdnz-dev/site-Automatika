import { ArrowRight } from 'lucide-react';

export default function AutomationExamples() {
  const examples = [
    "Capturar leads do site",
    "Extrair leads do Google Maps", 
    "Responder mensagens automaticamente",
    "Enviar follow-ups",
    "Gerar conteúdo para redes sociais",
    "Criar relatórios automaticamente",
    "Atualizar sistemas de CRM",
    "Enviar notificações",
    "Agendar reuniões",
    "Coletar dados de sites",
    "Enviar documentos automaticamente",
    "Integrar múltiplos sistemas"
  ];

  return (
    <section className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Exemplos de Automações <span className="text-purple-400">Que Podemos Construir</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Se uma tarefa é repetitiva, provavelmente pode ser automatizada.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {examples.map((example, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-lg p-6 border border-slate-600 hover:border-purple-500 transition-all duration-300 transform hover:scale-105"
            >
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-purple-500 rounded-full flex-shrink-0"></div>
                <span className="text-gray-300 font-medium">{example}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="https://wa.me/5561998851318"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 rounded-lg inline-flex items-center space-x-2 transition-all duration-300 transform hover:scale-105"
          >
            <span className="font-semibold">Pergunte Sobre Sua Automação</span>
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}