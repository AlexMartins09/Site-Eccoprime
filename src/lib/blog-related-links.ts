type RelatedLink = {
  label: string;
  href: string;
  description: string;
};

const CATEGORY_LINKS: Record<string, RelatedLink[]> = {
  Bilinguismo: [
    {
      label: "Educação Infantil",
      href: "/ensino/educacao-infantil",
      description: "Veja como a alfabetização bilíngue começa desde cedo na Eccoprime.",
    },
    {
      label: "Nossa Metodologia",
      href: "/metodologia",
      description: "Conheça o método por trás do ensino bilíngue da escola.",
    },
  ],
  "Educação Cristã": [
    {
      label: "Sobre a Eccoprime",
      href: "/sobre",
      description: "Entenda a missão e os valores cristãos que guiam nossa proposta pedagógica.",
    },
    {
      label: "Diferenciais",
      href: "/diferenciais",
      description: "Veja tudo o que torna a educação cristã da Eccoprime única.",
    },
  ],
  Família: [
    {
      label: "Agende uma visita",
      href: "/contato",
      description: "Converse com nossa equipe e conheça a escola de perto.",
    },
    {
      label: "Ensino",
      href: "/ensino",
      description: "Explore a jornada educacional completa, da Educação Infantil ao Médio.",
    },
  ],
  "Tecnologia na Educação": [
    {
      label: "Diferenciais",
      href: "/diferenciais",
      description: "Programação, robótica e laboratórios integrados ao aprendizado.",
    },
    {
      label: "Ensino Fundamental",
      href: "/ensino/ensino-fundamental",
      description: "Veja como a tecnologia entra em sala de aula nessa etapa.",
    },
  ],
};

const DEFAULT_LINKS: RelatedLink[] = [
  {
    label: "Conheça a Eccoprime",
    href: "/sobre",
    description: "Saiba mais sobre nossa missão, valores e proposta pedagógica.",
  },
  {
    label: "Agende uma visita",
    href: "/contato",
    description: "Venha conhecer nosso campus e conversar com nossa equipe.",
  },
];

export function getRelatedSiteLinks(category: string): RelatedLink[] {
  return CATEGORY_LINKS[category] ?? DEFAULT_LINKS;
}
