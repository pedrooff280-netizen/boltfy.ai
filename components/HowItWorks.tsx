import React, { useState, useEffect, useRef } from 'react';

const HowItWorks: React.FC = () => {
    const [scrollProgress, setScrollProgress] = useState(0);
    const timelineRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            if (!timelineRef.current) return;
            const rect = timelineRef.current.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            // Calculate progress based on when the container passes through the viewport center
            const start = rect.top - windowHeight * 0.8; // Start filling earlier
            const total = rect.height;

            let progress = -start / (total * 0.7); // Adjust divisor to control fill speed
            progress = Math.max(0, Math.min(1, progress));
            setScrollProgress(progress);
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Initial check
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section id="como-funciona" className="py-24 px-6 max-w-4xl mx-auto relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-20 leading-tight">
                Com a <span className="text-red-vibrant">Boltify</span>, criar um SaaS é simples,<br />rápido e eficiente:
            </h2>

            <div className="relative max-w-5xl mx-auto" ref={timelineRef}>
                {/* Central Line Background */}
                <div className="absolute left-[23px] md:left-1/2 top-4 bottom-4 w-1 bg-white/5 -translate-x-1/2 rounded-full overflow-hidden">
                    {/* Glowing Liquid Line */}
                    <div
                        className="absolute top-0 left-0 w-full bg-gradient-to-b from-red-600 to-[#FF0000] shadow-[0_0_15px_rgba(255,0,0,0.8)] transition-all duration-300 ease-out"
                        style={{ height: `${scrollProgress * 100}%` }}
                    ></div>
                </div>

                <div className="space-y-32 relative">
                    {[
                        { id: 1, title: 'Responda às Perguntas', desc: 'Descreva sua ideia, público e objetivo. Nossa IA vai entender o que você quer construir.', align: 'left' },
                        { id: 2, title: 'Visualize e Personalize', desc: 'Ajuste cores, tipografia e layout de forma intuitiva para alinhar com sua marca.', align: 'right' },
                        { id: 3, title: 'Gere com 1 Clique', desc: 'Em poucos minutos, seu SaaS completo estará pronto — frontend, backend e painel administrativo.', align: 'left' },
                        { id: 4, title: 'Publique e Lucre', desc: 'Hospede, conecte seu domínio e comece a faturar com seu novo negócio digital.', align: 'right' },
                    ].map((step, idx) => {
                        const isActive = scrollProgress > (idx / 3.5); // Heuristic for active steps

                        return (
                            <div key={step.id} className={`flex items-center ${step.align === 'right' ? 'md:flex-row-reverse' : 'md:flex-row'} relative`}>
                                {/* Empty space for alternating cards */}
                                <div className="hidden md:block w-1/2"></div>

                                {/* Number Node with Glow */}
                                <div className={`z-20 w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl transition-all duration-500 shrink-0 md:mx-4 
                  ${isActive
                                        ? 'bg-red-vibrant text-white scale-110 shadow-[0_0_25px_rgba(255,0,0,0.8)] border-red-400'
                                        : 'bg-[#1a0000] text-gray-600 border-white/10'
                                    } border-4`}>
                                    {step.id}
                                </div>

                                {/* Text card with slide/fade animation */}
                                <div className={`w-full md:w-1/2 ml-6 md:ml-0 transition-all duration-1000 transform 
                  ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 ' + (step.align === 'left' ? 'md:-translate-x-10 translate-x-10' : 'translate-x-10')}`}>
                                    <div className={`glass-card p-10 rounded-3xl hover:border-red-500/40 transition-colors ${step.align === 'left' ? 'md:text-right' : 'md:text-left'}`}>
                                        <h3 className={`text-2xl font-bold mb-4 transition-colors duration-500 ${isActive ? 'text-red-vibrant' : 'text-gray-500'}`}>{step.title}</h3>
                                        <p className="text-gray-400 leading-relaxed text-lg">{step.desc}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default React.memo(HowItWorks);
