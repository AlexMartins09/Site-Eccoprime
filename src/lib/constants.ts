export const SITE = {
  name: "Eccoprime",
  fullName: "Eccoprime International Christian School",
  tagline: "Formando líderes para transformar o mundo.",
  description:
    "Escola cristã, bilíngue e internacional em Camaragibe/PE. Educação de excelência, tecnologia e formação de caráter desde a Educação Infantil até o Ensino Médio.",
  url: "https://www.eccoprime.com.br",
  phone: "(81) 93459-4340",
  phoneHref: "tel:+5581934594340",
  whatsapp: "(81) 99248-8265",
  whatsappNumber: "5581992488265",
  whatsappHref: "https://wa.me/5581992488265",
  whatsappMessage:
    "Olá! Gostaria de agendar uma visita e saber mais sobre as matrículas na Eccoprime.",
  email: "secretaria@adm.eccoprime.com.br",
  address: {
    street: "Estrada de Aldeia, Km 5,5 (PE-027)",
    district: "Aldeia",
    city: "Camaragibe",
    state: "PE",
    full: "Estrada de Aldeia, Km 5,5 (PE-027) - Aldeia, Camaragibe/PE",
  },
  mapEmbedUrl:
    "https://www.google.com/maps?q=" +
    encodeURIComponent(
      "Eccoprime International Christian School, Estrada de Aldeia, Km 5,5, PE-027, Aldeia, Camaragibe - PE"
    ) +
    "&output=embed",
  social: {
    instagram: "https://www.instagram.com/eccoprime",
    facebook: "https://www.facebook.com/eccoprime",
    youtube: "https://www.youtube.com/@eccoprime",
  },
} as const;

export function whatsappHrefWithMessage(message?: string) {
  const text = encodeURIComponent(message ?? SITE.whatsappMessage);
  return `https://wa.me/${SITE.whatsappNumber}?text=${text}`;
}

export type NavLink = {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Sobre", href: "/sobre" },
  {
    label: "Ensino",
    href: "/ensino",
    children: [
      {
        label: "Educação Infantil",
        href: "/ensino/educacao-infantil",
        description: "De 2 a 5 anos - o despertar da curiosidade",
      },
      {
        label: "Ensino Fundamental",
        href: "/ensino/ensino-fundamental",
        description: "Do 1º ao 9º ano - bases sólidas para a vida",
      },
      {
        label: "Ensino Médio",
        href: "/ensino/ensino-medio",
        description: "1ª à 3ª série - preparação de alta performance",
      },
    ],
  },
  { label: "Metodologia", href: "/metodologia" },
  { label: "Diferenciais", href: "/diferenciais" },
  { label: "Blog", href: "/blog" },
  { label: "Contato", href: "/contato" },
];

export const CTA_AGENDAR_VISITA = "/contato#agendar-visita";

// Vídeo local (self-hosted) do Hero. Tem prioridade sobre o YouTube: mais rápido,
// sem legendas/marca do player e com autoplay nativo.
export const HERO_VIDEO_SRC: string | null = "/videos/hero.mp4";

// Fallback: usado apenas se HERO_VIDEO_SRC for null (ex.: "dQw4w9WgXcQ" a partir de
// https://youtube.com/watch?v=dQw4w9WgXcQ).
export const HERO_YOUTUBE_ID: string | null = "v1a_owMd6Is";
