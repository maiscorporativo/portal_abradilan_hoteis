import { CalendarDays, MapPin } from 'lucide-react';
import Reveal from '../components/Reveal';
import HotelPreferenceCTA from '../components/HotelPreferenceCTA';

/* LP enxuta de orçamento de hospedagem: só logo do evento, headline,
   data/local e o formulário (versão simplificada do "Não encontrou o hotel"). */

const EVENT_DATE = '16, 17 e 18 de março de 2027';
const EVENT_VENUE = 'Expo Center Norte';
const EVENT_ADDRESS = 'Rua José Bernardo Pinto, 333, Vila Guilherme, São Paulo/SP';

export default function OrcamentoLP() {
  return (
    <div className="min-h-screen bg-primary-main text-white selection:bg-gold selection:text-white relative overflow-x-clip">
      {/* brilho de fundo */}
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full bg-gold/10 blur-[160px]" />

      <main className="relative max-w-[1200px] mx-auto px-4 sm:px-6 py-12 lg:py-20 grid lg:grid-cols-[5fr_6fr] gap-10 lg:gap-16 items-start">
        {/* Esquerda: logo, headline, data e local */}
        <Reveal className="flex flex-col items-center lg:items-start text-center lg:text-left">
          <img
            src="/conexao_2027_color.png"
            alt="ABRADILAN Conexão Farma 2027"
            className="w-[170px] sm:w-[200px] lg:w-[220px] h-auto mb-8 lg:-ml-2 drop-shadow-2xl"
          />

          <h1 className="text-[2rem] sm:text-[2.6rem] lg:text-[2.9rem] font-black uppercase leading-[1.05] tracking-tight mb-8 text-balance">
            Hospedagem <span className="text-[#F78A2D]">Conexão Farma 2027</span>
          </h1>

          <div className="flex flex-col gap-4 w-full max-w-md lg:max-w-none">
            <div className="flex items-start gap-4 bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-left">
              <div className="w-11 h-11 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                <CalendarDays size={20} className="text-gold" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-neutral-400 mb-1">Data</p>
                <p className="font-semibold text-white">{EVENT_DATE}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-left">
              <div className="w-11 h-11 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                <MapPin size={20} className="text-gold" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-neutral-400 mb-1">Local</p>
                <p className="font-semibold text-white">{EVENT_VENUE}</p>
                <p className="text-sm text-neutral-400 leading-snug mt-0.5">{EVENT_ADDRESS}</p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Direita: formulário */}
        <div className="w-full">
          <HotelPreferenceCTA variant="inline" />
        </div>
      </main>

      <footer className="relative border-t border-white/5 py-6 px-4 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} Mais Corporativo · Preços e condições sujeitos a disponibilidade e alterações sem prévio aviso.
      </footer>
    </div>
  );
}
