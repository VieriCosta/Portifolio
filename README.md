# Vieri Costa — Portfólio

Portfólio profissional em React, TypeScript, Vite e Tailwind CSS. Apresenta experiência em sistemas corporativos, projetos selecionados, currículo e canais de contato, em português e inglês.

## Executar localmente

Requer Node.js 20 ou superior e npm.

```sh
git clone https://github.com/VieriCosta/Portifolio.git
cd Portifolio
npm ci
npm run dev
```

Abra `http://localhost:8080`. Para conferir a versão de produção:

```sh
npm run build
npm run preview
```

## Validação

```sh
npm test
npm run lint
npx tsc --noEmit -p tsconfig.app.json
npm run build
```

`npm test` verifica o transporte do formulário com respostas simuladas: envio JSON, erro HTTP, erro de rede e timeout. Não envia mensagens reais.

O lint inclui avisos de Fast Refresh em componentes compartilhados do shadcn e no contexto de idioma. Eles não impedem o build.

## Configurar contato

Copie `.env.example` para `.env.local` e informe um endpoint de formulário que aceite POST JSON e tenha CORS habilitado para o domínio do site:

```env
VITE_CONTACT_ENDPOINT=https://seu-endpoint-de-contato
```

O payload contém `name`, `email`, `subject`, `message` e `_replyto`. Uma resposta HTTP de sucesso confirma o envio. Falhas e timeout de 15 segundos preservam os campos e oferecem os contatos diretos. Sem endpoint, o formulário prepara um `mailto:` e informa que o visitante deve concluir o envio no aplicativo de e-mail. Nenhuma chave secreta deve ser colocada em variáveis `VITE_`, pois elas são públicas.

## Conteúdo

- `src/components/Hero.tsx`: apresentação, redes sociais e currículo.
- `src/components/ProjectsList.tsx`: projetos e três cases baseados nos READMEs dos repositórios Financas, payment-approval-system e stock-control-api, consultados em 14/10/2026.
- `src/components/AboutContent.tsx` e `ProfessionalTimeline.tsx`: habilidades e trajetória.
- `src/contexts/LanguageContext.tsx`: traduções e preferência de idioma persistida localmente.
- `public/Vieri_Costa_Curriculo.pdf`: currículo.
- `index.html`, `public/og-image.png` e `public/favicon.svg`: metadados e identidade de compartilhamento.

Os cases descrevem funcionalidades documentadas, sem atribuir métricas de resultado ou participação exclusiva. Para adicionar uma demonstração, preencha `demo` apenas com uma URL pública verificada. Capturas reais devem vir dos próprios sistemas, com dados de demonstração; as antigas fotos genéricas foram removidas.

## Publicação

Publique o diretório `dist` gerado por `npm run build`. O host deve redirecionar rotas desconhecidas para `index.html`, pois o projeto usa BrowserRouter. Na Vercel, `vercel.json` configura esse comportamento para permitir acesso direto a `/about`, `/projects` e `/contact`, conforme a [documentação de Vite na Vercel](https://vercel.com/docs/frameworks/frontend/vite#using-vite-to-make-spas). Configure o endpoint no ambiente de build e gere novamente o site após alterações nas variáveis.

Quando o domínio definitivo estiver definido, configure `og:url`, canonical e URLs absolutas de `og:image` e `twitter:image` no `index.html`. A imagem local já está disponível em 1200 × 630 pixels.

## Conferência manual

- Desktop e celular (320, 375, 768 e 1440 pixels): sem rolagem horizontal, menu e idioma acessíveis.
- Navegação por teclado: foco visível, links, botões e campos utilizáveis.
- Idioma: revisar títulos, cases, contato e persistência após recarregar.
- Contato: testar endpoint válido, indisponível e sem configuração; verificar sucesso, erro e preservação dos campos.
- Currículo, links externos, navegação entre seções e preferência de movimento reduzido.

Na revisão de 14/10/2026, o navegador de automação não estava disponível. A conferência visual foi realizada na atualização de 11/12/2026, descrita abaixo.

## Melhorias da revisão seguinte

- Projetos e menu reorganizados para apresentar as entregas após a introdução.
- Demo de Finanças: https://financas-frontend-zeta.vercel.app — endereço cadastrado no próprio repositório, com resposta HTTP 200 e título da aplicação verificados em 14/10/2026. Login, API e fluxos autenticados não foram testados.
- Bloco de experiência corporativa em `src/components/CorporateExperience.tsx`, baseado na trajetória já informada no site, sem resultados quantitativos ou detalhes internos.
- Ajustes para celular: apresentação antes da foto, retrato menor, botões com quebra de linha, campos de pelo menos 16px e menu respeitando a área segura inferior.
- WhatsApp aproveita nome, assunto e mensagem preenchidos no formulário. Em falha HTTP, o visitante também pode preparar o mesmo conteúdo por e-mail.

Pendências que dependem de acesso ou configuração externa: capturas reais com dados de demonstração e endpoint de envio vinculado à conta do proprietário. Não foi criado serviço externo nem enviado e-mail de teste.

## Paleta visual — 11/12/2026

As cores estão centralizadas em `src/index.css` e são consumidas pelos componentes por meio das classes semânticas do Tailwind:

| Uso | Cor | Variável |
| --- | --- | --- |
| Fundo | `#0B0F14` | `--background` |
| Cards | `#151B23` | `--card` |
| Bordas | `#2A3441` | `--border` |
| Texto principal | `#F1F5F9` | `--foreground` |
| Texto secundário | `#94A3B8` | `--muted-foreground` |
| Ações e links | `#60A5FA` | `--primary` |

Títulos usam cor sólida; botões secundários e tags usam superfícies neutras. O fundo mantém apenas um gradiente azul discreto. Foram removidos os brilhos neon, a grade, as linhas e os círculos animados. Favicon, cor da interface do navegador, diálogos e página de erro seguem a mesma paleta.

Validação: build de produção, TypeScript e quatro testes de contato aprovados; ESLint sem erros, com oito avisos de Fast Refresh já existentes. Conferência automatizada em Chromium nas larguras de 320, 375, 768, 1024 e 1440 pixels: sem rolagem horizontal, navegação entre seções, troca e persistência de idioma, abertura e fechamento dos detalhes com restauração de foco, campos de contato e rotas diretas. Nenhuma mensagem foi enviada nos testes.

O endereço de produção é https://vieri-portfolio.vercel.app, vinculado ao repositório na Vercel.
