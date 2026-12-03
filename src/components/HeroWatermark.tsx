import { withBasePath } from "@/lib/basePath";

/**
 * Oversized, faded ORELIX emblem sitting behind the hero copy as a
 * brand watermark. Purely decorative and static.
 */
const SIZES = {
  /** full-screen hero (home page) */
  hero: "w-[115vw] sm:w-[85vw] lg:mr-[-6vw] lg:w-[min(62vw,960px)] opacity-[0.07] grayscale-[35%] lg:opacity-[0.12]",
  /** shorter page headers (about, etc.) — no video behind it, so it needs more presence */
  compact: "w-[100vw] sm:w-[70vw] lg:mr-[8vw] lg:w-[min(50vw,720px)] opacity-[0.12] grayscale-[15%] lg:opacity-[0.22]",
};

export default function HeroWatermark({ size = "hero" }: { size?: keyof typeof SIZES }) {
  const emblem = withBasePath("/orelix-emblem.png");

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden lg:justify-end"
    >
      <img
        src={emblem}
        alt=""
        width={204}
        height={204}
        className={`${SIZES[size]} max-w-none select-none object-contain hue-rotate-[100deg] [mask-image:radial-gradient(closest-side,#000_55%,transparent_100%)]`}
      />
    </div>
  );
}
