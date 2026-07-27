"use client";

import { useState } from "react";
import { Share2, Link2, Check } from "lucide-react";
import { WhatsAppIcon, FacebookIcon } from "@/components/icons/SocialIcons";

export default function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`${title} — ${url}`)}`;
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;

  const onCopy = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const buttonClasses =
    "flex h-10 w-10 items-center justify-center rounded-full border border-primary-950/12 text-primary-900/60 transition-colors hover:border-primary-600/40 hover:text-primary-700";

  return (
    <div className="flex items-center gap-3">
      <span className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-primary-900/50 uppercase">
        <Share2 className="h-3.5 w-3.5" aria-hidden />
        Compartilhar
      </span>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Compartilhar no WhatsApp"
        className={buttonClasses}
      >
        <WhatsAppIcon className="h-4 w-4" />
      </a>
      <a
        href={facebookHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Compartilhar no Facebook"
        className={buttonClasses}
      >
        <FacebookIcon className="h-4 w-4" />
      </a>
      <button onClick={onCopy} aria-label="Copiar link do artigo" className={buttonClasses}>
        {copied ? <Check className="h-4 w-4 text-primary-600" /> : <Link2 className="h-4 w-4" />}
      </button>
    </div>
  );
}
