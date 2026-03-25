import { MessageCircle, ArrowRight } from 'lucide-react';

export default function FinalCTA() {
  const whatsappLink = 'https://wa.me/5561998851318';

  return (
    <section className="bg-gradient-to-b from-[#0A2540] to-[#0d1f35] py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Start Automating Your{' '}
          <span className="bg-gradient-to-r from-[#6C63FF] to-[#3B82F6] bg-clip-text text-transparent">
            Business Today
          </span>
        </h2>

        <p className="text-xl text-gray-300 mb-12 leading-relaxed">
          Discover how automation can eliminate repetitive work and increase your results.
        </p>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-gradient-to-r from-[#6C63FF] to-[#3B82F6] text-white px-10 py-5 rounded-lg text-xl font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-[#6C63FF]/30"
        >
          <MessageCircle size={24} />
          Contact via WhatsApp
          <ArrowRight size={24} />
        </a>
      </div>
    </section>
  );
}
