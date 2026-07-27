// Conteúdo institucional. Números da seção "stats" são ilustrativos (placeholder)
// até a escola confirmar os dados oficiais atualizados.

export type Differential = {
  icon: string;
  title: string;
  description: string;
};

export const DIFFERENTIALS: Differential[] = [
  {
    icon: "Church",
    title: "Educação Cristã",
    description:
      "Ética, disciplina e cosmovisão bíblica integradas a cada disciplina do currículo.",
  },
  {
    icon: "Languages",
    title: "Ensino Bilíngue",
    description:
      "Parceria com a Abeka: alfabetização e imersão em inglês e português desde cedo.",
  },
  {
    icon: "Cpu",
    title: "Tecnologia & Inovação",
    description:
      "Ferramentas digitais e metodologias modernas integradas ao aprendizado diário.",
  },
  {
    icon: "Code2",
    title: "Programação & Robótica",
    description:
      "Pensamento computacional e criação desde os anos iniciais, preparando para o futuro.",
  },
  {
    icon: "Palette",
    title: "Artes",
    description:
      "Expressão criativa e sensibilidade estética integradas ao desenvolvimento integral.",
  },
  {
    icon: "Trophy",
    title: "Esportes",
    description:
      "Educação física completa: disciplina, trabalho em equipe e saúde em movimento.",
  },
  {
    icon: "FlaskConical",
    title: "Laboratórios",
    description:
      "Espaços equipados para ciência, experimentação e aprendizagem prática.",
  },
  {
    icon: "GraduationCap",
    title: "Professores Qualificados",
    description:
      "Equipe formada, experiente e alinhada aos valores e à excelência acadêmica da escola.",
  },
  {
    icon: "BookOpen",
    title: "Material Internacional",
    description:
      "Currículo americano de referência mundial, alinhado à BNCC nacional.",
  },
];

export type Stat = {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
};

export const STATS: Stat[] = [
  { value: 15, prefix: "+", label: "Anos de história" },
  { value: 500, prefix: "+", label: "Alunos matriculados" },
  { value: 500, prefix: "+", label: "Famílias que confiam" },
  { value: 98, suffix: "%", label: "Satisfação das famílias" },
];

export type ComparisonRow = {
  topic: string;
  others: string;
  eccoprime: string;
};

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    topic: "Formação de caráter",
    others: "Foco apenas no conteúdo curricular",
    eccoprime: "Currículo integrado a uma cosmovisão bíblica sólida",
  },
  {
    topic: "Idiomas",
    others: "Inglês como matéria isolada",
    eccoprime: "Alfabetização bilíngue real, em parceria com a Abeka",
  },
  {
    topic: "Tecnologia",
    others: "Uso pontual de recursos digitais",
    eccoprime: "Programação, robótica e inovação no dia a dia escolar",
  },
  {
    topic: "Estrutura",
    others: "Espaços urbanos limitados",
    eccoprime: "25.000 m² de área verde, laboratórios e espaços de experimentação",
  },
  {
    topic: "Resultados",
    others: "Aprovação isolada de casos pontuais",
    eccoprime: "Histórico consistente de aprovações em concursos concorridos",
  },
];

export type MethodologyStep = {
  step: string;
  title: string;
  description: string;
  icon: string;
};

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    step: "01",
    icon: "SpellCheck2",
    title: "Alfabetização Bilíngue",
    description:
      "Método fônico validado, com imersão simultânea em português e inglês desde a Educação Infantil.",
  },
  {
    step: "02",
    icon: "Repeat",
    title: "Ensino em Espiral",
    description:
      "Os conteúdos são revisitados e aprofundados ano após ano, construindo bases cada vez mais sólidas.",
  },
  {
    step: "03",
    icon: "BrainCircuit",
    title: "Smart Memorization",
    description:
      "Técnicas ativas de memorização que transformam informação em conhecimento duradouro.",
  },
  {
    step: "04",
    icon: "Rocket",
    title: "Projetos Extracurriculares",
    description:
      "Programação, robótica e artes conectadas às competências mais exigidas pelo mercado do futuro.",
  },
  {
    step: "05",
    icon: "HeartHandshake",
    title: "Formação de Caráter",
    description:
      "Ética cristã, disciplina e cosmovisão bíblica presentes em cada etapa da jornada escolar.",
  },
];

export type TeachingLevel = {
  slug: string;
  name: string;
  ageRange: string;
  shortDescription: string;
  heroDescription: string;
  highlights: string[];
  metaTitle: string;
  metaDescription: string;
  image?: string;
  imageFit?: "contain" | "cover";
};

export const TEACHING_LEVELS: TeachingLevel[] = [
  {
    slug: "educacao-infantil",
    name: "Educação Infantil",
    ageRange: "2 a 5 anos",
    shortDescription:
      "O despertar da curiosidade em um ambiente acolhedor, lúdico e bilíngue.",
    heroDescription:
      "Na Educação Infantil da Eccoprime, cada criança é acolhida em um ambiente seguro, afetivo e estimulante, onde o brincar se transforma em aprendizado e os primeiros passos na alfabetização bilíngue ganham vida.",
    highlights: [
      "Alfabetização bilíngue desde cedo (português e inglês)",
      "Rotina lúdica com foco no desenvolvimento socioemocional",
      "Contato diário com a natureza em um campus de 25.000 m²",
      "Formação de valores cristãos desde os primeiros anos",
    ],
    metaTitle:
      "Educação Infantil Bilíngue em Camaragibe/PE | Eccoprime",
    metaDescription:
      "Educação Infantil cristã e bilíngue para crianças de 2 a 5 anos em Camaragibe/PE. Ambiente acolhedor, alfabetização em inglês e português e contato com a natureza.",
    image: "/images/infantil.webp",
    imageFit: "contain",
  },
  {
    slug: "ensino-fundamental",
    name: "Ensino Fundamental",
    ageRange: "1º ao 9º ano",
    shortDescription:
      "Bases acadêmicas sólidas, pensamento crítico e caráter em formação constante.",
    heroDescription:
      "No Ensino Fundamental, os alunos aprofundam a alfabetização bilíngue e constroem uma base acadêmica sólida em matemática, ciências e linguagens, sempre à luz de uma cosmovisão cristã.",
    highlights: [
      "Currículo internacional aliado à BNCC",
      "Programação e robótica integradas ao aprendizado",
      "Ensino em espiral com revisão contínua de conteúdos",
      "Projetos que conectam fé, ciência e vida prática",
    ],
    metaTitle: "Ensino Fundamental Bilíngue em Camaragibe/PE | Eccoprime",
    metaDescription:
      "Ensino Fundamental (1º ao 9º ano) cristão e bilíngue em Camaragibe/PE, com currículo internacional, tecnologia e formação de caráter.",
    image: "/images/fundamental.webp",
    imageFit: "contain",
  },
  {
    slug: "ensino-medio",
    name: "Ensino Médio",
    ageRange: "1ª à 3ª série",
    shortDescription:
      "Preparação de alta performance para os vestibulares mais concorridos e para a vida.",
    heroDescription:
      "O Ensino Médio Prime prepara os alunos para os processos seletivos mais concorridos do país, com excelência acadêmica, domínio bilíngue e uma formação de caráter que os acompanha para toda a vida.",
    highlights: [
      "Histórico consistente de aprovações em colégios militares e técnicos",
      "Preparação intensiva para vestibulares e ENEM",
      "Fluência em inglês com material de referência internacional",
      "Mentoria de carreira e propósito com base em valores cristãos",
    ],
    metaTitle: "Ensino Médio de Excelência em Camaragibe/PE | Eccoprime",
    metaDescription:
      "Ensino Médio bilíngue e de alta performance em Camaragibe/PE. Preparação para vestibulares, colégios militares e uma formação sólida de caráter.",
    image: "/images/medio.jpg",
  },
];

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Gicely",
    role: "Mãe de aluno",
    quote:
      "Eu não consigo imaginar os meus filhos em uma escola que não seja a Eccoprime. Ela fez parte da nossa história no momento mais difícil da nossa vida.",
  },
  {
    name: "André Gustavo e Geilly Carvalho",
    role: "Pais de André, Guilherme e Felipe",
    quote:
      "Acredito em três pilares: família, escola e igreja. Quando encontramos a Eccoprime, vimos que tinha tudo o que a gente queria.",
  },
  {
    name: "Marcos Fenelon",
    role: "Pastor e pai de aluno",
    quote:
      "Eu queria uma escola que ensinasse os mesmos valores que eu já ensinava em casa. Descobrir a Eccoprime foi um momento muito importante na minha vida.",
  },
  {
    name: "Fabiana Thompson",
    role: "Professora e mãe de aluno",
    quote:
      "É muito bom contemplar a criação diariamente, trabalhando os elementos da natureza em sala de aula e contextualizando tudo com a Palavra de Deus.",
  },
  {
    name: "Eduardo e Gabi",
    role: "Pais de alunos",
    quote:
      "Precisamos direcionar o coração dele para Deus. É muito bom poder contar com pessoas que nos ajudam nesse processo.",
  },
  {
    name: "Leonardo Cavalcante",
    role: "Pastor e pai de aluno",
    quote:
      "Procurávamos uma escola que, além do ensino, tivesse uma cosmovisão bíblica e colaborasse com aquilo que plantamos em casa.",
  },
];

export const BLOG_CATEGORIES = [
  "Educação Cristã",
  "Bilinguismo",
  "Família",
  "Tecnologia na Educação",
] as const;

export type GalleryItem = {
  id: string;
  title: string;
  category: string;
  image?: string;
};

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: "campus-1", title: "Área verde do campus", category: "Estrutura", image: "/images/gallery-campus.jpg" },
  { id: "sala-1", title: "Sala de aula bilíngue", category: "Ensino", image: "/images/gallery-sala.jpg" },
  { id: "lab-1", title: "Laboratório de ciências", category: "Tecnologia", image: "/images/gallery-lab.jpg" },
  { id: "robotica-1", title: "Oficina de robótica", category: "Tecnologia", image: "/images/gallery-robotica.jpg" },
  { id: "esporte-1", title: "Quadra poliesportiva", category: "Esportes", image: "/images/gallery-esporte.jpg" },
  { id: "arte-1", title: "Ateliê de artes", category: "Artes", image: "/images/gallery-arte.jpg" },
  { id: "infantil-1", title: "Educação Infantil", category: "Ensino", image: "/images/gallery-infantil.jpg" },
  { id: "horta-1", title: "Horta pedagógica", category: "Estrutura", image: "/images/gallery-horta.jpg" },
  { id: "biblioteca-1", title: "Biblioteca", category: "Estrutura", image: "/images/gallery-biblioteca.jpg" },
];

export type VideoItem = {
  id: string;
  title: string;
  description: string;
  videoSrc?: string;
  youtubeId?: string;
};

export const VIDEOS: VideoItem[] = [
  {
    id: "video-institucional",
    title: "Conheça a Eccoprime",
    description: "Um tour pelo nosso campus e proposta pedagógica.",
    videoSrc: "/videos/hero.mp4",
  },
  {
    id: "video-depoimentos",
    title: "Famílias Eccoprime",
    description: "Pais e alunos contam suas experiências na escola.",
  },
  {
    id: "video-metodologia",
    title: "Nossa metodologia na prática",
    description: "Veja como unimos fé, tecnologia e excelência acadêmica.",
  },
];

export const KNOWLEDGE_PILLARS = [
  {
    title: "História",
    description:
      "Não queremos apenas que os alunos conheçam a história como uma sequência de eventos, mas que reconheçam a mão de Deus conduzindo os homens ao longo das eras.",
  },
  {
    title: "Ciências",
    description:
      "Mais do que ensinar ciências, queremos que os alunos vejam na criação os desígnios de Deus e reconheçam Seus atributos em cada descoberta.",
  },
  {
    title: "Linguagens",
    description:
      "Ao aprender novos idiomas, os alunos reconhecem neles um presente de Deus — uma ferramenta para conhecer Sua Palavra e se relacionar com Ele e com o mundo.",
  },
];

export const CAMPUS_FEATURES = [
  "25.000 m² de área verde preservada",
  "Mini-cidade para aprendizagem lúdica",
  "Horta pedagógica e casa na árvore",
  "Laboratórios de ciências e robótica",
  "Piscina e estrutura esportiva completa",
  "Biblioteca e espaços de leitura",
];

