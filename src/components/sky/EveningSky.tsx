import StarField from "@/components/sky/StarField";

interface EveningSkyProps {
  /** Darken the left side so headlines over the sky stay easy to read. */
  readable?: "left" | "bottom" | "none";
  shootingStars?: boolean;
}

/**
 * The evening sky behind the heroes: deep blue up high, through purple and
 * pink to a warm horizon, with twinkling stars, soft hills and film grain.
 * Fills its nearest positioned parent; place content above it.
 */
export default function EveningSky({ readable = "left", shootingStars = true }: EveningSkyProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="sky-gradient absolute inset-0" />
      <StarField shootingStars={shootingStars} />
      <svg
        className="absolute inset-x-0 bottom-0 h-[24%] w-full"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
      >
        <path
          d="M0 120 C160 70 300 90 430 110 S700 60 860 95 S1160 70 1300 92 S1420 100 1440 96 V220 H0Z"
          fill="#5a2f6b"
          opacity=".55"
        />
        <path d="M0 160 C200 120 330 150 520 140 S820 105 1000 135 S1300 120 1440 140 V220 H0Z" fill="#2e1a4a" opacity=".85" />
        <path d="M0 196 C240 170 420 190 640 182 S1040 165 1240 182 S1400 190 1440 186 V220 H0Z" fill="#140d2a" />
      </svg>
      {readable !== "none" && <div className={`absolute inset-0 sky-shade-${readable}`} />}
      <div className="sky-grain" />
    </div>
  );
}
