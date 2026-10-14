import React from 'react';
import { BriefcaseBusiness, GraduationCap, LineChart, Radio, Sparkles } from 'lucide-react';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogClose } from './ui/dialog';
import { useLanguage } from '../contexts/LanguageContext';

const ProfessionalTimeline = () => {
  const { language } = useLanguage();

  const content = {
    pt: {
      badge: 'Trajetória profissional',
      title: 'Linha do Tempo',
      subtitle: 'Minha trajetória entre formação, dados e desenvolvimento. Clique em uma etapa para conhecer os detalhes.',
      items: [
        {
          period: 'Formação',
          title: 'Sistemas de Informação - Unifacisa',
          description: 'Base acadêmica em desenvolvimento de software, banco de dados, engenharia de sistemas e resolução de problemas.',
          icon: GraduationCap,
        },
        {
          period: 'Início profissional',
          title: 'Análise de Dados - Cartório do Único Ofício de Pocinhos',
          description: 'Organização de informações, melhoria de processos e contato direto com rotinas orientadas por dados.',
          icon: LineChart,
        },
        {
          period: 'Projetos independentes',
          title: 'Desenvolvedor Freelancer',
          description: 'Criação de aplicações web, APIs, dashboards e soluções sob medida para necessidades reais de clientes.',
          icon: Sparkles,
        },
        {
          period: 'Atual',
          title: 'Desenvolvedor de Sistemas - Bit Soluções + SEBRAE/PB',
          description: 'Desenvolvimento e sustentação de workflows, formulários, automações e integrações com TOTVS Fluig, TOTVS RM, Clicksign e APIs REST/SOAP.',
          icon: BriefcaseBusiness,
        },
      ],
    },
    en: {
      badge: 'Professional path',
      title: 'Timeline',
      subtitle: 'My journey across education, data and development. Select a stage to explore the details.',
      items: [
        {
          period: 'Education',
          title: 'Information Systems - Unifacisa',
          description: 'Academic foundation in software development, databases, systems engineering and problem solving.',
          icon: GraduationCap,
        },
        {
          period: 'Professional start',
          title: 'Data Analysis - Cartório do Único Ofício de Pocinhos',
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
          title: 'Systems Developer - Bit Soluções + SEBRAE/PB',
          description: 'Development and maintenance of workflows, forms, automations and integrations with TOTVS Fluig, TOTVS RM, Clicksign and REST/SOAP APIs.',
          icon: BriefcaseBusiness,
        },
      ],
    },
  };

  const timeline = content[language];
  const details = {
    pt: [
      [
        ['Formação acadêmica', 'Sou formado em Sistemas de Informação pela Unifacisa. Essa etapa fundamentou minha trajetória em desenvolvimento de software e resolução de problemas.'],
        ['Base técnica', 'Minha formação reúne desenvolvimento de sistemas, bancos de dados e engenharia de software, conhecimentos que aplico na construção de aplicações web e APIs.'],
        ['Conexão com a prática', 'Essa base acompanha minha atuação em projetos independentes e sistemas corporativos, ajudando a compreender demandas e estruturar soluções.'],
      ],
      [
        ['Contexto', 'Iniciei minha experiência profissional com análise de dados no Cartório do Único Ofício de Pocinhos, em contato direto com rotinas de organização de informações.'],
        ['Minha atuação', 'Trabalhei com organização de dados, bancos de dados e melhoria de processos, aproximando informações das necessidades das rotinas do cartório.'],
        ['Aprendizado', 'O contato com essas rotinas ajudou a construir minha visão de tecnologia como ferramenta para compreender processos e resolver problemas reais.'],
      ],
      [
        ['Projetos sob medida', 'Em paralelo à minha trajetória profissional, passei a atuar como desenvolvedor freelancer, criando soluções para diferentes necessidades.'],
        ['Minha atuação', 'Desenvolvimento de aplicações web, APIs, interfaces responsivas e dashboards, conectando a interface às regras de negócio e à persistência de dados.'],
        ['Tecnologias da trajetória', 'Minha experiência inclui React, JavaScript, TypeScript, Java, Spring Boot, Node.js, SQL, NoSQL, Docker e Git. A escolha depende das necessidades de cada projeto.'],
      ],
      [
        ['Atuação atual', 'Atuo como Desenvolvedor de Sistemas na Bit Soluções, em parceria com o SEBRAE/PB, em sistemas corporativos utilizados na operação diária da instituição.'],
        ['Minha rotina', 'Desenvolvimento e manutenção de workflows, formulários e automações, além de integrações entre plataformas e investigação de problemas em produção.'],
        ['Integrações e ferramentas', 'Trabalho com TOTVS Fluig, TOTVS RM, Clicksign, bancos de dados e APIs REST/SOAP, compreendendo regras de negócio e mantendo a evolução dos sistemas existentes.'],
      ],
    ],
    en: [
      [
        ['Academic background', 'I hold an Information Systems degree from Unifacisa. This stage established the foundation of my work in software development and problem solving.'],
        ['Technical foundation', 'My education covers systems development, databases and software engineering, which I apply when building web applications and APIs.'],
        ['Putting it into practice', 'This foundation supports my work on independent projects and corporate systems, helping me understand requirements and structure solutions.'],
      ],
      [
        ['Context', 'I started my professional experience in data analysis at the Cartório do Único Ofício de Pocinhos, working directly with information organization routines.'],
        ['My contribution', 'I worked with data organization, databases and process improvement, connecting information to the needs of the office’s daily routines.'],
        ['Learning', 'Working with these routines helped shape my view of technology as a way to understand processes and solve real problems.'],
      ],
      [
        ['Custom projects', 'Alongside my professional career, I began working as a freelance developer, creating solutions for different needs.'],
        ['My contribution', 'Building web applications, APIs, responsive interfaces and dashboards, connecting the interface to business rules and data persistence.'],
        ['Technologies used throughout my career', 'My experience includes React, JavaScript, TypeScript, Java, Spring Boot, Node.js, SQL, NoSQL, Docker and Git. Technology choices depend on each project’s requirements.'],
      ],
      [
        ['Current role', 'I work as a Systems Developer at Bit Soluções, in partnership with SEBRAE/PB, on corporate systems used in the institution’s daily operations.'],
        ['My day-to-day work', 'Developing and maintaining workflows, forms and automations, integrating platforms and investigating production issues.'],
        ['Integrations and tools', 'I work with TOTVS Fluig, TOTVS RM, Clicksign, databases and REST/SOAP APIs, understanding business rules and evolving existing systems.'],
      ],
    ],
  };
  const moreLabel = language === 'pt' ? 'Conhecer esta etapa' : 'Explore this stage';

  return (
    <div className="container relative z-10 mx-auto px-6 py-24 pb-32 md:pb-24">
      <div data-reveal className="mb-16 text-center">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-200/25 bg-amber-200/10 px-4 py-2 text-sm font-medium text-amber-100 backdrop-blur-xl">
          <Radio size={16} className="text-cyan-200" />
          {timeline.badge}
        </div>
        <h2 className="holo-text mb-6 text-4xl font-black md:text-6xl">
          {timeline.title}
        </h2>
        <p className="mx-auto max-w-3xl text-xl leading-relaxed text-cyan-50/70">
          {timeline.subtitle}
        </p>
      </div>

      <div className="mx-auto max-w-5xl">
        <div className="relative">
          <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-cyan-300 via-fuchsia-300 to-amber-200 md:block" />
          <div className="grid gap-6">
            {timeline.items.map((item, index) => (
              <Dialog key={item.title}>
              <article
                data-reveal
                className="cyber-card group relative grid gap-5 rounded-3xl p-6 md:grid-cols-[4rem_1fr] md:p-7"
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
                  <h3 className="mb-3 text-2xl font-bold text-white group-hover:text-cyan-100">
                    {item.title}
                  </h3>
                  <p className="leading-relaxed text-cyan-50/70">{item.description}</p>
                  <span className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-cyan-100">{moreLabel} <span className="ml-2" aria-hidden="true">↗</span></span>
                  <DialogTrigger asChild>
                    <button type="button" className="absolute inset-0 cursor-pointer rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200" aria-label={`${moreLabel}: ${item.title}`} />
                  </DialogTrigger>
                </div>
              </article>
              <DialogContent className="max-h-[85dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-3xl border-cyan-200/30 bg-[#090d1c] p-6 text-white shadow-[0_0_60px_rgba(34,211,238,0.15)] sm:p-8" closeLabel={language === 'pt' ? 'Fechar detalhes' : 'Close details'}>
                <DialogHeader className="pr-8 text-left">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-amber-100">{item.period}</p>
                  <DialogTitle className="text-2xl leading-snug text-cyan-100">{item.title}</DialogTitle>
                  <DialogDescription className="pt-2 leading-relaxed text-cyan-50/70">{item.description}</DialogDescription>
                </DialogHeader>
                <dl className="space-y-6 py-3">
                  {details[language][index].map(([title, description]) => (
                    <div key={title}>
                      <dt className="mb-2 font-semibold text-fuchsia-100">{title}</dt>
                      <dd className="text-sm leading-relaxed text-cyan-50/80">{description}</dd>
                    </div>
                  ))}
                </dl>
                <DialogClose className="min-h-11 rounded-full border border-cyan-200/30 px-5 py-2 text-sm font-semibold text-cyan-100 transition-colors hover:bg-cyan-200/10">{language === 'pt' ? 'Voltar à linha do tempo' : 'Back to timeline'}</DialogClose>
              </DialogContent>
              </Dialog>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalTimeline;
