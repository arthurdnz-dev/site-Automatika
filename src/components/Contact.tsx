import { MessageCircle, MapPin, Clock, ArrowRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Pronto para <span className="text-purple-400">Automatizar</span>?
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Entre em contato e vamos discutir como a automação pode transformar seu negócio
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-8">Entre em Contato</h3>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="bg-green-600 rounded-lg p-3">
                  <MessageCircle size={24} className="text-white" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white">WhatsApp</h4>
                  <p className="text-gray-400">+55 61 99885-1318</p>
                  <p className="text-sm text-green-400">Tempo de resposta mais rápido</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="bg-purple-600 rounded-lg p-3">
                  <MapPin size={24} className="text-white" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white">Localização</h4>
                  <p className="text-gray-400">Brasília, Brasil</p>
                  <p className="text-sm text-purple-400">Atendemos clientes no mundo todo</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="bg-orange-600 rounded-lg p-3">
                  <Clock size={24} className="text-white" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white">Horário Comercial</h4>
                  <p className="text-gray-400">Seg - Sex: 9:00 - 18:00 (BRT)</p>
                  <p className="text-sm text-orange-400">WhatsApp disponível 24/7</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <a
                href="https://wa.me/5561998851318"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-8 py-4 rounded-lg inline-flex items-center space-x-2 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <MessageCircle size={20} />
                <span className="font-semibold">Iniciar Conversa no WhatsApp</span>
                <ArrowRight size={18} />
              </a>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-8 border border-slate-700">
            <h3 className="text-2xl font-bold text-white mb-6">Por Que Escolher a Automatika?</h3>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-300">100% Soluções Personalizadas</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-300">Implementação Rápida</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-300">Suporte Contínuo</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-300">Resultados Comprovados</span>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-lg p-6 border border-purple-500/30 mb-8">
              <h4 className="text-lg font-semibold text-purple-300 mb-2">Consultoria Gratuita</h4>
              <p className="text-gray-300 text-sm">
                Analisaremos seus processos de negócio e identificaremos oportunidades de automação sem custo.
              </p>
            </div>

            <div className="text-center">
              <p className="text-2xl font-bold text-purple-400 mb-2">Pronto para Começar?</p>
              <p className="text-gray-400 mb-6">
                Entre em contato hoje e veja como a automação pode transformar seu negócio
              </p>
              
              <a
                href="https://wa.me/5561998851318"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 rounded-lg inline-flex items-center space-x-2 transition-all duration-300 transform hover:scale-105 w-full justify-center"
              >
                <span className="font-semibold">Obtenha Sua Consultoria Gratuita</span>
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}