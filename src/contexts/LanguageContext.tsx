import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type Language = 'pt' | 'en';

interface Translations {
  [key: string]: {
    pt: string;
    en: string;
  };
}

const translations: Translations = {
  language: {
    pt: 'pt',
    en: 'en',
  },
  greeting: {
    pt: 'Ola, eu sou',
    en: "Hello, I'm",
  },
  role: {
    pt: 'Desenvolvedor Full Stack',
    en: 'Full Stack Developer',
  },
  description: {
    pt: 'Desenvolvo sistemas web, APIs e automações com React, Java/Spring Boot e integrações TOTVS. Atuo na Bit Soluções em parceria com o SEBRAE/PB.',
    en: 'I build web systems, APIs and automations with React, Java/Spring Boot and TOTVS integrations. I work at Bit Soluções in partnership with SEBRAE/PB.',
  },
  contact: {
    pt: 'Entrar em Contato',
    en: 'Get in Touch',
  },
  projects: {
    pt: 'Ver Projetos',
    en: 'View Projects',
  },
  home: {
    pt: 'Inicio',
    en: 'Home',
  },
  about: {
    pt: 'Sobre mim',
    en: 'About me',
  },
  timeline: {
    pt: 'Linha do tempo',
    en: 'Timeline',
  },
  projectsTitle: {
    pt: 'Meus Projetos',
    en: 'My Projects',
  },
  projectsSubtitle: {
    pt: 'Aqui estao alguns dos projetos que desenvolvi, mostrando minhas habilidades em diferentes tecnologias.',
    en: "Here are some of the projects I've developed, showcasing my skills in different technologies.",
  },
  viewCode: {
    pt: 'Ver Codigo',
    en: 'View Code',
  },
  viewDemo: {
    pt: 'Ver Demo',
    en: 'View Demo',
  },
  contactTitle: {
    pt: 'Entre em Contato',
    en: 'Get in Touch',
  },
  contactSubtitle: {
    pt: 'Vamos conversar sobre seu proximo projeto! Estou sempre aberto a novas oportunidades e colaboracoes.',
    en: "Let's talk about your next project! I'm always open to new opportunities and collaborations.",
  },
  contactInfo: {
    pt: 'Informacoes de Contato',
    en: 'Contact Information',
  },
  availability: {
    pt: 'Disponibilidade',
    en: 'Availability',
  },
  availabilityText: {
    pt: 'Disponivel para novos projetos freelance e oportunidades de trabalho remoto.',
    en: 'Available for new freelance projects and remote work opportunities.',
  },
  responseTime: {
    pt: 'Tempo de resposta: 24-48 horas',
    en: 'Response time: 24-48 hours',
  },
  sendMessage: {
    pt: 'Enviar Mensagem',
    en: 'Send Message',
  },
  name: {
    pt: 'Nome',
    en: 'Name',
  },
  namePlaceholder: {
    pt: 'Seu nome completo',
    en: 'Your full name',
  },
  email: {
    pt: 'E-mail',
    en: 'Email',
  },
  emailPlaceholder: {
    pt: 'seu.email@exemplo.com',
    en: 'your.email@example.com',
  },
  subject: {
    pt: 'Assunto',
    en: 'Subject',
  },
  subjectPlaceholder: {
    pt: 'Assunto da mensagem',
    en: 'Message subject',
  },
  message: {
    pt: 'Mensagem',
    en: 'Message',
  },
  messagePlaceholder: {
    pt: 'Descreva seu projeto ou duvida...',
    en: 'Describe your project or question...',
  },
  sendButton: {
    pt: 'Enviar Mensagem',
    en: 'Send Message',
  },
  aboutTitle: {
    pt: 'Sobre Mim',
    en: 'About Me',
  },
  aboutDescription: {
    pt: 'Sou formado em Sistemas de Informacao e atuo como desenvolvedor full stack, criando solucoes digitais para clientes, empresas e projetos em parceria.',
    en: 'I have a degree in Information Systems and work as a full stack developer, creating digital solutions for clients, companies and partnership projects.',
  },
  projectsCompleted: {
    pt: 'Projetos Concluidos',
    en: 'Projects Completed',
  },
  happyClients: {
    pt: 'Clientes Satisfeitos',
    en: 'Happy Clients',
  },
  yearsExperience: {
    pt: 'Anos de Experiencia',
    en: 'Years Experience',
  },
  linesOfCode: {
    pt: 'Linhas de Codigo',
    en: 'Lines of Code',
  },
  skillsTitle: {
    pt: 'Minhas Habilidades',
    en: 'My Skills',
  },
  myStoryTitle: {
    pt: 'Minha Historia',
    en: 'My Story',
  },
  storyParagraph1: {
    pt: 'Sou formado em Sistemas de Informacao e construo minha trajetoria criando solucoes digitais que conectam tecnologia, organizacao e impacto real.',
    en: 'I have a degree in Information Systems and I build my career by creating digital solutions that connect technology, organization and real impact.',
  },
  storyParagraph2: {
    pt: 'Atuo como desenvolvedor freelancer, transformando ideias em sistemas web funcionais, modernos e alinhados as necessidades de cada projeto.',
    en: "I work as a freelance developer, turning ideas into functional, modern web systems aligned with each project's needs.",
  },
  storyParagraph3: {
    pt: 'Tambem atuo como desenvolvedor para a Bit Solucoes, em parceria com o Sebrae, participando de iniciativas que aproximam tecnologia, negocios e desenvolvimento regional.',
    en: 'I also work as a developer for Bit Solucoes, in partnership with Sebrae, contributing to initiatives that bring technology, business and regional development closer together.',
  },
  myExperienceTitle: {
    pt: 'Minha Experiencia',
    en: 'My Experience',
  },
  experienceParagraph1: {
    pt: 'Minha experiencia combina desenvolvimento freelancer e atuacao em projetos profissionais, sempre com foco em entregar solucoes claras, estaveis e bem estruturadas.',
    en: 'My experience combines freelance development and professional projects, always focused on delivering clear, stable and well-structured solutions.',
  },
  experienceParagraph2: {
    pt: 'Tenho experiencia no desenvolvimento de sistemas web, APIs, interfaces responsivas, dashboards e fluxos de negocio para diferentes tipos de aplicacao.',
    en: 'I have experience building web systems, APIs, responsive interfaces, dashboards and business flows for different kinds of applications.',
  },
  experienceParagraph3: {
    pt: 'Na parceria com a Bit Solucoes e o Sebrae, venho ampliando minha vivencia com projetos voltados a empresas, processos reais e necessidades praticas do mercado.',
    en: 'Through the partnership with Bit Solucoes and Sebrae, I have expanded my experience with projects focused on companies, real processes and practical market needs.',
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('pt');

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
  }, [language]);

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
