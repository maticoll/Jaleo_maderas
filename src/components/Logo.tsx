import Image from "next/image";

interface LogoProps {
  /** Tailwind size classes para el contenedor (controlan ancho y alto). */
  className?: string;
  /** Si true, muestra el logo completo con texto "JALEO MADERAS". Si false, sólo el sello. */
  full?: boolean;
}

export function Logo({ className, full = true }: LogoProps) {
  const src = full ? "/logo.png" : "/logo-seal.png";
  // Las dimensiones reales son aproximadas; el contenedor (className) determina
  // el tamaño visible. Pasamos un width/height grandes para que Next/Image las
  // sirva nítidas en pantallas hi-dpi.
  const width = full ? 432 : 696;
  const height = full ? 600 : 600;
  return (
    <div className={className}>
      <Image
        src={src}
        alt="Jaleo Maderas"
        width={width}
        height={height}
        priority
        className="h-full w-full object-contain"
      />
    </div>
  );
}
