
import React from 'react';
import Navbar from './components/Navbar';
import FAQAccordion from './components/FAQAccordion';
import ParticleGlobe from './components/ParticleGlobe';

import HowItWorks from './components/HowItWorks';
import CountUpAnimation from './components/CountUpAnimation';
import { PricingPlan, Feature, FAQItem } from './types';
import { Check, ArrowUpRight, Users, TrendingUp, Box, Rocket, Layout, Search, BarChart3, ChevronRight, Monitor, Binoculars } from 'lucide-react';

const pricingPlans: PricingPlan[] = [
  {
    name: 'Mensal',
    price: '119,90',
    period: '/mês',
    description: 'Flexibilidade total para começar seu negócio.',
    features: [
      'Acesso completo à plataforma',
      'Criação ilimitada de apps',
      'Prospecção inteligente',
      'Gerador de contratos',
      'Suporte via chat'
    ],
    cta: 'Assinar Mensal',
    link: 'https://go.perfectpay.com.br/PPU38CQ7K0G',
  },
  {
    name: 'Anual',
    price: '199,00',
    period: '/ano',
    isPopular: true,
    description: 'O melhor custo-benefício para quem quer escalar.',
    features: [
      'Tudo do plano mensal',
      'Economia de ~75%',
      'Prioridade nas atualizações',
      'Suporte prioritário',
      'Mentoria em grupo'
    ],
    cta: 'Assinar Anual',
    link: 'https://go.perfectpay.com.br/PPU38CQ7FCM'
  },
  {
    name: 'Vitalício',
    price: '299,00',
    period: '/único',
    description: 'Acesso único e eterno. Sem mensalidades.',
    features: [
      'Acesso vitalício ao Boltify',
      'Sem renovações futuras',
      'Todas atualizações inclusas',
      'Suporte VIP exclusivo',
      'Comunidade Alpha'
    ],
    cta: 'Garantir Vitalício',
    link: 'https://go.perfectpay.com.br/PPU38CQ6SK4',
    paymentLabel: 'PARCELE EM ATÉ 12X'
  }
];

const features: Feature[] = [
  {
    title: 'Criação com IA',
    description: 'Nossa inteligência artificial gera projetos completos baseados nas suas respostas.',
    imageUrl: '/criacao-ia-correta.png',
    imageClass: 'object-top'
  },
  {
    title: 'Atualizações com 1 Clique',
    description: 'Modifique e evolua seus projetos existentes sem complicação.',
    imageUrl: '/cafe.png'
  },
  {
    title: 'Visual Personalizado',
    description: 'Escolha cores, fontes e estilos para seu projeto.',
    imageUrl: '/identidade-visual.png'
  },
  {
    title: 'Prospecção Inteligente',
    description: 'Encontre e qualifique leads automaticamente com ferramentas de IA.',
    imageUrl: '/prospeccao.png'
  }
];

const faqs: FAQItem[] = [
  {
    question: 'O que é um SaaS e como a Boltify IA ajuda?',
    answer: 'SaaS (Software as a Service) é um modelo de software baseado em assinatura. A Boltify IA automatiza todo o processo de desenvolvimento, desde a ideia inicial até o deploy final, permitindo que você lance produtos profissionais em minutos sem precisar programar.'
  },
  {
    question: 'Por que a Boltify IA é diferente?',
    answer: 'Ao contrário de outras ferramentas que entregam apenas o front-end, a Boltify gera a aplicação completa: back-end, banco de dados, painel administrativo e landing page de vendas, tudo integrado e pronto para uso.'
  },
  {
    question: 'Quais recursos estão incluídos?',
    answer: 'Dependendo do seu plano, você terá acesso ao Gerador de SaaS, ferramenta de prospecção de leads, sistema de personalização visual, suporte dedicado e uma comunidade exclusiva de criadores.'
  },
  {
    question: 'Quais são os planos disponíveis?',
    answer: 'Oferecemos planos Mensal, Trimestral (mais popular) e Anual. Cada um foi desenhado para atender diferentes estágios da sua jornada como empreendedor digital.'
  },
  {
    question: 'Como funciona o suporte?',
    answer: 'Nossa equipe de suporte está disponível via chat e email para ajudar com qualquer dúvida técnica ou estratégica que você possa ter durante a criação do seu negócio.'
  }
];

const App: React.FC = () => {
  return (
    <div className="min-h-screen relative text-white selection:bg-purple-500/30">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 text-center max-w-5xl mx-auto relative z-10">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-[1.1]">
          O novo padrão na criação <br />
          de <span className="text-red-vibrant">SaaS inteligentes</span>
        </h1>
        <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
          Conheça a <span className="text-red-vibrant font-semibold">Boltify IA</span> e crie negócios digitais completos com o poder da IA.
        </p>
        <a href="#planos" className="inline-block px-8 py-4 bg-red-vibrant rounded-xl text-white font-bold text-lg hover:scale-105 transition-transform">
          Assinar Agora
        </a>

        {/* Dashboard Preview */}
        <div className="mt-20 px-4 md:px-0">
          <div className="max-w-[940px] mx-auto aspect-video glass-card rounded-[12px] p-1.5 md:p-2 float-animation overflow-hidden border border-red-500/20 shadow-[0_20px_50px_rgba(255,0,0,0.1),0_0_30px_rgba(255,0,0,0.05)]">
            <div className="bg-[#0B0E14] rounded-[8px] overflow-hidden w-full h-full flex flex-col border border-white/5">
              {/* Browser Header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-[#0a0a0b] border-b border-white/5 shrink-0">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></div>
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="p-4 md:p-8 text-left bg-[#0B0E14] overflow-y-auto custom-scrollbar flex-1">
                {/* Top Welcome */}
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-white mb-1">Bem-vindo, Builder</h2>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-[10px] font-bold text-red-500/80 uppercase tracking-widest">ONLINE</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                  {/* Main Hero Card */}
                  <div className="lg:col-span-2 relative overflow-hidden bg-gradient-to-br from-[#120000] to-[#080808] rounded-2xl p-6 border border-red-500/10 flex flex-col justify-between min-h-[220px]">
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="bg-red-950/40 text-red-500 text-[8px] font-black px-2 py-0.5 rounded-full border border-red-500/20 uppercase tracking-tighter">NOVIDADE</span>
                        <span className="text-gray-500 text-[10px] font-medium">Workshop de Design UI/UX</span>
                      </div>
                      <h1 className="text-2xl md:text-3xl font-bold text-white mb-2 leading-tight">O que vamos <br /> criar hoje?</h1>
                      <p className="text-gray-400 text-[10px] max-w-[240px] mb-6">
                        Acesse as ferramentas e tutoriais exclusivos da nossa biblioteca e comece a escalar seus projetos de design com eficiência.
                      </p>
                      <button className="flex items-center gap-2 bg-red-vibrant px-4 py-2.5 rounded-xl font-bold text-white text-xs hover:scale-105 transition-transform group shadow-[0_0_15px_rgba(255,0,0,0.3)]">
                        <div className="bg-white/20 p-1 rounded-lg group-hover:rotate-12 transition-transform">
                          <Box className="w-3.5 h-3.5" />
                        </div>
                        Novo Aplicativo
                      </button>
                    </div>
                    {/* Rocket Art Placeholder */}
                    <div className="absolute right-[-20px] bottom-[-20px] opacity-15 transform rotate-[-15deg]">
                      <Rocket className="w-48 h-48 text-red-900" />
                    </div>
                  </div>

                  {/* Stats Card */}
                  <div className="bg-gradient-to-br from-[#0a0a0b] to-[#050505] rounded-2xl p-6 border border-white/5 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-1">
                        <p className="text-red-500 text-[8px] font-black tracking-widest uppercase">PROJETOS ATIVOS</p>
                        <div className="p-1.5 bg-red-500/5 rounded-lg border border-red-500/10">
                          <BarChart3 className="w-3 h-3 text-red-500" />
                        </div>
                      </div>
                      <h3 className="text-4xl font-black text-white">8</h3>
                    </div>

                    {/* Mini Bar Chart Mockup */}
                    <div className="flex items-end gap-1.5 h-16 mt-4">
                      {[40, 60, 30, 80, 50, 90, 70].map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 bg-red-900/30 rounded-t-sm border-t border-red-500/20"
                          style={{ height: `${h}%` }}
                        ></div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Grid */}
                <div className="mt-8">
                  <div className="flex justify-between items-center mb-4">
                    <p className="text-red-500 text-[8px] font-black tracking-widest uppercase">RECURSOS RÁPIDOS</p>
                    <button className="text-[8px] font-black text-gray-400 uppercase tracking-widest hover:text-red-500 transition-colors">VER TODOS</button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      { title: 'Materializar SaaS', desc: 'Transforme sua ideia com prompts IA.', icon: Monitor, footer: 'IA POWERED' },
                      { title: 'Meus Projetos', desc: 'Refine o design do seu SaaS.', icon: Layout, footer: 'PROJETOS SALVOS' },
                      { title: 'Prospector', desc: 'Encontre clientes potenciais.', icon: Binoculars, footer: '' },
                    ].map((item, i) => (
                      <div key={i} className="group bg-[#0a0a0b] border border-white/5 rounded-2xl p-5 hover:border-red-500/30 transition-all cursor-pointer">
                        <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center mb-4 group-hover:bg-red-500/10 transition-colors">
                          <item.icon className="w-5 h-5 text-gray-400 group-hover:text-red-500" />
                        </div>
                        <h4 className="text-base font-bold text-white mb-2">{item.title}</h4>
                        <p className="text-gray-500 text-[10px] leading-relaxed mb-4">{item.desc}</p>
                        <div className="flex justify-between items-center pt-4 border-t border-white/5">
                          <span className="text-red-500/60 text-[7px] font-black tracking-widest">{item.footer}</span>
                          <ChevronRight className="w-3 h-3 text-gray-600 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <HowItWorks />

      {/* Features Grid */}
      <section id="recursos" className="py-24 px-6 max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Por que escolher a <span className="text-red-vibrant">Boltify</span>?</h2>
          <p className="text-gray-400 text-lg">Tudo o que você precisa para criar SaaS profissionais e escaláveis, em um único lugar.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, i) => (
            <div key={i} className="glass-card glass-card-hover rounded-3xl overflow-hidden group">
              <div className="h-64 overflow-hidden bg-gray-900 relative">
                <img
                  src={feature.imageUrl}
                  alt={feature.title}
                  className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${feature.imageClass || ''}`}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement?.classList.add('flex', 'items-center', 'justify-center');
                    const msg = document.createElement('span');
                    msg.innerText = 'Imagem não encontrada';
                    msg.className = 'text-gray-500 text-sm';
                    e.currentTarget.parentElement?.appendChild(msg);
                  }}
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Results Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 md:px-20 py-24 overflow-hidden bg-transparent z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center w-full relative">
          <div className="w-full h-[350px] md:h-[600px] order-2 lg:order-1 flex items-center justify-center">
            <ParticleGlobe />
          </div>
          <div className="w-full flex flex-col gap-10 lg:gap-14 order-1 lg:order-2">
            <div className="space-y-4">
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.9] text-white">
                Nossos <br />
                <span className="text-[#FF0000] drop-shadow-[0_0_20px_rgba(255,0,0,0.4)]">Resultados</span>
              </h2>
              <p className="text-gray-500 text-xs md:text-sm font-bold uppercase tracking-[0.4em] ml-2">Fluxo de Vendas em Tempo Real</p>
            </div>

            <div className="flex flex-col gap-6 max-w-md">
              {/* Card 1 */}
              <div className="glass-card glass-card-hover p-6 md:p-10 rounded-[40px] flex items-center gap-8 transition-all duration-500 group">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-red-600/10 flex items-center justify-center shrink-0 border border-red-500/20 shadow-[0_0_20px_rgba(255,0,0,0.3)] group-hover:shadow-[0_0_40px_rgba(255,0,0,0.5)] transition-all duration-500 text-white">
                  <Box className="w-10 h-10 text-[#FF0505]" />
                </div>
                <div>
                  <div className="text-5xl md:text-6xl font-black text-white leading-none tracking-tight">
                    <CountUpAnimation target={2739} prefix="+" separator="." />
                  </div>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-[0.2em] mt-3">SAAS DESENVOLVIDOS</p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="glass-card glass-card-hover p-6 md:p-10 rounded-[40px] flex items-center gap-8 transition-all duration-500 group">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-red-600/10 flex items-center justify-center shrink-0 border border-red-500/20 shadow-[0_0_20px_rgba(255,0,0,0.3)] group-hover:shadow-[0_0_40px_rgba(255,0,0,0.5)] transition-all duration-500 text-white">
                  <TrendingUp className="w-10 h-10 text-[#FF0505]" />
                </div>
                <div>
                  <div className="text-5xl md:text-6xl font-black text-white leading-none tracking-tight">
                    <CountUpAnimation target={632} prefix="+" suffix="k" />
                  </div>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-[0.2em] mt-3">FATURAMENTO MENSAL</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="planos" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Escolha o plano ideal para você</h2>
            <p className="text-gray-400 text-lg">Planos flexíveis para todas as necessidades</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {pricingPlans.map((plan, i) => (
              <div
                key={i}
                className={`flex flex-col rounded-3xl p-8 glass-card glass-card-hover transition-all duration-500 relative ${plan.isPopular ? 'border-red-500/50 shadow-[0_0_50px_rgba(255,0,0,0.1)]' : 'border-white/5'}`}
              >
                {plan.isPopular && (
                  <span className="absolute -top-4 right-8 bg-red-vibrant/20 border border-red-500 text-red-500 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Recomendado
                  </span>
                )}

                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-gray-400 text-sm mb-6 h-10">{plan.description}</p>

                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">R$</span>
                    <span className="text-5xl font-black text-white tracking-tight">{plan.price}</span>
                  </div>
                  <span className="text-gray-500 text-sm font-medium">{plan.period}</span>
                </div>

                <div className="flex-1 space-y-4 mb-10">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className={`shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${plan.isPopular ? 'bg-red-500/20' : 'bg-white/10'}`}>
                        <Check className={`w-3 h-3 ${plan.isPopular ? 'text-red-500' : 'text-gray-400'}`} />
                      </div>
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto text-center">
                  <a
                    href={plan.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block w-full py-4 rounded-xl font-bold transition-all duration-300 ${plan.isPopular
                      ? 'bg-[#FF0000] text-white shadow-[0_0_20px_rgba(255,0,0,0.4)] hover:shadow-[0_0_40px_rgba(255,0,0,0.6)] hover:scale-105 hover:bg-red-600'
                      : 'bg-white/10 text-white border border-white/20 hover:bg-white hover:text-black hover:border-white hover:scale-105'}`}
                  >
                    {plan.cta}
                  </a>
                  {plan.paymentLabel && (
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-4">{plan.paymentLabel}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="py-24 px-6 relative z-10">
        <div className="max-w-6xl mx-auto rounded-[3rem] p-12 md:p-20 relative overflow-hidden glass-card">
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-purple-600/10 blur-[100px] rounded-full"></div>

          <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
                Surfe na nova <br />
                onda do <span className="text-red-vibrant">digital</span>
              </h2>
              <p className="text-gray-400 text-lg mb-10">Crie, lance e escale seu próprio SaaS com a Boltify IA.</p>
              <a href="#planos" className="inline-block px-10 py-5 bg-red-vibrant rounded-2xl text-white font-black text-xl hover:scale-105 transition-transform">
                Assinar Agora
              </a>
            </div>
            <div className="flex-1 flex justify-center">
              <div className="w-64 h-64 border-2 border-red-500/10 rounded-full flex items-center justify-center relative">
                <div className="absolute inset-0 border border-red-500/10 rounded-full animate-ping"></div>
                <div className="w-32 h-32 bg-red-500/5 rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 bg-red-vibrant rounded-full shadow-[0_0_15px_#ff0000]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 px-6 max-w-4xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">Perguntas <span className="text-red-vibrant">Frequentes</span></h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <FAQAccordion key={i} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10 mb-20">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 flex items-center justify-center border border-red-500/30 rounded-lg bg-gradient-to-br from-red-900/20 to-black">
                <span className="text-red-vibrant font-black text-2xl">B</span>
              </div>
              <span className="text-white font-bold text-2xl tracking-tighter">Boltify</span>
            </div>

            <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-400 font-medium">
              <a href="#" className="hover:text-red-vibrant transition-colors">Início</a>
              <a href="#recursos" className="hover:text-red-vibrant transition-colors">Recursos</a>
              <a href="#como-funciona" className="hover:text-red-vibrant transition-colors">Como Funciona</a>
              <a href="#planos" className="hover:text-red-vibrant transition-colors">Planos</a>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-10 border-t border-white/5 text-xs text-gray-500">
            <p>© 2025 Boltify IA — <span className="text-red-vibrant/60">Todos os direitos reservados.</span></p>
            <p className="font-medium text-gray-400 italic">Seu SaaS começa agora.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
