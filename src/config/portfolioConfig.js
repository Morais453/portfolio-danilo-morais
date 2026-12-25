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
      role: 'Sustentação de Sistemas Administrativos (TI — N2 & QA)',
      context: 'Atuação em Ambiente Institucional Público',
      period: 'Atual',
      description:
        'Apoio técnico em sustentação de sistemas administrativos, validação de regras de negócio em homologação, testes funcionais, padronização de catálogos de incidentes e estruturação de bases de conhecimento com IA.',
    },
    {
      role: 'Projetos de Desenvolvimento, Dados e Automação',
      context: 'Projetos Acadêmicos e Autônomos',
      period: 'Contínuo',
      description:
        'Desenvolvimento de sistemas de controle administrativo em python, análise de dados com SQL/Python e aplicação de aprendizado de máquina.',
    },
    {
      role: 'Apoio Administrativo, RH e Monitoria Acadêmica',
      context: 'Experiência Corporativa e Universitária',
      period: 'Experiência Prévia',
      description:
        'Vivência em rotinas de Recursos Humanos, controle documental, atendimento ao público, elaboração de materiais de apoio e orientação técnica em monitoria universitária.',
    },
    {
      role: 'Sistema de Controle de Empréstimos — CAMVET (Projeto Voluntário)',
      context: 'Centro Acadêmico de Medicina Veterinária (UFRA)',
      period: 'Voluntário',
      description:
        'Desenvolvimento de aplicação local completa (Python, FastAPI, SQLAlchemy e SQLite) para digitalizar o controle de empréstimos de materiais do centro acadêmico, com prazo automático de 24h, auditoria de histórico, backup diário automático, documentação de engenharia e empacotamento em executável portátil para Windows.',
    },
    /* {
      role: 'Transporte Particular sob Agendamento',
      context: 'Serviço Autônomo',
      period: 'Sob Demanda',
      description:
        'Realização de deslocamentos urbanos e intermunicipais agendados com foco em segurança, pontualidade e planejamento de trajeto.',
    }, */
  ],
};
