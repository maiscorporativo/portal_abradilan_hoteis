import { ArrowDown, ArrowRight, CalendarDays, ConciergeBell, MapPin, Plane, ShieldCheck } from 'lucide-react';
import Reveal from '../components/Reveal';
import HotelPreferenceCTA from '../components/HotelPreferenceCTA';

/* LP cinematográfica de orçamento de hospedagem (público de alto padrão).
   Fotos: Unsplash (licença livre) — troque as URLs abaixo por fotos próprias quando houver. */

const u = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
const FOTO = {
  hero: '1543059080-f9b1272213d5',      // Avenida Paulista, São Paulo
  cidade: '1554168848-228452c09d60',    // São Paulo, vista aérea
  suite: '/quarto_intercity_anhembi.webp', // Intercity Anhembi (hotel do portal)
  quarto: '1631049307264-da0ec9d70304', // quarto executivo
  final: '/hotel_jaragua_aerea.jpg',     // Hotel Jaraguá, vista aérea
};

const EVENT_DATE = '16, 17 e 18 de março de 2027';
const EVENT_VENUE = 'Expo Center Norte';
const EVENT_ADDRESS = 'Rua José Bernardo Pinto, 333 · Vila Guilherme · São Paulo/SP';

const FAIXA = ['Curadoria de hotéis', 'Consultor dedicado', 'Transfer executivo', 'Passagem aérea', 'Agência de viagens oficial da ABRADILAN'];

const PASSOS = [
  { n: '01', titulo: 'Conte suas preferências', texto: 'Datas, número de hóspedes e os serviços que deseja incluir.' },
  { n: '02', titulo: 'Receba uma proposta sob medida', texto: 'Um consultor seleciona as melhores opções para o seu perfil.' },
  { n: '03', titulo: 'Reserve com tranquilidade', texto: 'Confirmamos cada detalhe e acompanhamos você até o check-out.' },
];

const irParaFormulario = () => document.getElementById('formulario')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

function Logos({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-5 sm:gap-7 ${className}`}>
      <img src="/logo_mais_colorida.png" alt="Mais Corporativo" className="h-11 w-auto sm:h-14 lg:h-[64px]" />
      <span className="h-12 w-px bg-white/25 sm:h-16 lg:h-[72px]" />
      <img src="/conexao_2027_color.png" alt="ABRADILAN Conexão Farma 2027" className="h-[72px] w-auto sm:h-[92px] lg:h-[104px]" />
    </div>
  );
}

function Foto({ id, alt, className = '', w = 1200 }: { id: string; alt: string; className?: string; w?: number }) {
  return (
    <div className={`group relative h-full w-full overflow-hidden rounded-[22px] ${className}`}>
      <img
        src={id.startsWith('/') ? id : u(id, w)} alt={alt} loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#020814]/80 via-transparent to-transparent" />
    </div>
  );
}

export default function OrcamentoLP() {
  return (
    <div className="lp-orcamento relative min-h-screen overflow-x-clip bg-[#020814] text-white selection:bg-[#F78A2D] selection:text-[#020814]">
      <style>{`
        .lp-orcamento .lp-row { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap: 12px; }
        .lp-orcamento .lp-cta { transition: transform .2s ease, filter .2s ease, box-shadow .2s ease; }
        .lp-orcamento .lp-cta:hover { transform: translateY(-2px); filter: brightness(1.06); }
        .lp-serif { font-family: "Playfair Display", Georgia, serif; }
        @keyframes lp-kenburns { from { transform: scale(1.12) translate3d(0,0,0); } to { transform: scale(1) translate3d(0,-1.5%,0); } }
        .lp-kenburns { animation: lp-kenburns 22s ease-out forwards; }
        @keyframes lp-rise { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: none; } }
        .lp-rise { opacity: 0; animation: lp-rise 1s cubic-bezier(.2,.7,.2,1) forwards; }
        @keyframes lp-faixa { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .lp-faixa { animation: lp-faixa 40s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .lp-kenburns, .lp-faixa { animation: none; } .lp-rise { animation: none; opacity: 1; } }
        @media (max-width: 639px) {
          .lp-orcamento .lp-row { grid-template-columns: 1fr; }
          /* campos curtos seguem lado a lado no celular: formulário mais curto */
          .lp-orcamento .lp-row.lp-pair { grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap: 10px; }
          .lp-orcamento .lp-hide-mobile { display: none; }
          .lp-orcamento .lp-form-card { padding: 26px 16px 24px !important; border-radius: 22px !important; }
        }
      `}</style>

      {/* ════════ HERO ════════ */}
      <section className="relative isolate">
        {/* foto em tela cheia com tratamento noturno */}
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
          <img
            src={u(FOTO.hero, 2400)} alt="" fetchPriority="high"
            className="lp-kenburns h-full w-full object-cover object-[60%_30%] [filter:brightness(.42)_saturate(.7)_contrast(1.1)_hue-rotate(-8deg)]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#020814] via-[#020814]/75 to-[#020814]/20" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020814]/70 via-transparent to-[#020814]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_20%,rgba(247,138,45,0.18),transparent_55%)]" />
        </div>

        <div className="relative z-10 mx-auto grid max-w-[1320px] items-start gap-7 px-5 pb-24 pt-5 sm:gap-12 sm:px-10 lg:grid-cols-[minmax(0,1fr)_520px] lg:gap-16 lg:pt-9 xl:grid-cols-[minmax(0,1fr)_540px]">
          {/* texto */}
          <div className="[container-type:inline-size]">
            {/* margem negativa compensa a borda transparente do PNG do logo */}
            <Logos className="-ml-[17px] mb-5 sm:-ml-[22px] sm:mb-8 lg:-ml-[25px] lg:mb-10" />

            <p className="lp-rise mb-4 sm:mb-8 flex items-center gap-4 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F78A2D] sm:text-[11px] sm:tracking-[0.34em]" style={{ animationDelay: '.1s' }}>
              <span className="h-px w-12 bg-[#F78A2D]" /> Agência de viagens oficial
            </p>

            <h1 className="lp-rise font-sans" style={{ animationDelay: '.2s' }}>
              <span className="block text-[2.9rem] font-extralight uppercase leading-[0.95] tracking-[-0.02em] sm:text-[4.4rem] xl:text-[5rem]">
                Hospedagem
              </span>
              <span className="lp-serif mt-2 block whitespace-nowrap text-[min(4.6rem,11cqw)] italic leading-[1.1] text-[#F78A2D]">
                Conexão Farma&nbsp;2027
              </span>
            </h1>

            {/* celular: versão enxuta para o formulário aparecer já na primeira dobra */}
            <p className="lp-rise mt-4 text-[15px] font-light leading-snug text-white/75 sm:hidden" style={{ animationDelay: '.35s' }}>
              Hotéis a minutos do Expo Center Norte, com consultor dedicado.
            </p>
            <p className="lp-rise mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] font-semibold text-white/90 sm:hidden" style={{ animationDelay: '.45s' }}>
              <span className="inline-flex items-center gap-1.5"><CalendarDays size={15} strokeWidth={1.8} className="text-[#F78A2D]" /> 16, 17 e 18/03/2027</span>
              <span className="inline-flex items-center gap-1.5"><MapPin size={15} strokeWidth={1.8} className="text-[#F78A2D]" /> {EVENT_VENUE}</span>
            </p>

            <p className="lp-rise mt-8 hidden max-w-[33rem] text-lg font-light leading-[1.75] text-white/75 sm:block" style={{ animationDelay: '.35s' }}>
              Hotéis selecionados a poucos minutos do Expo Center Norte e um consultor dedicado
              cuidando de cada detalhe da sua estadia — do quarto ao transfer.
            </p>

            <div className="lp-rise mt-10 hidden max-w-[38rem] gap-3 sm:flex" style={{ animationDelay: '.5s' }}>
              <div className="flex shrink-0 items-center gap-3.5 rounded-2xl border border-white/15 bg-white/[0.06] px-5 py-4 backdrop-blur-xl">
                <CalendarDays size={20} strokeWidth={1.5} className="shrink-0 text-[#F78A2D]" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-white/50">Data</p>
                  <p className="mt-0.5 whitespace-nowrap text-[15px] font-semibold">{EVENT_DATE}</p>
                </div>
              </div>
              <div className="flex flex-1 items-center gap-3.5 rounded-2xl border border-white/15 bg-white/[0.06] px-5 py-4 backdrop-blur-xl">
                <MapPin size={20} strokeWidth={1.5} className="shrink-0 text-[#F78A2D]" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-white/50">Local</p>
                  <p className="mt-0.5 text-[15px] font-semibold">{EVENT_VENUE}</p>
                </div>
              </div>
            </div>
            <p className="lp-rise mt-3 hidden pl-1 sm:block text-[13px] text-white/45" style={{ animationDelay: '.55s' }}>{EVENT_ADDRESS}</p>

            <div className="lp-rise mt-14 hidden items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/40 lg:flex" style={{ animationDelay: '.8s' }}>
              <ArrowDown size={14} className="animate-bounce" /> Conheça a experiência
            </div>
          </div>

          {/* formulário em vidro sobre a foto */}
          <div className="lp-rise scroll-mt-8" style={{ animationDelay: '.45s' }}>
            <HotelPreferenceCTA variant="inline" />
          </div>
        </div>
      </section>

      {/* ════════ FAIXA ════════ */}
      <div className="relative z-10 overflow-hidden border-y border-white/[0.08] bg-[#030B18] py-6">
        <div className="lp-faixa flex w-max items-center">
          {[0, 1].map(k => (
            <div key={k} className="flex items-center" aria-hidden={k === 1}>
              {[...FAIXA, ...FAIXA].map((t, i) => (
                <span key={i} className="flex items-center">
                  <span className="lp-serif whitespace-nowrap px-8 text-2xl italic text-white/80 sm:text-[1.7rem]">{t}</span>
                  <span className="text-[#F78A2D]">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ════════ A EXPERIÊNCIA (bento) ════════ */}
      <section className="relative z-10 mx-auto max-w-[1320px] px-5 py-24 sm:px-10 lg:py-32">
        <Reveal className="mb-14 grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <p className="mb-5 flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.34em] text-[#F78A2D]">
              <span className="h-px w-12 bg-[#F78A2D]" /> A experiência
            </p>
            <h2 className="text-[2.4rem] font-extralight uppercase leading-[1] tracking-[-0.02em] sm:text-[3.6rem]">
              Cada detalhe, <span className="lp-serif normal-case italic text-[#F78A2D]">resolvido</span>
            </h2>
          </div>
          <p className="max-w-md text-[16px] font-light leading-relaxed text-white/60 lg:justify-self-end">
            Você foca nos seus negócios no Conexão Farma. A Mais Corporativo cuida da hospedagem,
            dos deslocamentos e de tudo o que estiver entre um e outro.
          </p>
        </Reveal>

        <div className="grid auto-rows-[220px] gap-4 md:grid-cols-4 md:auto-rows-[240px]">
          <Reveal className="md:col-span-2 md:row-span-2">
            <div className="relative h-full min-h-[420px]">
              <Foto id={FOTO.suite} alt="Quarto Standard do Hotel Intercity Anhembi" w={1400} />
              <div className="absolute bottom-0 left-0 p-7">
                <p className="lp-serif text-3xl italic">Curadoria de hotéis</p>
                <p className="mt-2 max-w-sm text-sm text-white/70">Seleção de hotéis próximos ao Expo Center Norte, escolhidos para o seu perfil.</p>
              </div>
            </div>
          </Reveal>

          <Reveal className="md:col-span-2">
            <div className="flex h-full items-center gap-6 rounded-[22px] border border-white/10 bg-gradient-to-br from-[#0E2142] to-[#061227] p-7">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#F78A2D]/40">
                <ConciergeBell size={24} strokeWidth={1.4} className="text-[#F78A2D]" />
              </div>
              <div>
                <p className="text-xl font-semibold">Consultor dedicado</p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/60">Um único ponto de contato, do pedido ao check-out, inclusive pelo WhatsApp.</p>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="relative h-full">
              <Foto id={FOTO.quarto} alt="Quarto executivo" w={800} />
            </div>
          </Reveal>

          <Reveal>
            <div className="flex h-full flex-col justify-between rounded-[22px] border border-white/10 bg-white/[0.03] p-7">
              <Plane size={24} strokeWidth={1.4} className="text-[#F78A2D]" />
              <div>
                <p className="text-xl font-semibold">Aéreo e transfer</p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/60">Toda a logística da viagem no mesmo atendimento.</p>
              </div>
            </div>
          </Reveal>

          <Reveal className="md:col-span-3">
            <div className="relative h-full min-h-[220px]">
              <Foto id={FOTO.cidade} alt="São Paulo vista do alto" w={1800} />
              <div className="absolute bottom-0 left-0 flex items-end gap-4 p-7">
                <MapPin size={22} strokeWidth={1.5} className="mb-1 text-[#F78A2D]" />
                <div>
                  <p className="lp-serif text-3xl italic">São Paulo</p>
                  <p className="mt-1 text-sm text-white/70">{EVENT_VENUE} · {EVENT_DATE}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="flex h-full flex-col justify-between rounded-[22px] border border-[#F78A2D]/25 bg-gradient-to-br from-[#F78A2D]/[0.12] to-transparent p-7">
              <ShieldCheck size={24} strokeWidth={1.4} className="text-[#F78A2D]" />
              <div>
                <p className="text-xl font-semibold">Agência oficial</p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/60">Mais Corporativo, agência de viagens oficial da ABRADILAN.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ════════ COMO FUNCIONA ════════ */}
      <section className="relative z-10 border-t border-white/[0.08]">
        <div className="mx-auto max-w-[1320px] px-5 py-24 sm:px-10 lg:py-28">
          <Reveal className="mb-16 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="text-[2.4rem] font-extralight uppercase leading-[1] tracking-[-0.02em] sm:text-[3.6rem]">
              Como <span className="lp-serif normal-case italic text-[#F78A2D]">funciona</span>
            </h2>
            <p className="max-w-sm text-[15px] font-light text-white/55">Três passos entre o seu pedido e a sua estadia confirmada.</p>
          </Reveal>
          <div className="grid gap-px overflow-hidden rounded-[22px] border border-white/10 bg-white/10 md:grid-cols-3">
            {PASSOS.map(p => (
              <Reveal key={p.n} className="bg-[#020814] p-8 lg:p-10">
                <span className="lp-serif block text-[4.5rem] italic leading-none text-[#F78A2D]/90">{p.n}</span>
                <p className="mt-8 text-xl font-semibold">{p.titulo}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-white/55">{p.texto}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ CHAMADA FINAL ════════ */}
      <section className="relative isolate z-10 overflow-hidden">
        <img src={FOTO.final} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover [filter:brightness(.38)_saturate(.75)]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#020814] via-[#020814]/40 to-[#020814]" />
        <Reveal className="mx-auto max-w-4xl px-5 py-32 text-center sm:px-10 lg:py-40">
          <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.34em] text-[#F78A2D]">16 · 17 · 18 de março de 2027</p>
          <h2 className="text-[2.5rem] font-extralight uppercase leading-[1] tracking-[-0.02em] sm:text-[4.4rem]">
            Garanta sua estadia
            <span className="lp-serif mt-2 block normal-case italic text-[#F78A2D]">com antecedência</span>
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-[17px] font-light leading-relaxed text-white/70">
            Nas datas do evento, a procura por hotéis na região do Expo Center Norte aumenta.
            Envie sua solicitação e receba uma proposta sob medida.
          </p>
          <button
            type="button" onClick={irParaFormulario}
            className="lp-cta mt-11 inline-flex h-[64px] items-center gap-3 rounded-2xl bg-gradient-to-br from-[#F9A04A] via-[#F78A2D] to-[#E0701A] px-10 text-[15px] font-extrabold uppercase tracking-[0.08em] text-[#1a0f04] shadow-[0_20px_50px_-12px_rgba(247,138,45,0.7)]"
          >
            Solicitar meu orçamento <ArrowRight size={18} strokeWidth={2.5} />
          </button>
        </Reveal>
      </section>

      {/* ════════ RODAPÉ ════════ */}
      <footer className="relative z-10 border-t border-white/[0.08] bg-[#01060F]">
        <div className="mx-auto flex max-w-[1320px] flex-col items-center gap-6 px-5 py-12 text-center sm:px-10 md:flex-row md:justify-between md:text-left">
          <Logos />
          <p className="max-w-md text-xs leading-relaxed text-white/40 md:text-right">
            © {new Date().getFullYear()} Mais Corporativo, agência de viagens oficial da ABRADILAN.<br />
            Preços e condições sujeitos a disponibilidade e alterações sem prévio aviso.<br />
            Fotos ilustrativas. · <a href="/privacidade" className="underline-offset-4 hover:text-white/70 hover:underline">Política de Privacidade</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
