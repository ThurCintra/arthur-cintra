// Projetos em destaque (linhas grandes + diálogo de detalhes) e outros projetos (lista).
// `kind` é a "classe" mostrada na aba da moldura, no estilo de um detector de objetos.
export const featuredProjects = [
  {
    slug: 'pc-sentinel',
    title: 'PC Sentinel',
    kind: { pt: 'app desktop', en: 'desktop app' },
    // Capa na lista: logo no centro. O print (image) continua no diálogo de detalhes.
    cover: { name: 'PC Sentinel', logo: 'projects/logos/pc-sentinel.svg', width: 784, height: 916, accent: '#60cdff' },
    image: 'projects/pc-sentinel.webp',
    imageSmall: 'projects/pc-sentinel-640.webp',
    imageMedium: 'projects/pc-sentinel-960.webp',
    imageAlt: {
      pt: 'Tela "Visão geral" do PC Sentinel com temperatura e uso de CPU, GPU, memória, rede, núcleos e discos',
      en: 'PC Sentinel "Overview" screen with CPU, GPU, memory, network, core and disk temperature and usage',
    },
    video: {
      src: 'projects/pc-sentinel-demo.mp4',
      poster: 'projects/pc-sentinel-demo-poster.webp',
      label: {
        pt: 'Vídeo de demonstração do PC Sentinel passando pelas telas Visão geral, Pit Wall, Histórico, Processos, Controles, Hardware e Celular',
        en: 'PC Sentinel demo video going through the Overview, Pit Wall, History, Processes, Controls, Hardware and Phone screens',
      },
    },
    team: 1,
    summary: {
      pt: 'Monitor de hardware para Windows: temperatura e uso de CPU, GPU, RAM, discos e rede em tempo real, com alertas de aquecimento e acesso pelo celular via QR Code.',
      en: 'Hardware monitor for Windows: real-time CPU, GPU, RAM, disk and network temperature and usage, with overheating alerts and phone access via QR Code.',
    },
    highlights: {
      pt: [
        'Leitura dos sensores por uma ponte em C#/.NET com o LibreHardwareMonitor. Sem sensor disponível, o app mostra "Sem sensor" em vez de inventar valores.',
        'Alertas de temperatura com notificação do Windows, aviso no app e vibração no celular quando CPU ou GPU passam do limite configurado.',
        'Acesso pelo celular na mesma rede Wi-Fi via QR Code com código de pareamento, sem instalar nada.',
        'Histórico de temperatura e uso (2, 5 ou 15 minutos), lista de processos, controles de mídia, Modo Boost e modo compacto.',
        'Instalador para Windows, atualização automática pelas releases do GitHub, testes com Vitest e CI/CD no GitHub Actions.',
        'Em andamento: painel em nuvem multiusuário (Next.js, Socket.IO e PostgreSQL) para acompanhar vários PCs de qualquer rede.',
      ],
      en: [
        'Sensor readings through a C#/.NET bridge built on LibreHardwareMonitor. When a sensor is not available, the app shows "No sensor" instead of guessing.',
        'Temperature alerts with a Windows notification, in-app warning and phone vibration when the CPU or GPU goes above the configured limit.',
        'Phone access on the same Wi-Fi network via QR Code with a pairing code, nothing to install.',
        'Temperature and usage history (2, 5 or 15 minutes), process list, media controls, Boost Mode and compact mode.',
        'Windows installer, auto-update from GitHub releases, Vitest tests and CI/CD on GitHub Actions.',
        'In progress: multi-user cloud dashboard (Next.js, Socket.IO and PostgreSQL) to monitor several PCs from any network.',
      ],
    },
    role: {
      pt: 'Projeto individual: interface, processo principal do Electron, ponte de sensores em C#, servidor para o celular, testes, instalador e pipeline de release.',
      en: 'Solo project: UI, Electron main process, C# sensor bridge, phone server, tests, installer and release pipeline.',
    },
    stack: ['Electron', 'React', 'C# / .NET', 'Node.js', 'WebSocket', 'Vitest', 'GitHub Actions'],
    links: [
      { type: 'github', url: 'https://github.com/ThurCintra/pc_tensor' },
      { type: 'releases', url: 'https://github.com/ThurCintra/pc_tensor/releases/latest' },
    ],
  },
  {
    slug: 'verde',
    title: 'V.E.R.D.E.',
    kind: { pt: 'visão computacional', en: 'computer vision' },
    // Capa na lista: logo no centro. O print (image) continua no diálogo de detalhes.
    cover: { name: 'V.E.R.D.E.', logo: 'projects/logos/verde.svg', width: 62, height: 42, accent: '#3ddb6a' },
    image: 'projects/verde.webp',
    imageSmall: 'projects/verde-640.webp',
    imageMedium: 'projects/verde-960.webp',
    imageAlt: {
      pt: 'V.E.R.D.E. analisando a foto de exemplo: 3 itens marcados na foto e separados nas lixeiras da coleta seletiva, com aviso do item de que ele não tem certeza',
      en: 'V.E.R.D.E. analysing the sample photo: 3 items marked on the photo and sorted into the selective collection bins, with a warning for the item it is unsure about',
    },
    video: {
      src: 'projects/verde-demo.mp4',
      poster: 'projects/verde-demo-poster.webp',
      label: {
        pt: 'Vídeo de demonstração do V.E.R.D.E.: análise da foto de exemplo, itens separados por lixeira, busca em Onde jogar? e a tela de Impacto',
        en: 'V.E.R.D.E. demo video: sample photo analysis, items sorted by bin, a search in Where to throw it? and the Impact screen',
      },
    },
    team: 1,
    summary: {
      pt: 'Detector de resíduos recicláveis com visão computacional: classifica itens nas 5 categorias da coleta seletiva, conta cada item em vídeo, guarda o histórico e calcula o impacto ambiental.',
      en: 'Recyclable waste detector using computer vision: classifies items into the 5 Brazilian selective collection categories, counts each item in video, keeps a history and calculates environmental impact.',
    },
    highlights: {
      pt: [
        'Motor em 3 estágios: detecção com YOLOv8, classificador de textura do material e estabilização em vídeo com rastreamento (ByteTrack), para contar cada item uma vez só.',
        'Cores das 5 lixeiras seguindo a resolução CONAMA 275/2001: plástico, papel, metal, vidro e orgânico/rejeito.',
        'Histórico em SQLite, cálculo de CO₂ evitado, energia economizada e água poupada, e exportação em CSV e PDF.',
        'Site em Next.js e API REST em FastAPI, que também rodam juntos em Docker.',
        'Instalador para Windows que não precisa de administrador, gerado e testado automaticamente no GitHub Actions.',
        'Deep Scan opcional com Gemini para casos duvidosos, e correções do usuário que re-treinam o classificador.',
      ],
      en: [
        '3-stage engine: YOLOv8 detection, a material texture classifier and video stabilization with tracking (ByteTrack), so each item is counted only once.',
        'Bin colors follow the Brazilian CONAMA 275/2001 standard: plastic, paper, metal, glass and organic/landfill.',
        'SQLite history, calculation of avoided CO₂, saved energy and saved water, plus CSV and PDF export.',
        'Next.js website and FastAPI REST API, which can also run together in Docker.',
        'Windows installer that does not require admin rights, built and tested automatically on GitHub Actions.',
        'Optional Deep Scan with Gemini for uncertain cases, and user corrections that retrain the classifier.',
      ],
    },
    role: {
      pt: 'Projeto individual: modelos e pipeline de visão computacional, site, API, banco de dados, testes e empacotamento.',
      en: 'Solo project: computer vision models and pipeline, website, API, database, tests and packaging.',
    },
    stack: ['Python', 'YOLOv8', 'PyTorch', 'FastAPI', 'Next.js', 'SQLite', 'Docker', 'GitHub Actions'],
    links: [
      { type: 'github', url: 'https://github.com/ThurCintra/V.E.R.D.E' },
      { type: 'releases', url: 'https://github.com/ThurCintra/V.E.R.D.E/releases/latest' },
    ],
  },
  {
    slug: 'carometro',
    title: 'Carômetro (SIGO)',
    kind: { pt: 'sistema web e mobile', en: 'web and mobile system' },
    // Capa na lista: logo no centro. O print (image) continua no diálogo de detalhes.
    cover: { name: 'SIGO', logo: 'projects/logos/sigo.svg', width: 163, height: 189, accent: '#3b6fd8' },
    image: 'projects/carometro.webp',
    imageSmall: 'projects/carometro-640.webp',
    imageMedium: 'projects/carometro-960.webp',
    imageAlt: {
      pt: 'Tela inicial do painel web do SIGO com atalhos para editar e criar turmas e as últimas ocorrências e registros (dados de exemplo)',
      en: 'SIGO web panel home screen with shortcuts to edit and create classes and the latest incidents and records (sample data)',
    },
    video: {
      src: 'projects/carometro-demo.mp4',
      poster: 'projects/carometro-demo-poster.webp',
      label: {
        pt: 'Vídeo de demonstração do painel web do SIGO com dados de exemplo: lista de turmas, alunos da turma, ficha do aluno e registro de uma ocorrência',
        en: 'SIGO web panel demo video with sample data: class list, students in a class, student profile and registering an incident',
      },
    },
    team: 4,
    summary: {
      pt: 'Sistema do SENAI para gestão de turmas, alunos e ocorrências, com API, painel web, app mobile e importação de turmas e alunos do Google Classroom.',
      en: 'SENAI system to manage classes, students and incidents, with an API, web panel, mobile app and class/student import from Google Classroom.',
    },
    highlights: {
      pt: [
        'API REST em Node.js/Express com MySQL, migrações e seeds com Knex, autenticação JWT, rotas só para administrador e limite de tentativas de login.',
        'Procedures, views e trigger no MySQL: registro de ocorrência com log e bloqueio de ocorrência para aluno inativo.',
        'Integração com o Google Classroom via OAuth do Google para trazer turmas e alunos.',
        'Upload de foto dos alunos, painel web em React e app em React Native.',
      ],
      en: [
        'Node.js/Express REST API with MySQL, Knex migrations and seeds, JWT auth, admin-only routes and login rate limiting.',
        'MySQL procedures, views and a trigger: incident registration with a log, and blocking incidents for inactive students.',
        'Google Classroom integration through Google OAuth to import classes and students.',
        'Student photo upload, React web panel and React Native app.',
      ],
    },
    role: {
      pt: 'Equipe de 4 pessoas. Minha parte: banco de dados (procedures, views e joins), verificação com JWT, telas do app mobile e telas de edição de turmas no painel web.',
      en: 'Team of 4. My part: database (procedures, views and joins), JWT verification, mobile app screens and class editing screens in the web panel.',
    },
    stack: ['Node.js', 'Express', 'MySQL', 'JWT', 'React', 'React Native', 'Docker'],
    links: [{ type: 'github', url: 'https://github.com/kauanbgs/carometro' }],
  },
  {
    slug: 'osiris',
    title: 'Osíris',
    kind: { pt: 'plataforma de IA', en: 'AI platform' },
    // Capa na lista: logo no centro. O print (image) continua no diálogo de detalhes.
    cover: { name: 'Osíris', logo: 'projects/logos/osiris.svg', width: 1004, height: 1439, accent: '#8b5cf6' },
    image: 'projects/osiris.webp',
    imageSmall: 'projects/osiris-640.webp',
    imageMedium: 'projects/osiris-960.webp',
    imageAlt: {
      pt: 'Editor de workflows do Osíris: um arquivo ligado ao agente Pesquisador, que passa a tarefa ao agente Redator, e uma nota adesiva',
      en: 'Osíris workflow editor: a file linked to the Researcher agent, which hands the task to the Writer agent, and a sticky note',
    },
    video: {
      src: 'projects/osiris-demo.mp4',
      poster: 'projects/osiris-demo-poster.webp',
      label: {
        pt: 'Vídeo de demonstração da versão web do Osíris passando pelas telas Home, Workflow, Modelos, Navegador, Terminal e Configurações',
        en: 'Osíris web version demo video going through the Home, Workflow, Models, Browser, Terminal and Settings screens',
      },
    },
    status: { pt: 'Em finalização', en: 'Wrapping up' },
    team: 6,
    summary: {
      pt: 'Plataforma de gerenciamento de IA que reúne chat, modelos locais, agentes personalizados e workflows visuais, com versões web, desktop e mobile.',
      en: 'AI management platform that brings together chat, local models, custom agents and visual workflows, with web, desktop and mobile versions.',
    },
    highlights: {
      pt: [
        'Chat com IA, modelos locais com Llama.cpp (GGUF), agentes personalizados e workflows visuais com React Flow.',
        'Front-end web em React, Tailwind e Vite, também empacotado como app desktop com Electron.',
        'App mobile em React Native com Expo, conectado ao desktop.',
        'API em Node.js/Express com MySQL.',
      ],
      en: [
        'AI chat, local models with Llama.cpp (GGUF), custom agents and visual workflows with React Flow.',
        'Web front-end in React, Tailwind and Vite, also packaged as a desktop app with Electron.',
        'Mobile app in React Native with Expo, connected to the desktop.',
        'Node.js/Express API with MySQL.',
      ],
    },
    role: {
      pt: 'Equipe de 6 pessoas. Fiquei principalmente com o app mobile: chat com histórico, terminal que executa comandos no desktop conectado, sincronização de tema com o desktop, anexos de arquivos e leitura das respostas em voz.',
      en: 'Team of 6. I mainly worked on the mobile app: chat with history, a terminal that runs commands on the connected desktop, theme sync with the desktop, file attachments and text-to-speech for replies.',
    },
    stack: ['React', 'React Native', 'Expo', 'Electron', 'Node.js', 'MySQL', 'Llama.cpp'],
    links: [{ type: 'github', url: 'https://github.com/kauanbgs/osiris' }],
  },
]

export const otherProjects = [
  {
    title: { pt: 'Rendr', en: 'Rendr' },
    description: {
      pt: 'Site que ensina a investir no Brasil: 15 investimentos explicados, simuladores com rendimento real e ferramentas como "Isso é golpe?", com dados oficiais do Banco Central, da B3 e do FGC.',
      en: 'A website that teaches investing in Brazil: 15 investments explained, simulators with real returns and tools such as a scam checklist, using official data from the Central Bank, B3 and FGC.',
    },
    stack: ['Astro', 'TypeScript', 'Vitest'],
    links: [
      { type: 'github', url: 'https://github.com/ThurCintra/Rendr' },
      { type: 'demo', url: 'https://rendr-dusky.vercel.app' },
    ],
  },
  {
    title: { pt: 'BemGasto', en: 'BemGasto' },
    description: {
      pt: 'Monitor de preços que avisa quando um produto chega ao preço da meta. Lê o preço pelos dados estruturados da página (JSON-LD), respeita o robots.txt e protege a coleta contra SSRF.',
      en: 'Price tracker that alerts you when a product reaches your target price. It reads prices from the page structured data (JSON-LD), respects robots.txt and guards the scraper against SSRF.',
    },
    stack: ['TypeScript', 'React', 'Hono', 'Drizzle ORM', 'PostgreSQL', 'Vitest'],
    links: [{ type: 'github', url: 'https://github.com/ThurCintra/BemGasto' }],
  },
  {
    title: { pt: 'API de eventos e ingressos', en: 'Events and tickets API' },
    description: {
      pt: 'API REST para eventos, organizadores, ingressos e compras, com JWT, senhas com bcrypt, validação de CPF, upload de arquivos, Docker Compose e testes unitários e de integração.',
      en: 'REST API for events, organizers, tickets and purchases, with JWT, bcrypt passwords, CPF validation, file upload, Docker Compose and unit and integration tests.',
    },
    stack: ['Node.js', 'Express', 'MySQL', 'JWT', 'Docker'],
    links: [{ type: 'gitlab', url: 'https://gitlab.com/ThurCintra/api-tsof' }],
  },
  {
    title: { pt: 'Monitor de temperatura IoT', en: 'IoT temperature monitor' },
    description: {
      pt: 'Uma ESP32 lê a temperatura e publica na Adafruit IO só quando a leitura muda; outra ESP32 recebe pelo feed, e um app em React Native mostra a última leitura.',
      en: 'One ESP32 reads the temperature and publishes it to Adafruit IO only when the reading changes; another ESP32 receives it from the feed, and a React Native app shows the latest reading.',
    },
    stack: ['C++', 'ESP32', 'PlatformIO', 'Adafruit IO', 'React Native'],
    links: [
      { type: 'gitlab', url: 'https://gitlab.com/ThurCintra/temperatura_servidor', label: 'ESP32' },
      { type: 'gitlab', url: 'https://gitlab.com/ThurCintra/temperatura_mobile', label: 'App' },
    ],
  },
  {
    title: { pt: 'Sistema de alarme IoT', en: 'IoT alarm system' },
    description: {
      pt: 'Alarme com ESP32, sensor ultrassônico, buzzer, LED e botão físico, integrado à Adafruit IO.',
      en: 'Alarm with an ESP32, ultrasonic sensor, buzzer, LED and physical button, integrated with Adafruit IO.',
    },
    stack: ['C++', 'ESP32', 'PlatformIO', 'Adafruit IO'],
    links: [{ type: 'gitlab', url: 'https://gitlab.com/ThurCintra/sistema_alarme_bot' }],
  },
  {
    title: { pt: 'Basquete Inclusivo', en: 'Inclusive Basketball' },
    description: {
      pt: 'Site educativo sobre basquete com painel de acessibilidade: ajuste de fonte, controles de contraste e leitura do texto em voz alta.',
      en: 'Educational basketball website with an accessibility panel: font size, contrast controls and text read aloud.',
    },
    stack: ['React', 'Vite', 'React Router'],
    links: [
      { type: 'github', url: 'https://github.com/ThurCintra/basqueteinclusivo' },
      { type: 'demo', url: 'https://basqueteinclusivo.vercel.app' },
    ],
  },
]
