/** Fixed, GPU-cheap ambient layer: drifting glow blobs + film grain. */
export function Ambient() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-[20%] -top-[25%] h-[70vmax] w-[70vmax] animate-blob rounded-full bg-[radial-gradient(circle,rgba(0,207,255,0.10),transparent_60%)] blur-3xl" />
      <div
        className="absolute -right-[25%] top-[30%] h-[60vmax] w-[60vmax] animate-blob rounded-full bg-[radial-gradient(circle,rgba(57,213,255,0.07),transparent_60%)] blur-3xl"
        style={{ animationDelay: "-8s" }}
      />
      <div
        className="absolute -bottom-[30%] left-[20%] h-[55vmax] w-[55vmax] animate-blob rounded-full bg-[radial-gradient(circle,rgba(13,24,51,0.9),transparent_65%)] blur-3xl"
        style={{ animationDelay: "-15s" }}
      />
      <div className="noise absolute inset-0 opacity-[0.035] mix-blend-overlay" />
    </div>
  );
}
