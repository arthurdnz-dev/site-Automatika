import { MessageCircle, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 border-t border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="text-2xl font-bold text-white mb-4">
              Auto<span className="text-purple-400">matika</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Construímos sistemas de automação personalizados que eliminam tarefas repetitivas, 
              reduzem custos e aumentam a produtividade para empresas de todos os tamanhos.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://wa.me/5561998851318"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white p-3 rounded-lg transition-colors"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Serviços</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Automação WhatsApp</li>
              <li>Geração de Leads</li>
              <li>Follow-up de Vendas</li>
              <li>Automação de Conteúdo</li>
              <li>Automação de Processos</li>
              <li>Integrações Personalizadas</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Contato</h3>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-center space-x-2">
                <MessageCircle size={16} />
                <span>+55 61 99885-1318</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin size={16} />
                <span>Brasília, Brasil</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} Automatika. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Termos de Serviço
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}