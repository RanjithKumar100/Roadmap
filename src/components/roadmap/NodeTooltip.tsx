"use client";

import { motion } from "framer-motion";
import type { RoadmapNode } from "@/lib/roadmap-data";
import { Progress } from "@/components/ui/progress";

export default function NodeTooltip({ node }: { node: RoadmapNode }) {
  const isCompleted = node.status === "completed";

  return (
    <motion.div
      layoutId={`tooltip-${node.id}`}
      className="absolute z-20 w-64 p-4 bg-background/80 backdrop-blur-md rounded-md border border-primary/30 pointer-events-none"
      style={{
        bottom: "120%",
        left: "50%",
        translateX: "-50%",
        clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%)"
      }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.2 }}
    >
      <p className="font-headline text-primary uppercase text-glow">Level {String(node.level).padStart(2, '0')} // {node.title}</p>
      
      <div className="mt-4 space-y-2 text-sm">
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground">Rewards:</span>
          <span className="font-code text-primary">{node.rewards.xp} XP</span>
        </div>
        {node.rewards.items.length > 0 &&
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Unlocks:</span>
            <span className="font-code text-primary-foreground">{node.rewards.items.join(', ')}</span>
          </div>
        }
      </div>

      {isCompleted && (
        <div className="mt-4">
          <p className="text-xs text-muted-foreground mb-1">Progress</p>
          <Progress value={100} className="h-1 bg-primary/20 [&>div]:bg-primary" />
        </div>
      )}
    </motion.div>
  );
}
