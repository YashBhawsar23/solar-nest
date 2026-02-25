import Link from "next/link";
import { clsx } from "clsx";

type Variant = "primary" | "outline" | "dark";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-sun text-forest font-semibold shadow-[0_0_30px_rgba(245,166,35,0.4)] hover:shadow-[0_0_45px_rgba(245,166,35,0.6)] hover:-translate-y-0.5",
  outline:
    "border border-white/25 text-white hover:border-sun hover:bg-sun/10",
  dark:
    "bg-forest text-white font-semibold hover:bg-forest-light hover:-translate-y-0.5",
};

export default function Button({
  href,
  onClick,
  variant = "primary",
  children,
  className,
  type = "button",
  disabled,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-base font-medium transition-all duration-200 cursor-pointer";
  const cls = clsx(base, variants[variant], className);

  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {children}
    </button>
  );
}
