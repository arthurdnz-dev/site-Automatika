import { MessageCircle, Zap } from 'lucide-react';

export default function Examples() {
  const whatsappLink = 'https://wa.me/5561998851318';

  const examples = [
    'Capture leads from website',
    'Extract leads from Google Maps',
    'Respond to messages automatically',
    'Send follow-ups',
    'Generate social media content',
    'Create reports automatically',
    'Update CRM systems',
    'Send notifications',
    'Schedule meetings',
    'Collect data from websites',
    'Send documents automatically',
    'Integrate multiple systems',
  ];

  return (
    <section className="bg-[#0d1f35] py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Examples of Automations{' '}
            <span className="bg-gradient-to-r from-[#6C63FF] to-[#3B82F6] bg-clip-text text-transparent">
              We Can Build
            </span>
          </h2>
          <p className="text-xl text-gray-300">
            If a task is repetitive, it can probably be automated.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {examples.map((example, index) => (
            <div
              key={index}
              className="flex items-center gap-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-4 hover:bg-white/10 transition-colors"
            >
              <Zap size={18} className="text-[#6C63FF] flex-shrink-0" />
              <span className="text-gray-300">{example}</span>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#6C63FF] to-[#3B82F6] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-[#6C63FF]/30"
          >
            <MessageCircle size={20} />
            Ask About Your Automation
          </a>
        </div>
      </div>
    </section>
  );
}
