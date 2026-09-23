
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Code, Database, Heart, Orbit, ServerCog, Target, Trophy, Users } from 'lucide-react';

const AboutContent = () => {
  const { t, language } = useLanguage();

  const Highlight = ({ children }: { children: React.ReactNode }) => (
    <strong className="font-semibold text-cyan-100">{children}</strong>
  );

  const storyContent = {
    pt: [
      <>
        Sou formado em <Highlight>Sistemas de Informação pela Unifacisa</Highlight> e construí
        minha trajetória profissional unindo desenvolvimento de software, dados e resolução de
        problemas reais.
      </>,
      <>
        Comecei minha experiência profissional trabalhando com <Highlight>análise de dados no
        Cartório do Único Ofício de Pocinhos</Highlight>, onde tive contato direto com organização
        de informações, bancos de dados e melhoria de processos. Paralelamente, passei a atuar como
        <Highlight> desenvolvedor freelancer</Highlight>, criando aplicações web, APIs e soluções
        sob medida para diferentes necessidades.
      </>,
      <>
        Atualmente atuo como <Highlight>Desenvolvedor de Sistemas na Bit Soluções, em parceria com
        o SEBRAE/PB</Highlight>, trabalhando em sistemas corporativos e processos que fazem parte
        da operação diária da instituição. Minha rotina envolve desenvolvimento e manutenção de
        workflows, formulários, automações e integrações entre plataformas como <Highlight>TOTVS
        Fluig, TOTVS RM, Clicksign e APIs REST/SOAP</Highlight>, além da investigação e solução de
        problemas em ambientes de produção.
      </>,
      <>
        Ao longo dessa jornada, trabalhei com tecnologias como <Highlight>Java, Spring Boot,
        Node.js, JavaScript, TypeScript, React, React Native, SQL, NoSQL, Docker e Git</Highlight>.
        Mais do que utilizar tecnologias, meu objetivo é entender o problema por trás de cada
        demanda e transformar processos complexos em <Highlight>soluções simples, confiáveis e que
        realmente sejam utilizadas pelas pessoas</Highlight>.
      </>,
    ],
    en: [
      <>
        I have a degree in <Highlight>Information Systems from Unifacisa</Highlight> and have built
        my professional path by combining software development, data and real problem solving.
      </>,
      <>
        I started my professional experience working with <Highlight>data analysis at the Cartório
        do Único Ofício de Pocinhos</Highlight>, where I worked directly with information
        organization, databases and process improvement. In parallel, I began working as a
        <Highlight> freelance developer</Highlight>, creating web applications, APIs and custom
        solutions for different needs.
      </>,
      <>
        I currently work as a <Highlight>Systems Developer at Bit Soluções, in partnership with
        SEBRAE/PB</Highlight>, building corporate systems and processes that are part of the
        institution's daily operation. My routine involves developing and maintaining workflows,
        forms, automations and integrations between platforms such as <Highlight>TOTVS Fluig, TOTVS
        RM, Clicksign and REST/SOAP APIs</Highlight>, as well as investigating and solving problems
        in production environments.
      </>,
      <>
        Throughout this journey, I have worked with technologies such as <Highlight>Java, Spring
        Boot, Node.js, JavaScript, TypeScript, React, React Native, SQL, NoSQL, Docker and
        Git</Highlight>. More than using technologies, my goal is to understand the problem behind
        each demand and turn complex processes into <Highlight>simple, reliable solutions that
        people actually use</Highlight>.
      </>,
    ],
  };

  const experienceContent = {
    pt: [
      <>
        Minha experiência combina <Highlight>desenvolvimento de software, integração de sistemas,
        automação de processos e análise de dados</Highlight>, atuando tanto em projetos
        independentes quanto em ambientes corporativos.
      </>,
      <>
        Tenho experiência no desenvolvimento de <Highlight>sistemas web, APIs REST, interfaces
        responsivas, dashboards e aplicações completas</Highlight>, trabalhando com tecnologias como
        <Highlight> Java, Spring Boot, Node.js, JavaScript, TypeScript, React, React Native, SQL,
        NoSQL e Docker</Highlight>.
      </>,
      <>
        Atualmente, na <Highlight>Bit Soluções em parceria com o SEBRAE/PB</Highlight>, atuo
        diretamente na evolução e sustentação de sistemas corporativos, trabalhando com
        <Highlight> TOTVS Fluig, TOTVS RM, workflows, datasets, integrações REST/SOAP, bancos de
        dados e automações</Highlight>. Parte importante do meu trabalho envolve investigar
        problemas, entender regras de negócio e implementar soluções em sistemas utilizados
        diariamente pela organização.
      </>,
      <>
        Também possuo experiência com <Highlight>Git/GitHub, APIs de terceiros, autenticação,
        segurança de aplicações, ambientes de homologação e produção</Highlight>, além da
        manutenção e evolução de sistemas já existentes.
      </>,
      <>
        Meu foco é construir soluções <Highlight>bem estruturadas, confiáveis e fáceis de
        manter</Highlight>, sempre buscando compreender o problema antes de escolher a tecnologia.
      </>,
    ],
    en: [
      <>
        My experience combines <Highlight>software development, systems integration, process
        automation and data analysis</Highlight>, working both on independent projects and in
        corporate environments.
      </>,
      <>
        I have experience developing <Highlight>web systems, REST APIs, responsive interfaces,
        dashboards and complete applications</Highlight>, working with technologies such as
        <Highlight> Java, Spring Boot, Node.js, JavaScript, TypeScript, React, React Native, SQL,
        NoSQL and Docker</Highlight>.
      </>,
      <>
        Today, at <Highlight>Bit Soluções in partnership with SEBRAE/PB</Highlight>, I work directly
        on the evolution and maintenance of corporate systems, using <Highlight>TOTVS Fluig, TOTVS
        RM, workflows, datasets, REST/SOAP integrations, databases and automations</Highlight>. An
        important part of my work is investigating issues, understanding business rules and
        implementing solutions in systems used daily by the organization.
      </>,
      <>
        I also have experience with <Highlight>Git/GitHub, third-party APIs, authentication,
        application security, staging and production environments</Highlight>, as well as maintaining
        and evolving existing systems.
      </>,
      <>
        My focus is building <Highlight>well-structured, reliable and easy-to-maintain
        solutions</Highlight>, always seeking to understand the problem before choosing the
        technology.
      </>,
    ],
  };

  const skills = [
    {
      icon: Code,
      name: 'Frontend',
      items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'React Native'],
    },
    {
      icon: ServerCog,
      name: 'Backend & APIs',
      items: ['Java', 'Spring Boot', 'Node.js', 'Express', 'REST API', 'SOAP', 'Prisma'],
    },
    {
      icon: Database,
      name: 'Dados & Integracoes',
      items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQL', 'Supabase', 'TOTVS RM', 'Clicksign'],
    },
    {
      icon: Target,
      name: 'Ferramentas & DevOps',
      items: ['Git', 'GitHub', 'Docker', 'AWS', 'Nginx', 'TOTVS Fluig', 'Postman'],
    }
  ];

  const stats = [
    { icon: Trophy, number: '50+', labelKey: 'projectsCompleted' },
    { icon: Users, number: '30+', labelKey: 'happyClients' },
    { icon: Heart, number: '5+', labelKey: 'yearsExperience' },
    { icon: Code, number: '1M+', labelKey: 'linesOfCode' }
  ];

  return (
    <div className="container relative z-10 mx-auto px-6 py-24 pb-32 md:pb-24">
      <div data-reveal className="text-center mb-16">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-fuchsia-200/25 bg-fuchsia-300/10 px-4 py-2 text-sm font-medium text-fuchsia-100 backdrop-blur-xl">
          <Orbit size={16} className="text-cyan-200" />
          Personal mainframe
        </div>
        <h1 className="holo-text text-4xl md:text-6xl font-black mb-6 animate-fade-in">
          {t('aboutTitle')}
        </h1>
        <p className="text-xl text-cyan-50/70 max-w-3xl mx-auto animate-fade-in leading-relaxed">
          {t('aboutDescription')}
        </p>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 max-w-4xl mx-auto">
        {stats.map((stat, index) => (
            <Card
            key={index}
            data-reveal
            className="cyber-card rounded-3xl text-center"
            style={{ '--reveal-delay': `${(index % 4) * 90}ms` } as React.CSSProperties}
          >
            <CardContent className="p-6">
              <stat.icon size={32} className="mx-auto mb-4 text-cyan-100" />
              <div className="text-3xl font-black holo-text mb-2">{stat.number}</div>
              <div className="text-cyan-50/60 text-sm">{t(stat.labelKey)}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Skills Section */}
      <div className="mb-16">
        <h2 data-reveal className="text-3xl font-bold text-white text-center mb-12">
          {t('skillsTitle')}
        </h2>
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {skills.map((skill, index) => (
            <Card
            key={index}
            data-reveal
            className="cyber-card rounded-3xl"
            style={{ '--reveal-delay': `${(index % 4) * 90}ms` } as React.CSSProperties}
            >
              <CardHeader className="text-center">
                <skill.icon size={48} className="mx-auto mb-4 text-fuchsia-100" />
                <CardTitle className="text-white">{skill.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 justify-center">
                  {skill.items.map((item, itemIndex) => (
                    <span 
                      key={itemIndex}
                      className="px-3 py-1 bg-cyan-200/10 border border-cyan-100/20 rounded-full text-sm text-cyan-50/80 hover:bg-amber-200/15 hover:border-amber-100/40 hover:text-white transition-colors duration-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="space-y-8 max-w-4xl mx-auto">
        {/* Personal Story Section */}
        <Card data-reveal className="cyber-card rounded-3xl">
          <CardHeader>
            <CardTitle className="text-2xl text-center text-white">
              {t('myStoryTitle')}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="space-y-6 text-cyan-50/75 leading-relaxed">
              {storyContent[language].map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Experience Section */}
        <Card data-reveal className="cyber-card rounded-3xl">
          <CardHeader>
            <CardTitle className="text-2xl text-center text-white">
              {t('myExperienceTitle')}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="space-y-6 text-cyan-50/75 leading-relaxed">
              {experienceContent[language].map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AboutContent;
