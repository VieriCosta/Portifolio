import React from 'react';
import { BriefcaseBusiness, GraduationCap, LineChart, Radio, Sparkles } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const ProfessionalTimeline = () => {
  const { language } = useLanguage();

  const content = {
    pt: {
      badge: 'Trajetoria profissional',
      title: 'Linha do Tempo',
      subtitle: 'Uma visao rapida da minha evolucao entre formacao, dados, desenvolvimento e sistemas corporativos.',
      items: [
        {
          period: 'Formacao',
          title: 'Sistemas de Informacao - Unifacisa',
          description: 'Base academica em desenvolvimento de software, banco de dados, engenharia de sistemas e resolucao de problemas.',
          icon: GraduationCap,
        },
        {
          period: 'Inicio profissional',
          title: 'Analise de Dados - Cartorio do Unico Oficio de Pocinhos',
          description: 'Organizacao de informacoes, melhoria de processos e contato direto com rotinas orientadas por dados.',
          icon: LineChart,
        },
        {
          period: 'Projetos independentes',
          title: 'Desenvolvedor Freelancer',
          description: 'Criacao de aplicacoes web, APIs, dashboards e solucoes sob medida para necessidades reais de clientes.',
          icon: Sparkles,
        },
        {
          period: 'Atual',
          title: 'Desenvolvedor de Sistemas - Bit Solucoes + SEBRAE/PB',
          description: 'Desenvolvimento e sustentacao de workflows, formularios, automacoes e integracoes com TOTVS Fluig, TOTVS RM, Clicksign e APIs REST/SOAP.',
          icon: BriefcaseBusiness,
        },
      ],
    },
    en: {
      badge: 'Professional path',
      title: 'Timeline',
      subtitle: 'A quick view of my evolution across education, data, development and corporate systems.',
      items: [
        {
          period: 'Education',
          title: 'Information Systems - Unifacisa',
          description: 'Academic foundation in software development, databases, systems engineering and problem solving.',
          icon: GraduationCap,
        },
        {
          period: 'Professional start',
          title: 'Data Analysis - Cartorio do Unico Oficio de Pocinhos',
          description: 'Information organization, process improvement and direct contact with data-driven routines.',
          icon: LineChart,
        },
        {
          period: 'Independent projects',
          title: 'Freelance Developer',
          description: 'Creation of web applications, APIs, dashboards and custom solutions for real client needs.',
          icon: Sparkles,
        },
        {
          period: 'Current',
          title: 'Systems Developer - Bit Solucoes + SEBRAE/PB',
          description: 'Development and maintenance of workflows, forms, automations and integrations with TOTVS Fluig, TOTVS RM, Clicksign and REST/SOAP APIs.',
          icon: BriefcaseBusiness,
        },
      ],
    },
  };

  const timeline = content[language];

  return (
    <div className="container relative z-10 mx-auto px-6 py-24 pb-32 md:pb-24">
      <div data-reveal className="mb-16 text-center">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-200/25 bg-amber-200/10 px-4 py-2 text-sm font-medium text-amber-100 backdrop-blur-xl">
          <Radio size={16} className="text-cyan-200" />
          {timeline.badge}
        </div>
        <h1 className="holo-text mb-6 text-4xl font-black md:text-6xl">
          {timeline.title}
        </h1>
        <p className="mx-auto max-w-3xl text-xl leading-relaxed text-cyan-50/70">
          {timeline.subtitle}
        </p>
      </div>

      <div className="mx-auto max-w-5xl">
        <div className="relative">
          <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-cyan-300 via-fuchsia-300 to-amber-200 md:block" />
          <div className="grid gap-6">
            {timeline.items.map((item, index) => (
              <article
                key={index}
                data-reveal
                className="cyber-card group grid gap-5 rounded-3xl p-6 md:grid-cols-[4rem_1fr] md:p-7"
              >
                <div className="relative flex md:justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-cyan-100/35 bg-cyan-200/15 text-cyan-100 shadow-[0_0_28px_rgba(103,232,249,0.25)] transition-all duration-300 group-hover:border-fuchsia-100/50 group-hover:text-fuchsia-100">
                    <item.icon size={24} />
                  </div>
                </div>
                <div>
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <span className="rounded-full border border-fuchsia-100/25 bg-fuchsia-300/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-fuchsia-100/80">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-semibold text-amber-100/80">{item.period}</span>
                  </div>
                  <h2 className="mb-3 text-2xl font-bold text-white group-hover:text-cyan-100">
                    {item.title}
                  </h2>
                  <p className="leading-relaxed text-cyan-50/70">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalTimeline;
