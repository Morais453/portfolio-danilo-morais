/**
 * ============================================================================
 * CONFIGURAÇÃO CENTRAL DO PORTFÓLIO DIGITAL
 * ============================================================================
 * Atualize aqui seus dados, serviços, habilidades, experiências e contatos.
 * Os valores podem vir de variáveis de ambiente (.env / Vercel) para manter
 * informações sensíveis fora do repositório público.
 */

const env = import.meta.env || {};

export const PORTFOLIO_CONFIG = {
  // URL definitiva de produção (usada para gerar o QR Code de impressão)
  productionUrl:
    env.VITE_PRODUCTION_URL || 'https://portfolio-danilo-morais.vercel.app',

  profile: {
    name: 'Danilo Morais',
    initials: 'DM',
    logoUrl: '/monogramDMfavicon.png',
    roleBadge: 'Prestação de Serviços Profissionais',
    // headline: 'Soluções em TI, Organização Administrativa e Transporte Particular',
    headline: 'Soluções em TI e Administração',
    shortBio:
      'Atendimento ágil, organizado e confiável para pessoas físicas e empresas. Combino experiência prática em sustentação de sistemas, análise de dados e rotinas administrativas.',
      /* 'Atendimento ágil, organizado e confiável para pessoas físicas e empresas. Combino experiência prática em sustentação de sistemas, análise de dados, rotinas administrativas e condução segura sob agendamento.', */
    aboutParagraphs: [
      'Sou graduando em Licenciatura em Computação (UFRA) com vivência prática em sustentação de sistemas administrativos, banco de dados, automação e apoio a rotinas operacionais.',
      'Meu foco é resolver problemas de forma objetiva, seja estruturando uma planilha, analisando dados em SQL/Python, prestando suporte técnico ou realizando serviços pontuais com discrição e responsabilidade.',
      'Trabalho com comunicação transparente, prazos combinados e respeito rigoroso à privacidade e segurança das informações de cada cliente.',
    ],
    // Opcional: coloque o caminho de uma foto em /public (ex.: '/foto-perfil.jpg') ou deixe vazio '' para usar o avatar estilizado com iniciais
    avatarUrl: '/favicon.jpg',
    region: 'Belém e Região Metropolitana — PA',
    availability: 'Atendimento sob agendamento (presencial e remoto)',
  },

  contact: {
    // Apenas números com DDI (55) + DDD + número. Ex.: 5591988887777
    whatsappNumber: env.VITE_WHATSAPP_NUMBER || '5591999999999',
    whatsappDefaultMessage:
      'Olá Danilo! Vi seu portfólio digital e gostaria de solicitar informações sobre um serviço.',
    phoneDisplay: env.VITE_PHONE_DISPLAY || '(91) 99999-9999',
    email: env.VITE_CONTACT_EMAIL || 'contato@seudominio.com',
    linkedinUrl: env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/',
    instagramUrl: env.VITE_INSTAGRAM_URL || '', // Deixe vazio '' se não quiser exibir
  },

  services: [
    {
      id: 'ti',
      title: 'Tecnologia da Informação (TI)',
      shortLabel: 'TI & Dados',
      accent: 'cyan',
      summary:
        'Suporte técnico especializado, análise de dados, automação e organização de fluxos digitais com foco em estabilidade e produtividade.',
      items: [
        {
          name: 'Suporte Técnico N1/N2 & Sustentação',
          detail:
            'Diagnóstico de incidentes, suporte a sistemas administrativos, configuração de ambientes, instalação de softwares e orientação tecnológica.',
        },
        {
          name: 'Dados, SQL & Automação em Python',
          detail:
            'Consultas e modelagem em SQL/PostgreSQL, tratamento de dados (Pandas/CSV), automação de relatórios e integração com planilhas.',
        },
        {
          name: 'Desenvolvimento de Sistemas, APIs & Web',
          detail:
            'Criação de sites institucionais, portfólios, aplicações sob medida e integração de APIs utilizando Python (FastAPI).',
        },
        {
          name: 'IA Generativa & Bases de Conhecimento',
          detail:
            'Engenharia de prompts, estruturação de documentação técnica, FAQs e bases de apoio inteligentes (NotebookLM e LLMs).',
        },
        {
          name: 'Requisitos, Processos & Documentação',
          detail:
            'Levantamento de requisitos, mapeamento de processos, fluxogramas (PlantUML) e padronização de manuais operacionais.',
        },
        {
          name: 'Testes Funcionais & Homologação (QA)',
          detail:
            'Validação de regras de negócio, testes manuais de sistemas web/mobile e acompanhamento de entregas em ambiente de homologação.',
        },
        {
          name: 'Fundamentos de Nuvem (AWS)',
          detail:
            'Apoio em conceitos e boas práticas de computação em nuvem, segurança básica e organização de recursos digitais.',
        },
      ],
      technologies: [
        'SQL / PostgreSQL',
        'Python (Pandas, FastAPI)',
        'Java',
        'React / Web',
        'Git',
        'PlantUML',
        'ITSM / Assyst / Jira',
        'AWS Cloud',
        'IA & NotebookLM',
      ],
    },
    {
      id: 'administrativo',
      title: 'Auxiliar Administrativo',
      shortLabel: 'Administrativo',
      accent: 'emerald',
      summary:
        'Apoio operacional organizado para manter documentos, planilhas, cadastros e agendas sempre atualizados e acessíveis.',
      items: [
        {
          name: 'Gestão e Organização de Documentos',
          detail:
            'Digitalização, classificação, renomeação padronizada e organização de arquivos físicos e em nuvem (Google Drive).',
        },
        {
          name: 'Planilhas e Controle de Dados',
          detail:
            'Alimentação, atualização, limpeza e estruturação de planilhas de controle financeiro, estoque ou cadastros (Google Sheets / Excel).',
        },
        {
          name: 'Digitação e Elaboração de Relatórios',
          detail:
            'Redação clara de ofícios, atas, relatórios gerenciais e apresentações com revisão ortográfica e formatação profissional.',
        },
        {
          name: 'Atendimento e Rotinas de Apoio',
          detail:
            'Atendimento ao público presencial ou remoto, triagem de demandas, controle de cadastros e organização de agendas.',
        },
      ],
      technologies: [
        'Google Workspace',
        'Google Sheets / Excel',
        'Google Docs / Word',
        'Gestão Documental',
        'Relatórios',
        'Atendimento',
      ],
    },
    /* {
      id: 'motorista',
      title: 'Motorista Particular',
      shortLabel: 'Motorista',
      accent: 'amber',
      summary:
        'Transporte particular pontual, discreto e planejado para seus compromissos diários, eventos ou deslocamentos sob agendamento.',
      items: [
        {
          name: 'Transporte Particular sob Agendamento',
          detail:
            'Deslocamentos planejados com pontualidade para compromissos pessoais, médicos, reuniões de trabalho ou aeroporto.',
        },
        {
          name: 'Compromissos e Eventos',
          detail:
            'Acompanhamento de ida e volta para eventos corporativos, sociais ou acadêmicos com rotas otimizadas.',
        },
        {
          name: 'Viagens e Deslocamentos Intermunicipais',
          detail:
            'Atendimento para trajetos intermunicipais mediante consulta prévia de disponibilidade, trajeto e modalidade.',
        },
      ],
      serviceInfo: {
        region: 'Belém e Região Metropolitana (outros destinos sob consulta)',
        availability: 'Mediante agendamento prévio via WhatsApp',
        note: 'Detalhes de veículo, modalidade e orçamento são combinados diretamente no atendimento, garantindo transparência e privacidade.',
      },
      technologies: [
        'Pontualidade',
        'Direção Defensiva',
        'Rotas Otimizadas',
        'Agendamento Prévio',
        'Discrição',
      ],
    }, */
  ],

  skills: [
    {
      group: 'TI & Dados',
      items: ['SQL & PostgreSQL', 'Python (Pandas / FastAPI)', 'Git & GitHub', 'Desenvolvimento Web'],
    },
    {
      group: 'IA & Nuvem',
      items: ['Engenharia de Prompts', 'NotebookLM', 'Fundamentos AWS', 'Automação de Fluxos'],
    },
    {
      group: 'Processos & Qualidade',
      items: ['Suporte N1/N2 (ITSM)', 'Levantamento de Requisitos', 'PlantUML', 'Testes & Homologação (QA)'],
    },
    {
      group: 'Administrativo & Atendimento',
      items: ['Google Sheets & Excel', 'Organização Documental', 'Relatórios & Ofícios', 'Atendimento ao Público'],
    },
    /* {
      group: 'Condução & Logística',
      items: ['Direção Defensiva', 'Planejamento de Rotas', 'Pontualidade', 'Atendimento Cordial'],
    }, */
  ],

  certifications: [
    {
      name: 'AWS re/Start Graduate',
      issuer: 'Amazon Web Services (AWS) — via Credly',
      year: '2025',
      badgeImage: '/aws-re-start-graduate.png',
      credentialUrl: 'https://www.credly.com/badges/5534f639-4271-44ef-81c2-5b9644ee3be8/public_url',
    },
  ],

experiences: [
    {
      id: 'trt8',
      organization: 'Tribunal Regional do Trabalho da 8ª Região (TRT-8)',
      role: 'Estagiário de Apoio Técnico e Administrativo – TI e Sistemas (DISAD/SETIN)',
      period: 'Mar/2025 – Atual',
      categories: ['TI & Sistemas', 'Dados & IA'],
      accent: 'cyan',
      summary:
        'Atuação na sustentação de sistemas institucionais críticos (N2), levantamento de requisitos, testes funcionais, auditoria de dados em SQL e implementação de IA Generativa aplicada ao suporte.',
      deliverables: [
        {
          title: 'Projeto Assistente de Suporte N2 – DISAD (IA Generativa)',
          description:
            'Desenvolvimento e treinamento de assistente de IA via Engenharia de Prompts para acelerar a triagem de chamados no Assyst, apoiar o diagnóstico de causas raiz e estruturar o Catálogo de Incidentes da divisão.',
          caseStudy: {
            subtitle: 'TRT-8 • DISAD/SETIN • IA Generativa aplicada ao Suporte N2',
            problem:
              'Alto volume de chamados técnicos recorrentes no Assyst com triagem manual lenta e conhecimento operacional disperso entre atendimentos.',
            solution:
              'Estruturação do Catálogo de Incidentes da divisão e criação de um assistente baseado em Engenharia de Prompts treinado nas regras e fluxos internos para apoiar a análise de causa raiz.',
            impact:
              'Aceleração na triagem e classificação de incidentes, padronização das respostas técnicas e redução do tempo de diagnóstico em nível 2.',
          },
        },
        {
          title: 'Projeto SAF Importador (Integração com PROAD)',
          description:
            'Análise de banco de dados e execução de testes manuais na fase de pré-produção, assumindo em produção a capacitação técnica aos usuários nas unidades do tribunal.',
          caseStudy: {
            subtitle: 'TRT-8 • Integração de Sistemas & Implantação',
            problem:
              'Necessidade de garantir a integridade dos dados importados para o PROAD antes da virada em produção e preparar servidores para o novo fluxo.',
            solution:
              'Validação de tabelas e regras no banco de dados com execução de baterias de testes manuais em pré-produção, seguida de treinamentos práticos nas unidades.',
            impact:
              'Implantação mais segura com mitigação de falhas em produção e adoção rápida da ferramenta pelas equipes usuárias.',
          },
        },
        {
          title: 'Projeto APP-SCMP (Gestão de Patrimônio)',
          description:
            'Análise técnica de arquivos recebidos, mapeamento de configurações e fluxo de autenticação em parceria com servidor da área, reuniões de alinhamento com o setor demandante, instalação do aplicativo e apresentação inicial de uso.',
          caseStudy: {
            subtitle: 'TRT-8 • Implantação, Alinhamento & Onboarding',
            problem:
              'Os arquivos do aplicativo foram recebidos com informações insuficientes ou sem instruções detalhadas sobre configurações, funcionamento e etapas de autenticação.',
            solution:
              'Em conjunto com outro servidor, foi realizada a análise das configurações e do fluxo de autenticação do app, aliada a reuniões com o setor demandante para alinhar expectativas e viabilidade técnica. Após a publicação em produção, conduzi a instalação e a apresentação inicial do funcionamento aos usuários.',
            impact:
              'Implantação bem-sucedida de uma solução reaproveitada entre tribunais, alinhada às necessidades do setor e entregue com capacitação inicial para uso imediato.',
          },
        },
        {
          title: 'Sustentação N2 & Governança de Dados',
          description:
            'Atendimento técnico a servidores nos sistemas, padronização da hierarquia documental e consultas SQL para auditoria e integridade de registros.',
        },
      ],
      tags: [
        'Suporte N2',
        'SQL',
        'Engenharia de Prompts',
        'Java (Backend)',
        'QA / Homologação',
        'Assyst',
        'Requisitos',
      ],
    },
    {
      id: 'ufra-eng-dados',
      organization: 'Projetos de Engenharia de Software, Dados e IA (UFRA)',
      role: 'Desenvolvedor Full-Stack, Analista de Requisitos & Pesquisador',
      period: '2025 – 2027',
      categories: ['TI & Sistemas', 'Dados & IA'],
      accent: 'cyan',
      summary:
        'Construção de sistemas completos, pipelines de dados e modelos de Machine Learning aplicados a problemas reais no ambiente acadêmico e ambiental.',
      deliverables: [
        {
          title: 'Sistema de Controle de Empréstimos (CAMVET / UFRA)',
          description:
            'Substituição de controles manuais do Centro Acadêmico de Medicina Veterinária por uma API RESTful em Python (FastAPI) com SQLite/SQLAlchemy, regras de negócio (RN01 a RN10), DER, prazo automático de 24h, backup diário e testes com pytest.',
          caseStudy: {
            subtitle: 'Projeto Voluntário • Python, FastAPI, SQLAlchemy & SQLite',
            problem:
              'Controle manual de empréstimos de materiais do centro acadêmico sujeito a perda de histórico, falta de rastreabilidade e atrasos sem alerta.',
            solution:
              'Modelagem relacional (DER), levantamento formal de regras de negócio (RN01 a RN10) e construção de sistema local com FastAPI, SQLite, prazo automático de 24h, backup diário e suíte de testes em pytest.',
            impact:
              'Digitalização completa do acervo com auditoria de histórico, operação offline confiável e redução drástica de erros operacionais.',
          },
        },
        {
          title: 'TCC – Árvores que a Máquina Reconhece',
          description:
            'Pesquisa aplicada em Inteligência Artificial e visão computacional utilizando Python e Google Teachable Machine.',
        },
        {
          title: 'Vida+ Acessível (Projeto de Acessibilidade Digital)',
          description:
            'Proposta e prototipagem em Flutter de uma aplicação multiplataforma (mobile e web) para inclusão e autonomia de pessoas com deficiência, integrando interface acessível (WCAG), assistente virtual com IA, módulo de empregabilidade e botão SOS com geolocalização.',
          caseStudy: {
            subtitle: 'UFRA • Acessibilidade Digital • Flutter, Design Inclusivo & IA',
            problem:
              'Barreiras físicas, comunicacionais e digitais que restringem a autonomia, a mobilidade urbana e o acesso de pessoas com deficiência a serviços públicos e ao mercado de trabalho.',
            solution:
              'Conceção e prototipagem digital em Flutter orientada pelo Design Universal, WCAG e Lei Brasileira de Inclusão (LBI), reunindo suporte a leitores de tela, alto contraste, comandos de voz, assistente com IA, vagas inclusivas e rede de apoio com botão SOS e mapa de locais acessíveis.',
            impact:
              'Solução conceitual e protótipo voltados para ampliar a independência cotidiana, a segurança em emergências e a conexão com oportunidades de capacitação e empregabilidade.',
          },
          link: {
            label: 'Ver no GitHub',
            url: 'https://github.com/Morais453/vida_mais_acessivel',
          },
        },
      ],
      tags: [
        'Python',
        'FastAPI',
        'PostgreSQL',
        'SQLite',
        'pytest',
        'Scikit-Learn',
        'Git/GitHub',
      ],
    },
    {
      id: 'executiva-rh',
      organization: 'Executiva Recursos Humanos',
      role: 'Assistente Administrativo e Financeiro',
      period: 'Nov/2023 – Fev/2025',
      categories: ['Gestão & Operações'],
      accent: 'emerald',
      summary:
        'Estruturação de rotinas administrativas, financeiras e de atendimento sob demanda.',
      deliverables: [
        {
          title: 'Rotinas Financeiras e Fiscais',
          description:
            'Controle de contas a pagar e a receber, conferência de notas fiscais, boletos e títulos, acompanhamento de vencimentos e apoio à conciliação e fechamento de caixa.',
        },
        {
          title: 'Gestão Documental e Atendimento',
          description:
            'Padronização de arquivos físicos e digitais, cadastros em sistemas internos e atendimento multicanal (presencial e e-mail).',
        },
      ],
      tags: [
        'Excel Avançado',
        'Google Sheets',
        'Financeiro',
        'Gestão Documental',
      ],
    },
    {
      id: 'ufra-ensino-lideranca',
      organization: 'Ensino, Pesquisa e Liderança (UFRA)',
      role: 'Monitor Acadêmico & Pesquisador Bolsista',
      period: 'Nov/2023 – Mar/2026',
      categories: ['Gestão & Operações'],
      accent: 'amber',
      summary:
        'Atuação contínua em capacitação técnica, pesquisa acadêmica e gestão organizacional.',
      deliverables: [
        {
          title: 'Monitoria em Programação com Python (Voluntário – 20h/sem | Mai/2025 – Mar/2026)',
          description:
            'Mentoria técnica e suporte prático em Python a turmas de Engenharia Ambiental nas disciplinas de Técnicas de Programação I e II, conduzindo atendimentos focados em lógica de programação, depuração de código, configuração de ambientes e resolução de problemas.',
        },
        {
          title: 'Pesquisa PNAES/PROAES (Bolsista – 20h/sem | Nov/2023 – Mai/2025)',
          description:
            'Pesquisa aplicada, curadoria de conteúdo e produção de recursos didáticos voltados à valorização da música paraense e da diversidade cultural regional, unindo organização documental e comunicação educativa.',
        },
        {
          title: 'Semana do Calouro 2024 (ICIBE/UFRA)',
          description:
            'Atuação como ministrante de curso introdutório de Python (20h) para ingressantes e membro da comissão organizadora (30h), apoiando no planejamento logístico, coordenação operacional e atividades de acolhimento acadêmico.',
        },
      ],
      tags: [
        'Didática & Treinamento',
        'Gestão de Eventos',
        'Prestação de Contas',
        'Comunicação',
      ],
    },
  ],
};
