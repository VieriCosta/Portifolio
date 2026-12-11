
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Code, Database, Orbit, ServerCog, Target } from 'lucide-react';

const AboutContent = () => {
  const { t, language } = useLanguage();

  const Highlight = ({ children }: { children: React.ReactNode }) => (
    <strong className="font-semibold text-foreground">{children}</strong>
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
      name: language === 'pt' ? 'Dados e integrações' : 'Data and integrations',
      items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQL', 'Supabase', 'TOTVS RM', 'Clicksign'],
    },
    {
      icon: Target,
      name: language === 'pt' ? 'Ferramentas e DevOps' : 'Tools and DevOps',
      items: ['Git', 'GitHub', 'Docker', 'AWS', 'Nginx', 'TOTVS Fluig', 'Postman'],
    }
  ];



  return (
    <div className="container relative z-10 mx-auto px-6 py-24 pb-32 md:pb-24">
      <div data-reveal className="text-center mb-16">
        <div className="section-badge mb-5">
          <Orbit size={16} className="text-primary" />
          {language === 'pt' ? 'Sobre meu trabalho' : 'About my work'}
        </div>
        <h2 className="section-title text-4xl md:text-6xl font-black mb-6 animate-fade-in">
          {t('aboutTitle')}
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in leading-relaxed">
          {t('aboutDescription')}
        </p>
      </div>

      {/* Skills Section */}
      <div className="mb-16">
        <h2 data-reveal className="text-3xl font-bold text-foreground text-center mb-12">
          {t('skillsTitle')}
        </h2>
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {skills.map((skill, index) => (
            <Card
            key={index}
            data-reveal
            className="portfolio-card rounded-3xl"
            style={{ '--reveal-delay': `${(index % 4) * 90}ms` } as React.CSSProperties}
            >
              <CardHeader className="text-center">
                <skill.icon size={48} className="mx-auto mb-4 text-foreground" />
                <CardTitle className="text-foreground">{skill.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 justify-center">
                  {skill.items.map((item, itemIndex) => (
                    <span 
                      key={itemIndex}
                      className="px-3 py-1 bg-secondary border border-border rounded-full text-sm text-muted-foreground hover:bg-secondary hover:border-primary/50 hover:text-foreground transition-colors duration-300"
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
        <Card data-reveal className="portfolio-card rounded-3xl">
          <CardHeader>
            <CardTitle className="text-2xl text-center text-foreground">
              {t('myStoryTitle')}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              {storyContent[language].map((paragraph, index) => (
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
