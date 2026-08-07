import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { ExternalLink, Github } from 'lucide-react';

type Project = {
  title: string;
  titlePt: string;
  description: string;
  descriptionPt: string;
  tech: string[];
  image: string;
  github: string;
  demo?: string;
};

const ProjectsList = () => {
  const { t } = useLanguage();

  const projects: Project[] = [
    {
      title: 'Finance Management',
      titlePt: 'Sistema de Financas',
      description: 'Application focused on organizing expenses, income and financial routines.',
      descriptionPt: 'Aplicacao focada em organizar despesas, receitas e rotinas financeiras.',
      tech: ['Financas', 'Dashboard', 'Gestao', 'Full Stack'],
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop',
      github: 'https://github.com/VieriCosta/Financas.git',
    },
    {
      title: 'Enrollment Backend',
      titlePt: 'Backend de Matricula',
      description: 'Backend project for enrollment flows, APIs and academic records.',
      descriptionPt: 'Projeto backend para fluxos de matricula, APIs e registros academicos.',
      tech: ['Backend', 'API REST', 'Banco de Dados', 'Autenticacao'],
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop',
      github: 'https://github.com/VieriCosta/Matricula-Backend.git',
    },
    {
      title: 'Payment Approval System',
      titlePt: 'Sistema de Aprovacao de Pagamentos',
      description: 'Payment approval workflow with process tracking and validation rules.',
      descriptionPt: 'Fluxo de aprovacao de pagamentos com acompanhamento e regras de validacao.',
      tech: ['Pagamentos', 'Workflow', 'API', 'Regras de Negocio'],
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop',
      github: 'https://github.com/VieriCosta/payment-approval-system.git',
    },
    {
      title: 'Stock Control API',
      titlePt: 'API de Controle de Estoque',
      description: 'API for product, inventory and stock movement management.',
      descriptionPt: 'API para gerenciamento de produtos, inventario e movimentacoes de estoque.',
      tech: ['Backend', 'API REST', 'Estoque', 'Banco de Dados'],
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop',
      github: 'https://github.com/VieriCosta/stock-control-api.git',
    },
    {
      title: 'Digital Coffee Backend',
      titlePt: 'Backend Digital Coffee',
      description: 'Backend service for a digital coffee ordering and management experience.',
      descriptionPt: 'Servico backend para pedidos e gerenciamento de uma cafeteria digital.',
      tech: ['Backend', 'Pedidos', 'API', 'Cafeteria'],
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=400&fit=crop',
      github: 'https://github.com/VieriCosta/digitalcoffee-backend.git',
    },
    {
      title: 'Lesson Plan Generator',
      titlePt: 'Gerador de Planos de Aula',
      description: 'Tool for generating lesson plans and supporting educational planning.',
      descriptionPt: 'Ferramenta para gerar planos de aula e apoiar o planejamento educacional.',
      tech: ['Educacao', 'Produtividade', 'Web App', 'Automacao'],
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600&h=400&fit=crop',
      github: 'https://github.com/VieriCosta/gerador-de-planos-de-aula.git',
    },
    {
      title: 'Stock Control Web',
      titlePt: 'Controle de Estoque Web',
      description: 'Web interface for controlling inventory, products and operational routines.',
      descriptionPt: 'Interface web para controlar estoque, produtos e rotinas operacionais.',
      tech: ['Frontend', 'Dashboard', 'Estoque', 'Web'],
      image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=600&h=400&fit=crop',
      github: 'https://github.com/VieriCosta/stock-control-web.git',
    },
    {
      title: 'AbraceRN Backend',
      titlePt: 'AbraceRN Backend',
      description: 'Backend for the AbraceRN platform, focused on APIs and data management.',
      descriptionPt: 'Backend da plataforma AbraceRN, focado em APIs e gerenciamento de dados.',
      tech: ['Backend', 'API REST', 'AbraceRN', 'Banco de Dados'],
      image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=600&h=400&fit=crop',
      github: 'https://github.com/VieriCosta/AbraceRn-BackEnd.git',
    },
    {
      title: 'AbraceRN Frontend',
      titlePt: 'AbraceRN Frontend',
      description: 'Frontend interface for the AbraceRN platform with user-facing flows.',
      descriptionPt: 'Interface frontend da plataforma AbraceRN com fluxos voltados ao usuario.',
      tech: ['Frontend', 'Web', 'UI', 'AbraceRN'],
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop',
      github: 'https://github.com/VieriCosta/AbraceRn-FrontEnd.git',
    },
  ];

  return (
    <div className="container mx-auto px-6 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 animate-fade-in">
          {t('projectsTitle')}
        </h1>
        <p className="text-xl text-white/70 max-w-2xl mx-auto animate-fade-in">
          {t('projectsSubtitle')}
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {projects.map((project) => (
          <Card
            key={project.github}
            className="bg-white/[0.06] backdrop-blur-md border-white/15 text-white hover:bg-white/10 hover:border-white/35 transition-all duration-300 hover:scale-[1.02] overflow-hidden"
          >
            <div className="aspect-video overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
              />
            </div>
            <CardHeader>
              <CardTitle className="text-white">
                {t('language') === 'pt' ? project.titlePt : project.title}
              </CardTitle>
              <CardDescription className="text-white/60">
                {t('language') === 'pt' ? project.descriptionPt : project.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-white/[0.06] border border-white/15 rounded-full text-sm text-white/80 hover:bg-white/15 hover:text-white transition-colors duration-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-white/25 text-white hover:bg-white/10 hover:border-white/50 hover:text-white"
                  asChild
                >
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Github size={16} />
                    {t('viewCode')}
                  </a>
                </Button>
                {project.demo && (
                  <Button
                    size="sm"
                    className="bg-white/15 text-white hover:bg-white/25"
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
    </div>
  );
};

export default ProjectsList;
