"use client";

import { motion } from "framer-motion";
import type { RoadmapNode } from "@/lib/roadmap-data";
import { X, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const ParallelogramButton = ({ children, ...props }: React.ComponentProps<typeof Button>) => (
  <Button
    className="relative group bg-primary/20 text-primary-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300 ease-in-out border border-primary/50 text-lg font-headline uppercase tracking-widest"
    style={{ clipPath: 'polygon(10% 0, 100% 0, 90% 100%, 0% 100%)' }}
    {...props}
  >
    <span className="z-10">{children}</span>
  </Button>
);

export default function MissionBriefingPanel({ node, onClose }: { node: RoadmapNode; onClose: () => void }) {
  return (
    <motion.div
      className="absolute right-0 top-0 bottom-0 w-full max-w-md z-30 bg-background/70 backdrop-blur-xl border-l-2 border-primary/50"
      style={{ clipPath: 'polygon(5% 0, 100% 0, 100% 100%, 0% 100%)' }}
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="relative h-full p-8 flex flex-col">
        <button onClick={onClose} className="absolute top-4 right-4 text-muted-foreground hover:text-primary transition-colors">
          <X size={24} />
        </button>

        <div className="flex-1 overflow-y-auto pr-2">
          <header className="mb-8">
            <h2 className="text-3xl font-headline text-primary text-glow uppercase tracking-widest">
              Level {String(node.level).padStart(2, '0')}
            </h2>
            <p className="text-lg text-primary-foreground font-headline">{node.title}</p>
          </header>

          <section className="mb-8">
            <h3 className="font-headline text-muted-foreground mb-2 uppercase tracking-wider">Mission Briefing</h3>
            <p className="text-primary-foreground/80">{node.description}</p>
          </section>

          <section className="mb-8">
            <h3 className="font-headline text-muted-foreground mb-4 uppercase tracking-wider">Objectives</h3>
            <ul className="space-y-3">
              {node.objectives.map((obj, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary/80 mt-0.5 shrink-0" />
                  <span className="text-primary-foreground/90">{obj}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="font-headline text-muted-foreground mb-4 uppercase tracking-wider">Rewards</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-primary/10 border border-primary/20 p-4" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 80%, 80% 100%, 0 100%)' }}>
                <p className="font-headline text-muted-foreground text-sm">XP</p>
                <p className="text-2xl font-code text-primary text-glow">{node.rewards.xp}</p>
              </div>
              <div className="bg-primary/10 border border-primary/20 p-4" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 80%, 80% 100%, 0 100%)' }}>
                <p className="font-headline text-muted-foreground text-sm">Unlocks</p>
                <p className="text-lg font-code text-primary-foreground/90 truncate">{node.rewards.items.join(', ')}</p>
              </div>
            </div>
          </section>
        </div>

        <footer className="mt-8">
          <ParallelogramButton className="w-full">
            Launch Mission
          </ParallelogramButton>
        </footer>
      </div>
    </motion.div>
  );
}
