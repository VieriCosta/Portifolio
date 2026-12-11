import { BriefcaseBusiness } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const CorporateExperience = () => {
  const { language } = useLanguage();
  const content = language === 'pt' ? {
    badge: 'Experiência corporativa',
    title: 'Integrações e automação de processos',
    context: 'Atuação como Desenvolvedor de Sistemas na Bit Soluções, em parceria com o SEBRAE/PB, em sistemas utilizados na operação diária da instituição.',
    labels: ['Contexto', 'Minha atuação', 'Ambiente técnico'],
    work: 'Desenvolvimento e manutenção de workflows, formulários e automações; integração entre plataformas e investigação de problemas em produção.',
    environment: 'TOTVS Fluig, TOTVS RM, Clicksign, bancos de dados e APIs REST/SOAP.',
    contact: 'Conversar sobre minha experiência',
  } : {
    badge: 'Corporate experience',
    title: 'Systems integration and process automation',
    context: 'Systems Developer at Bit Soluções, in partnership with SEBRAE/PB, working on systems used in the institution’s daily operations.',
    labels: ['Context', 'My contribution', 'Technical environment'],
    work: 'Developing and maintaining workflows, forms and automations; integrating platforms and investigating production issues.',
    environment: 'TOTVS Fluig, TOTVS RM, Clicksign, databases and REST/SOAP APIs.',
    contact: 'Discuss my experience',
  };

  return (
    <article data-reveal className="portfolio-card mx-auto mt-12 max-w-7xl rounded-3xl p-6 md:p-8">
      <p className="mb-3 flex items-center gap-2 text-sm font-medium text-primary">
        <BriefcaseBusiness size={18} aria-hidden="true" />{content.badge}
      </p>
      <h3 className="mb-6 text-2xl font-bold text-foreground">{content.title}</h3>
      <dl className="grid gap-6 md:grid-cols-3">
        {[content.context, content.work, content.environment].map((text, index) => (
          <div key={content.labels[index]} className="min-w-0">
            <dt className="mb-2 font-semibold text-foreground">{content.labels[index]}</dt>
            <dd className="text-sm leading-relaxed text-muted-foreground">{text}</dd>
          </div>
        ))}
      </dl>
      <a href="/#contact" className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4">{content.contact}</a>
    </article>
  );
};

export default CorporateExperience;
