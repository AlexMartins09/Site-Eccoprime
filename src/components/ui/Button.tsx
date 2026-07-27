import Link from "next/link";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/icons/SocialIcons";

type Variant = "primary" | "gold" | "outline" | "ghost" | "whatsapp";
type Size = "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary-800 text-cream-50 hover:bg-primary-900 shadow-[0_8px_30px_-8px_rgba(20,35,26,0.45)] hover:shadow-[0_12px_40px_-8px_rgba(20,35,26,0.55)] hover:-translate-y-0.5",
  gold: "bg-gold-500 text-primary-950 hover:bg-gold-400 shadow-[0_8px_30px_-8px_rgba(198,161,91,0.6)] hover:-translate-y-0.5",
  outline:
    "border border-primary-950/20 text-primary-950 hover:border-primary-950 hover:bg-primary-950 hover:text-cream-50",
  ghost: "text-primary-950 hover:bg-primary-950/5",
  whatsapp:
    "bg-[#25D366] text-white hover:bg-[#1fb856] shadow-[0_8px_30px_-8px_rgba(37,211,102,0.6)] hover:-translate-y-0.5",
};

const sizes: Record<Size, string> = {
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsLink = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
};

type ButtonAsButton = CommonProps & {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
  "aria-label"?: string;
};

export default function Button(props: ButtonAsLink | ButtonAsButton) {
  const { variant = "primary", size = "md", className, children } = props;
  const classes = cn(base, variants[variant], sizes[size], className);

  const content = (
    <>
      {variant === "whatsapp" && <WhatsAppIcon className="h-5 w-5 shrink-0" aria-hidden />}
      {children}
    </>
  );

  if (props.href) {
    const linkProps = props as ButtonAsLink;
    return (
      <Link
        href={linkProps.href}
        target={linkProps.target}
        rel={linkProps.rel}
        onClick={linkProps.onClick}
        className={classes}
      >
        {content}
      </Link>
    );
  }

  const buttonProps = props as ButtonAsButton;
  return (
    <button
      type={buttonProps.type ?? "button"}
      onClick={buttonProps.onClick}
      disabled={buttonProps.disabled}
      aria-label={buttonProps["aria-label"]}
      className={classes}
    >
      {content}
    </button>
  );
}
