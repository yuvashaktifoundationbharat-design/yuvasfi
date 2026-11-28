import Image from "next/image";

type Props = {
  className?: string;
  priority?: boolean;
  /** Visual size preset for common placements */
  size?: "header" | "footer" | "hero";
  /** Use light mark on dark backgrounds (hero/footer) */
  onDark?: boolean;
};

const sizes = {
  header: {
    className: "h-8 w-auto sm:h-9",
    width: 160,
    height: 72,
    sizes: "160px",
  },
  footer: {
    className: "h-10 w-auto",
    width: 180,
    height: 81,
    sizes: "180px",
  },
  hero: {
    className: "h-14 w-auto max-w-[min(100%,18rem)] sm:h-16 md:h-[4.5rem]",
    width: 320,
    height: 144,
    sizes: "(max-width: 640px) 70vw, 320px",
  },
} as const;

export function BrandLogo({
  className = "",
  priority = false,
  size = "header",
  onDark = false,
}: Props) {
  const preset = sizes[size];
  const src = onDark ? "/assets/brand/logo-light.png" : "/assets/brand/logo.png";

  return (
    <Image
      src={src}
      alt="Yuva Shakti Foundation"
      width={preset.width}
      height={preset.height}
      priority={priority}
      unoptimized
      className={`${preset.className} bg-transparent object-contain object-left ${className}`}
      sizes={preset.sizes}
    />
  );
}
