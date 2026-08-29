// src/data/ecosystems.ts
import { Ecosystem } from '@/types';

export const NORTECH_ECOSYSTEMS: Ecosystem[] = [
  {
    id: 'nortech-software',
    name: 'Nortech Software',
    category: 'specialized-solutions',
    categoryName: 'Engenharia de Software',
    shortDescription: 'Desenvolvimento sob medida de softwares web, mobile e sistemas legados de alta complexidade.',
    fullDescription: 'Unidade responsável pelo ciclo completo de engenharia de software enterprise, arquiteturas distribuídas, microsserviços e integração contínua.',
    iconName: 'Code2',
    href: '/ecossistemas/nortech-software',
    tagline: 'Sistemas Escaláveis & Arquiteturas de Elite',
    features: [
      'Desenvolvimento de Plataformas Web SaaS',
      'Aplicativos Nativos e Cross-Platform (iOS/Android)',
      'Modernização de Sistemas Legados & Refatoração',
      'APIs RESTful e Arquitetura orientada a microsserviços'
    ],
    metrics: [
      { label: 'Modelo de Entrega', value: 'Sprints Ágeis' },
      { label: 'Arquitetura', value: 'Nativa da Nuvem' }
    ],
    isFeatured: true
  },
  {
    id: 'nortech-ai',
    name: 'Nortech AI',
    category: 'ai-data',
    categoryName: 'Inteligência Artificial',
    shortDescription: 'Agentes autônomos, inteligência preditiva e modelos de LLM integrados aos processos de negócios.',
    fullDescription: 'Soluções avançadas em Machine Learning, visão computacional e agentes conversacionais corporativos treinados em dados privados.',
    iconName: 'BrainCircuit',
    href: '/nortech-ai',
    tagline: 'Automação Inteligente Corporativa',
    features: [
      'Agentes Virtuais e Chatbots com RAG Corporativo',
      'Modelos Preditivos de Demanda e Análise de Risco',
      'Visão Computacional e Controle de Qualidade',
      'Fine-tuning de Modelos de Linguagem Privados'
    ],
    metrics: [
      { label: 'Privacidade', value: 'Dados Criptografados' },
      { label: 'Integração', value: 'APIs & RAG' }
    ],
    isFeatured: true
  },
  {
    id: 'nortech-green-tech',
    name: 'Nortech Green Tech',
    category: 'industry-agro',
    categoryName: 'Sustentabilidade & ESG',
    shortDescription: 'Monitoramento de eficiência energética, telemetria ambiental e rastreabilidade de consumo.',
    fullDescription: 'Tecnologia voltada para a eficiência energética e acompanhamento automatizado de diretrizes ESG para indústrias e empresas.',
    iconName: 'Leaf',
    href: '/green-tech',
    tagline: 'Tecnologia Sustentável e Eficiência Energética',
    features: [
      'Plataforma de Gestão de Emissões e Consumo',
      'Telemetria IoT para Consumo Energético Predial e Industrial',
      'Relatórios e Indicadores Ambientais',
      'Monitoramento Contínuo de Recursos'
    ],
    metrics: [
      { label: 'Foco', value: 'Eficiência Energética' },
      { label: 'Tecnologia', value: 'IoT & Telemetria' }
    ],
    isFeatured: true
  },
  {
    id: 'nortech-accessibility',
    name: 'Nortech Accessibility',
    category: 'specialized-solutions',
    categoryName: 'Acessibilidade Digital',
    shortDescription: 'Inclusão digital e conformidade com diretrizes WCAG 2.2 e Lei Brasileira de Inclusão.',
    fullDescription: 'Serviços de auditoria, adaptação de leitores de tela, navegação assistida e conformidade de portais e plataformas digitais.',
    iconName: 'Accessibility',
    href: '/nortech-accessibility',
    tagline: 'Experiências Digitais Sem Barreiras para Todos',
    features: [
      'Auditoria de Acessibilidade Digital (WCAG 2.2)',
      'Assistência de Tradução em Libras e Leitura de Tela',
      'Navegação por Voz e Teclado Otimizada',
      'Certificação e Adaptação de Portais Web'
    ],
    metrics: [
      { label: 'Diretriz', value: 'WCAG 2.2 AAA' },
      { label: 'Conformidade', value: 'Lei de Inclusão' }
    ],
    isFeatured: true
  },
  {
    id: 'nortech-games',
    name: 'Nortech Games',
    category: 'specialized-solutions',
    categoryName: 'Gamificação & Imersão',
    shortDescription: 'Gamificação corporativa, treinamentos imersivos, simulações virtuais e advergames.',
    fullDescription: 'Engajamento de colaboradores e clientes através de mecânicas de jogos, ambientes interativos e treinamentos industriais imersivos.',
    iconName: 'Gamepad2',
    href: '/nortech-games',
    tagline: 'Gamificação Estratégica e Ambientes Imersivos',
    features: [
      'Simuladores Imersivos de Treinamento Técnico',
      'Sistemas de Gamificação de Metas',
      'Desenvolvimento de Ambientes Interativos de Marca',
      'Mecânicas de Recompensa Corporativa'
    ],
    metrics: [
      { label: 'Aplicação', value: 'Treinamento Imersivo' },
      { label: 'Formato', value: '3D & Interativo' }
    ],
    isFeatured: true
  },
  {
    id: 'nortech-network',
    name: 'Nortech Network',
    category: 'infra-cloud',
    categoryName: 'Infraestrutura de TI & Redes',
    shortDescription: 'Cabeamento estruturado, telefonia IP, servidores, virtualização, suporte presencial/remoto e infraestrutura.',
    fullDescription: 'Arquitetura de rede corporativa de alta performance, projeto e certificação de cabeamento Cat6A/Fibra, PABX IP, suporte N1/N2/N3 e NOC 24/7.',
    iconName: 'Network',
    href: '/nortech-network',
    tagline: 'Conectividade Crítica, Suporte 24/7 & Infraestrutura Resiliente',
    features: [
      'Cabeamento Estruturado e Fibra Óptica Certificada',
      'Projetos de Redes Corporativas (LAN/WAN/Wi-Fi 6E)',
      'Virtualização de Servidores (VMware, Proxmox, Hyper-V)',
      'Suporte Técnico Presencial, Remoto e Monitoramento NOC 24/7',
      'Telefonia IP Corporativa (PABX Cloud & Voip)',
      'Administração de Data Centers e Equipamentos de Borda'
    ],
    metrics: [
      { label: 'Monitoramento', value: 'NOC 24/7 Ativo' },
      { label: 'Suporte', value: 'Presencial & Remoto' }
    ],
    isFeatured: true
  },
  {
    id: 'nortech-cyber-security',
    name: 'Nortech Cyber Security',
    category: 'infra-cloud',
    categoryName: 'Segurança da Informação',
    shortDescription: 'Proteção perimetral, Pentest, SIEM, conformidade LGPD e resposta contínua a incidentes cibernéticos.',
    fullDescription: 'Blindagem de ativos digitais, monitoramento SOC 24/7, testes de invasão e governança de segurança da informação para empresas.',
    iconName: 'ShieldCheck',
    href: '/nortech-security',
    tagline: 'Segurança Ofensiva e Defensiva Corporativa',
    features: [
      'Pentest & Testes de Invasão de Redes',
      'Monitoramento de Segurança (SOC 24/7)',
      'Gestão de Identidade e Acesso Zero Trust (IAM)',
      'Conformidade LGPD e Governança da Informação'
    ],
    metrics: [
      { label: 'Abordagem', value: 'Zero Trust' },
      { label: 'Conformidade', value: 'LGPD & ISO 27001' }
    ],
    isFeatured: true
  },
  {
    id: 'nortech-cloud',
    name: 'Nortech Cloud',
    category: 'infra-cloud',
    categoryName: 'Computação em Nuvem',
    shortDescription: 'Migração de sistemas, arquitetura multicloud (AWS, Azure, GCP), FinOps e ambientes híbridos.',
    fullDescription: 'Estratégia de modernização em nuvem, otimização contínua de custos FinOps e implementação de ambientes elásticos e seguros.',
    iconName: 'Cloud',
    href: '/nortech-cloud',
    tagline: 'Orquestração Multicloud & Otimização FinOps',
    features: [
      'Migração Cloud Lift-and-Shift e Re-architecting',
      'Arquiteturas Híbridas e Multicloud (AWS / GCP / Azure)',
      'FinOps e Governança de Custos Computacionais',
      'Disaster Recovery em Nuvem e Backup Criptografado'
    ],
    metrics: [
      { label: 'Plataformas', value: 'AWS / GCP / Azure' }
    ]
  },
  {
    id: 'nortech-data-analytics',
    name: 'Nortech Data Analytics',
    category: 'ai-data',
    categoryName: 'Dados & BI',
    shortDescription: 'Engenharia de dados, Data Warehousing, pipelines em tempo real e dashboards executivos.',
    fullDescription: 'Transformação de dados brutos em decisões estratégicas através de arquiteturas modernas de Data Lakehouse e BI em tempo real.',
    iconName: 'BarChart3',
    href: '/nortech-data-analytics',
    tagline: 'Cultura Data-Driven & Engenharia de Dados',
    features: [
      'Construção de Data Lakehouses e Data Warehouses',
      'ETL/ELT Pipelining de Altíssima Velocidade',
      'Dashboards Executivos e KPIs em Tempo Real',
      'Governança e Qualidade de Dados Corporativos'
    ],
    metrics: [
      { label: 'Entregáveis', value: 'Dashboards & Pipelines' }
    ]
  },
  {
    id: 'nortech-labs',
    name: 'Nortech Labs',
    category: 'specialized-solutions',
    categoryName: 'Pesquisa & Inovação',
    shortDescription: 'Pesquisa e desenvolvimento de tecnologias emergentes, provas de conceito (PoC) e novos protótipos.',
    fullDescription: 'Braço de P&D focado em testar e validar tecnologias antes que se tornem padrão de mercado.',
    iconName: 'FlaskConical',
    href: '/nortech-lab',
    tagline: 'Pesquisa Aplicada & Provas de Conceito',
    features: [
      'Desenvolvimento Acelerado de Provas de Conceito (PoCs)',
      'Validação de Novas Ferramentas Tecnológicas',
      'Prototipação Experimental',
      'Benchmarking Tecnológico'
    ]
  },
  {
    id: 'nortech-academy',
    name: 'Nortech Academy',
    category: 'specialized-solutions',
    categoryName: 'Capacitação & Educação',
    shortDescription: 'Treinamentos executivos, reskilling de equipes de tecnologia e formação em arquitetura de software.',
    fullDescription: 'Programas corporativos de qualificação em DevOps, Cloud, Inteligência Artificial e Boas Práticas de Engenharia.',
    iconName: 'GraduationCap',
    href: '/ecossistemas/nortech-academy',
    tagline: 'Capacitação Técnica & Treinamentos Corporativos',
    features: [
      'Imersões In-Company em DevOps & Cloud',
      'Workshops de Inteligência Artificial Aplicada',
      'Capacitação Executiva para Lideranças de Tecnologia',
      'Formação Interna em Segurança e Boas Práticas'
    ]
  },
  {
    id: 'nortech-design-studio',
    name: 'Nortech Design Studio',
    category: 'specialized-solutions',
    categoryName: 'Design & UX/UI',
    shortDescription: 'Design de produtos digitais, Design Systems corporativos, pesquisa com usuários e testes de usabilidade.',
    fullDescription: 'Criação de interfaces elegantes, funcionais e focadas na melhor experiência de utilização profissional.',
    iconName: 'Palette',
    href: '/ecossistemas/nortech-design-studio',
    tagline: 'Interfaces de Alta Performance & Design Systems',
    features: [
      'Construção de Design Systems Escaláveis',
      'Pesquisa UX, Mapeamento de Jornada e Personas',
      'Prototipação de Alta Fidelidade',
      'Testes de Usabilidade e Otimização'
    ]
  },
  {
    id: 'nortech-health-tech',
    name: 'Nortech Health Tech',
    category: 'industry-agro',
    categoryName: 'Saúde & Biotecnologia',
    shortDescription: 'Sistemas para área da saúde, prontuários, telemedicina segura e integração de dados médicos.',
    fullDescription: 'Soluções tecnológicas para clínicas, hospitais e operadoras de saúde com estrita proteção de dados médicos.',
    iconName: 'Stethoscope',
    href: '/ecossistemas/nortech-health-tech',
    tagline: 'Tecnologia em Saúde com Proteção de Dados',
    features: [
      'Plataformas de Telemedicina e Atendimento',
      'Integração de Equipamentos e Sistemas de Saúde',
      'Automação de Triagem e Prontuários',
      'Conformidade com LGPD da Saúde'
    ]
  },
  {
    id: 'nortech-agro-tech',
    name: 'Nortech Agro Tech',
    category: 'industry-agro',
    categoryName: 'Agronegócio Inteligente',
    shortDescription: 'Telemetria de maquinário agrícola, sensores IoT de solo, imagens e gestão de safras.',
    fullDescription: 'Digitalização no campo: conectividade em áreas remotas, monitoramento de lavouras e automação da cadeia agro.',
    iconName: 'Tractor',
    href: '/ecossistemas/nortech-agro-tech',
    tagline: 'Inteligência no Campo & Gestão Agro',
    features: [
      'Telemetria de Máquinas e Equipamentos',
      'Análise de Dados de Solo e Clima',
      'Conectividade Rural Privada (LoRaWAN / 4G)',
      'Rastreamento e Logística Agro'
    ]
  },
  {
    id: 'nortech-industry',
    name: 'Nortech Industry 4.0',
    category: 'industry-agro',
    categoryName: 'Indústria 4.0 & Automação',
    shortDescription: 'Digital Twin, manutenção preditiva, sensores IIoT e integração com sistemas de fábrica.',
    fullDescription: 'Transformação digital de linhas de produção industrial, reduzindo paradas não planejadas e maximizando eficiência.',
    iconName: 'Factory',
    href: '/ecossistemas/nortech-industry-4-0',
    tagline: 'Fábricas Conectadas & Automação Industrial',
    features: [
      'Implementação de Digital Twins (Gêmeos Digitais)',
      'Coleta de Dados Industriais IIoT',
      'Manutenção Preditiva baseada em Sensores',
      'Rastreamento de Processos de Montagem'
    ]
  },
  {
    id: 'nortech-smart-cities',
    name: 'Nortech Smart Cities',
    category: 'industry-agro',
    categoryName: 'Cidades Inteligentes',
    shortDescription: 'Tele-gestão urbana, sensores de iluminação, mobilidade e portais de atendimento ao cidadão.',
    fullDescription: 'Tecnologias para a gestão pública sustentável, integrando sensores urbanos, controle de trânsito e segurança.',
    iconName: 'Building2',
    href: '/ecossistemas/nortech-smart-cities',
    tagline: 'Cidades Eficientes, Conectadas e Sustentáveis',
    features: [
      'Tele-gestão de Iluminação Pública',
      'Sistemas de Monitoramento de Tráfego',
      'Portais do Cidadão e Governo Digital',
      'Central de Comando Urbano Integrado'
    ]
  },
  {
    id: 'nortech-innovation-hub',
    name: 'Nortech Innovation Hub',
    category: 'specialized-solutions',
    categoryName: 'Hub de Inovação Aberta',
    shortDescription: 'Conexão entre empresas e ecossistemas de inovação, hackathons e projetos colaborativos.',
    fullDescription: 'Desenvolvimento corporativo de novos modelos de negócios através de programas de inovação aberta e co-criação.',
    iconName: 'Rocket',
    href: '/ecossistemas/nortech-innovation-hub',
    tagline: 'Aceleração de Inovação Corporativa & Co-criação',
    features: [
      'Programas de Inovação Aberta',
      'Organização de Hackathons Corporativos',
      'Venture Building & Novas Spin-Offs',
      'Mapeamento de Tendências Tecnológicas'
    ]
  }
];

export const NORTECH_CATEGORIES = [
  { id: 'all', label: 'Todos os Ecossistemas' },
  { id: 'infra-cloud', label: 'Infraestrutura, Redes & Cloud' },
  { id: 'ai-data', label: 'Inteligência Artificial & Dados' },
  { id: 'industry-agro', label: 'Indústria, Agro & Cidades' },
  { id: 'specialized-solutions', label: 'Engenharia & Soluções Especiais' }
];
