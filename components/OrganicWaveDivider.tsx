interface OrganicWaveDividerProps {
  /** "top" enters a light band from dark .paper-grain above; "bottom" exits back to dark .paper-grain below. */
  edge: "top" | "bottom";
  /** Light section fill color matching the adjacent light content band. */
  surface: "white" | "cream";
  /** Horizontally mirror the wave phase so consecutive section boundaries feel rhythmic and natural. */
  flip?: boolean;
}

const SURFACE_FILL: Record<OrganicWaveDividerProps["surface"], string> = {
  white: "var(--color-white)",
  cream: "var(--color-cream)",
};

const TOP_WAVE_PATH =
  "M0,32 C240,8 480,50 720,28 C960,6 1200,52 1440,24 L1440,56 L0,56 Z";

const BOTTOM_WAVE_PATH =
  "M0,0 L1440,0 L1440,24 C1200,48 960,6 720,28 C480,50 240,4 0,32 Z";

export default function OrganicWaveDivider({
  edge,
  surface,
  flip = false,
}: OrganicWaveDividerProps) {
  const path = edge === "top" ? TOP_WAVE_PATH : BOTTOM_WAVE_PATH;
  const overlapClass = edge === "top" ? "-mb-px" : "-mt-px";
  const flipClass = flip ? "scale-x-[-1]" : "";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 56"
      preserveAspectRatio="none"
      className={`block h-8 w-full sm:h-11 lg:h-14 ${overlapClass} ${flipClass}`}
    >
      <path d={path} fill={SURFACE_FILL[surface]} />
    </svg>
  );
}
