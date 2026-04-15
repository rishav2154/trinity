export default function GlowOrb({ className = "" }: { className?: string }) {
  return (
    <div
      className={`absolute rounded-full blur-3xl opacity-20 pointer-events-none ${className}`}
      style={{
        background: "radial-gradient(circle, oklch(0.75 0.12 85 / 0.4), transparent 70%)",
      }}
    />
  );
}
