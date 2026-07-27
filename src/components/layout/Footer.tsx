import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";
import { InstagramIcon, FacebookIcon, YoutubeIcon } from "@/components/icons/SocialIcons";
import { SITE, NAV_LINKS } from "@/lib/constants";
import { TEACHING_LEVELS } from "@/lib/content";
import Container from "@/components/ui/Container";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary-950 text-cream-100">
      <Container className="grid gap-12 py-16 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
        <div className="flex flex-col items-start gap-5">
          <Image
            src="/eccoprime-logo.png"
            alt={SITE.fullName}
            width={207}
            height={61}
            className="h-10 w-auto shrink-0 self-start sm:h-11"
          />
          <p className="max-w-xs text-sm leading-relaxed text-cream-100/70">
            {SITE.description}
          </p>
          <div className="flex gap-3">
            <a
              href={SITE.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Eccoprime no Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-100/15 transition-colors hover:border-gold-500 hover:text-gold-500"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={SITE.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Eccoprime no Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-100/15 transition-colors hover:border-gold-500 hover:text-gold-500"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a
              href={SITE.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Eccoprime no YouTube"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-100/15 transition-colors hover:border-gold-500 hover:text-gold-500"
            >
              <YoutubeIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold tracking-wide text-gold-400 uppercase">
            Navegação
          </h3>
          <ul className="flex flex-col gap-3 text-sm text-cream-100/75">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-cream-50">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold tracking-wide text-gold-400 uppercase">
            Ensino
          </h3>
          <ul className="flex flex-col gap-3 text-sm text-cream-100/75">
            {TEACHING_LEVELS.map((level) => (
              <li key={level.slug}>
                <Link
                  href={`/ensino/${level.slug}`}
                  className="transition-colors hover:text-cream-50"
                >
                  {level.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/blog" className="transition-colors hover:text-cream-50">
                Blog
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold tracking-wide text-gold-400 uppercase">
            Contato
          </h3>
          <ul className="flex flex-col gap-4 text-sm text-cream-100/75">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden />
              <span>{SITE.address.full}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-gold-500" aria-hidden />
              <a href={SITE.phoneHref} className="hover:text-cream-50">
                {SITE.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-gold-500" aria-hidden />
              <a href={`mailto:${SITE.email}`} className="hover:text-cream-50">
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-cream-100/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream-100/50 sm:flex-row">
          <p>
            © {year} {SITE.fullName}. Todos os direitos reservados.
          </p>
          <p>Feito com excelência e propósito.</p>
        </Container>
      </div>
    </footer>
  );
}
