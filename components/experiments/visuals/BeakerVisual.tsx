import { motion } from "framer-motion";
import { MoleculeCluster } from "@/components/experiments/visuals/MoleculeCluster";
import { ParticleField } from "@/components/experiments/visuals/ParticleField";

type BeakerVisualProps = {
  liquidColor: string;
  fillLevel: number;
  bubbles?: boolean;
  steam?: boolean;
  solids?: boolean;
  glow?: boolean;
  colorVariant?: "ice" | "water" | "steam" | "gold" | "violet";
};

export function BeakerVisual({
  liquidColor,
  fillLevel,
  bubbles = false,
  steam = false,
  solids = false,
  glow = true,
  colorVariant = "water",
}: BeakerVisualProps) {
  return (
    <div className="relative mx-auto h-64 w-56">
      {glow ? <div className="depth-glow absolute inset-x-8 bottom-0 h-16" /> : null}
      <div className="absolute inset-x-6 bottom-4 top-6 rounded-b-[2.25rem] rounded-t-[1.2rem] border border-white/10 bg-white/5 shadow-[inset_0_12px_24px_rgba(255,255,255,0.08)]" />

      <motion.div
        animate={{ scaleY: [0.985, 1, 0.985], y: [0, -3, 0] }}
        transition={{ duration: 2.8, repeat: Infinity }}
        className="absolute inset-x-8 bottom-6 overflow-hidden rounded-b-[2rem] rounded-t-xl border border-white/10 shadow-[inset_0_14px_28px_rgba(255,255,255,0.18)]"
        style={{ height: `${Math.max(24, Math.min(82, fillLevel))}%`, background: liquidColor }}
      >
        <div className="absolute inset-x-5 top-3 h-4 rounded-full bg-white/18 blur-sm" />
        <MoleculeCluster
          count={colorVariant === "steam" ? 12 : colorVariant === "ice" ? 6 : 10}
          energy={colorVariant === "steam" ? "high" : colorVariant === "ice" ? "low" : "medium"}
          colorVariant={colorVariant}
        />
        {bubbles ? <ParticleField particleCount={10} speed={1.3} direction="up" colorVariant="steam" /> : null}
      </motion.div>

      {steam ? <ParticleField particleCount={12} speed={1.6} direction="up" colorVariant="steam" className="top-0" /> : null}

      {solids ? (
        <div className="absolute inset-x-14 top-20 grid grid-cols-2 gap-3">
          {[0, 1, 2, 3].map((cube) => (
            <div
              key={cube}
              className="h-11 w-11 rounded-xl border border-cyan-200/25 bg-gradient-to-br from-cyan-100/40 to-cyan-300/10 shadow-[0_12px_24px_rgba(76,180,255,0.2)]"
            />
          ))}
        </div>
      ) : null}

      <div className="simulation-floor" />
    </div>
  );
}
