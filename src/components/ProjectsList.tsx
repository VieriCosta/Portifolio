import React from 'react';
import CorporateExperience from './CorporateExperience';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { ExternalLink, Github, Layers3 } from 'lucide-react';

type Project = {
  title: string;
  titlePt: string;
  description: string;
  descriptionPt: string;
  tech: string[];
  github: string;
  demo?: string;
};

const ProjectsList = () => {
  const { t, language } = useLanguage();

  const projects: Project[] = [
    {
      title: 'Finance Management',
      titlePt: 'Sistema de Finanças',
      description: 'Application focused on organizing expenses, income and financial routines.',
      descriptionPt: 'Aplicação focada em organizar despesas, receitas e rotinas financeiras.',
      tech: ['React', 'Node.js', 'Express', 'Prisma', 'PostgreSQL'],
      github: 'https://github.com/VieriCosta/Financas.git',
      demo: 'https://financas-frontend-zeta.vercel.app',
    },
    {
      title: 'Enrollment Backend',
      titlePt: 'Backend de Matrícula',
      description: 'Backend project for enrollment flows, APIs and academic records.',
      descriptionPt: 'Projeto backend para fluxos de matrícula, APIs e registros acadêmicos.',
      tech: ['Backend', 'API REST', 'Banco de Dados', 'Autenticação'],
      github: 'https://github.com/VieriCosta/Matricula-Backend.git',
    },
    {
      title: 'Payment Approval System',
      titlePt: 'Sistema de Aprovação de Pagamentos',
      description: 'Payment approval workflow with process tracking and validation rules.',
      descriptionPt: 'Fluxo de aprovação de pagamentos com acompanhamento e regras de validação.',
      tech: ['React', 'Node.js', 'Express', 'Prisma', 'MySQL', 'JWT'],
      github: 'https://github.com/VieriCosta/payment-approval-system.git',
    },
    {
      title: 'Stock Control API',
      titlePt: 'API de Controle de Estoque',
      description: 'API for product, inventory and stock movement management.',
      descriptionPt: 'API para gerenciamento de produtos, inventário e movimentações de estoque.',
      tech: ['Java 17', 'Spring Boot', 'JPA', 'PostgreSQL', 'JUnit'],
      github: 'https://github.com/VieriCosta/stock-control-api.git',
    },
    {
      title: 'Digital Coffee Backend',
      titlePt: 'Backend Digital Coffee',
      description: 'Backend service for a digital coffee ordering and management experience.',
      descriptionPt: 'Serviço backend para pedidos e gerenciamento de uma cafeteria digital.',
      tech: ['Backend', 'Pedidos', 'API', 'Cafeteria'],
      github: 'https://github.com/VieriCosta/digitalcoffee-backend.git',
    },
    {
      title: 'Lesson Plan Generator',
      titlePt: 'Gerador de Planos de Aula',
      description: 'Tool for generating lesson plans and supporting educational planning.',
      descriptionPt: 'Ferramenta para gerar planos de aula e apoiar o planejamento educacional.',
      tech: ['Educação', 'Produtividade', 'Web App', 'Automação'],
      github: 'https://github.com/VieriCosta/gerador-de-planos-de-aula.git',
    },
    {
      title: 'Stock Control Web',
      titlePt: 'Controle de Estoque Web',
      description: 'Web interface for controlling inventory, products and operational routines.',
      descriptionPt: 'Interface web para controlar estoque, produtos e rotinas operacionais.',
      tech: ['Frontend', 'Dashboard', 'Estoque', 'Web'],
      github: 'https://github.com/VieriCosta/stock-control-web.git',
    },
    {
      title: 'AbraceRN Backend',
      titlePt: 'AbraceRN Backend',
      description: 'Backend for the AbraceRN platform, focused on APIs and data management.',
      descriptionPt: 'Backend da plataforma AbraceRN, focado em APIs e gerenciamento de dados.',
      tech: ['Backend', 'API REST', 'AbraceRN', 'Banco de Dados'],
      github: 'https://github.com/VieriCosta/AbraceRn-BackEnd.git',
    },
    {
      title: 'AbraceRN Frontend',
      titlePt: 'AbraceRN Frontend',
      description: 'Frontend interface for the AbraceRN platform with user-facing flows.',
      descriptionPt: 'Interface frontend da plataforma AbraceRN com fluxos voltados ao usuário.',
      tech: ['Frontend', 'Web', 'UI', 'AbraceRN'],
      github: 'https://github.com/VieriCosta/AbraceRn-FrontEnd.git',
    },
  ];

  const cases: Record<string, { pt: string[]; en: string[] }> = {
    'Finance Management': {
      pt: ['Organizar finanças pessoais em uma aplicação completa.', 'Frontend React e API Express com persistência Prisma/PostgreSQL.', 'Recorrências, projeção de saldo e comandos de IA sujeitos à confirmação.'],
      en: ['Organize personal finances in a complete application.', 'React frontend and Express API with Prisma/PostgreSQL persistence.', 'Recurring entries, balance projections and AI commands requiring confirmation.'],
    },
    'Payment Approval System': {
      pt: ['Controlar pagamentos a fornecedores.', 'React e API Node.js com Prisma/MySQL, como desafio técnico.', 'JWT e três perfis separam registro, autorização e administração. Rejeições exigem motivo.'],
      en: ['Manage supplier payments.', 'React and Node.js API with Prisma/MySQL, as a technical challenge.', 'JWT and three roles separate registration, authorization and administration. Rejection requires a reason.'],
    },
    'Stock Control API': {
      pt: ['Planejar produção conforme as matérias-primas disponíveis.', 'API Java/Spring Boot em camadas, como desafio técnico.', 'Estratégia gulosa prioriza produtos de maior valor e simula consumo de estoque. Testes JUnit e cobertura JaCoCo.'],
      en: ['Plan production from available raw materials.', 'Layered Java/Spring Boot API, as a technical challenge.', 'A greedy strategy prioritizes higher-value products and simulates inventory consumption. JUnit tests and JaCoCo coverage.'],
    },
  };
  const orderedProjects = [...projects].sort((a, b) => Number(Boolean(cases[b.title])) - Number(Boolean(cases[a.title])));
  return (
    <div className="container relative z-10 mx-auto px-6 py-24 pb-32 md:pb-24">
      <div data-reveal className="text-center mb-16">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-200/25 bg-cyan-200/10 px-4 py-2 text-sm font-medium text-cyan-100 backdrop-blur-xl">
          <Layers3 size={16} className="text-fuchsia-200" />
          {language === 'pt' ? 'Projetos selecionados' : 'Selected projects'}
        </div>
        <h2 className="holo-text text-4xl md:text-6xl font-black mb-6 animate-fade-in">
          {t('projectsTitle')}
        </h2>
        <p className="text-xl text-cyan-50/70 max-w-2xl mx-auto animate-fade-in">
          {t('projectsSubtitle')}
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {orderedProjects.map((project, index) => (
          <Card
            key={project.github}
            data-reveal
            className="cyber-card group flex min-w-0 flex-col rounded-3xl"
            style={{ '--reveal-delay': `${(index % 3) * 85}ms` } as React.CSSProperties}
          >
            <div className="border-b border-cyan-100/15 bg-gradient-to-br from-cyan-300/10 to-fuchsia-300/10 p-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-cyan-100">
                {cases[project.title] ? (language === 'pt' ? 'Em destaque' : 'Featured') : (language === 'pt' ? 'Mais projetos' : 'More projects')}
              </p>
              <Layers3 size={32} className="text-cyan-200" aria-hidden="true" />
            </div>
            <CardHeader>
              <CardTitle className="text-white group-hover:text-cyan-100 transition-colors">
                {language === 'pt' ? project.titlePt : project.title}
              </CardTitle>
              <CardDescription className="text-cyan-50/60">
                {language === 'pt' ? project.descriptionPt : project.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col">
              {cases[project.title] && (
                <dl className="mb-6 space-y-4 text-sm leading-relaxed text-cyan-50/80">
                  {cases[project.title][language].map((detail, i) => (
                    <div key={detail}>
                      <dt className="mb-1 font-semibold text-white">{(language === 'pt' ? ['Problema', 'Implementação', 'Decisão técnica'] : ['Problem', 'Implementation', 'Technical decision'])[i]}</dt>
                      <dd>{detail}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-cyan-200/10 border border-cyan-100/20 rounded-full text-sm text-cyan-50/80 hover:bg-fuchsia-300/15 hover:border-fuchsia-100/40 hover:text-white transition-colors duration-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex flex-wrap gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-cyan-100/30 bg-white/[0.04] text-white hover:bg-cyan-200/15 hover:border-cyan-100/60 hover:text-white"
                  asChild
                >
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Github size={16} />
                    {t('viewCode')}
                  </a>
                </Button>
                {cases[project.title] && <a className="inline-flex items-center gap-2 text-sm text-cyan-100 underline underline-offset-4" href={project.github.replace(/\.git$/, '') + '#readme'} target="_blank" rel="noopener noreferrer">{language === 'pt' ? 'Documentação técnica' : 'Technical documentation'}<ExternalLink size={14} aria-hidden="true" /></a>}
                {cases[project.title] && (
                  <a className="inline-flex min-h-11 items-center gap-2 text-sm text-cyan-100 underline underline-offset-4" href={project.github.replace(/\.git$/, '') + '#readme'} target="_blank" rel="noopener noreferrer">
                    {language === 'pt' ? 'Documentação técnica' : 'Technical documentation'}
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                )}
                {project.demo && (
                  <Button
                    size="sm"
                    className="bg-fuchsia-300/20 text-white hover:bg-fuchsia-300/30"
                    asChild
                  >
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={16} />
                      {t('viewDemo')}
                    </a>
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <CorporateExperience />
    </div>
  );
};

export default ProjectsList;
