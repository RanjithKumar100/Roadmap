"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { RoadmapNode } from "@/lib/roadmap-data";
import { cn } from "@/lib/utils";
import { Check, Lock, Package, Gem, Star } from "lucide-react";
import NodeTooltip from "./NodeTooltip";

type RoadmapNodeProps = {
  node: RoadmapNode;
  onClick: (event: React.MouseEvent) => void;
  isSelected: boolean;
  index: number;
};

const nodeVariants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: {
      delay: i * 0.05,
      type: "spring",
      stiffness: 300,
      damping: 20,
    },
  }),
};

const PlayerToken = () => (
  <motion.div 
    className="absolute -top-4 -right-4 w-8 h-8"
    animate={{ y: [0, -4, 0]}}
    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut"}}
  >
     <div className="w-full h-full bg-primary rounded-full border-2 border-background animate-pulse" style={{filter: 'drop-shadow(0 0 5px hsl(var(--primary)))'}} />
     <div className="absolute inset-0.5 bg-background rounded-full" />
     <div className="absolute inset-1 bg-primary/50 rounded-full" />
  </motion.div>
)

const NodeIcon = ({ node }: { node: RoadmapNode }) => {
  if (node.status === 'completed') return <Check className="w-8 h-8 text-primary" />;
  if (node.status === 'locked') return <Lock className="w-6 h-6 text-muted-foreground" />;
  if (node.type === 'reward') return <Package className="w-8 h-8 text-yellow-400" style={{filter: 'drop-shadow(0 0 5px #facc15)'}} />;
  if (node.type === 'boss') return <Gem className="w-8 h-8 text-accent" style={{filter: 'drop-shadow(0 0 5px hsl(var(--accent)))'}} />;
  return null;
};

export default function RoadmapNodeComponent({ node, onClick, isSelected, index }: RoadmapNodeProps) {
  const [isHovered, setIsHovered] = useState(false);

  const isCurrent = node.status === 'current';
  const isLocked = node.status === 'locked';
  const isDaily = node.status === 'daily_challenge';
  const isBoss = node.type === 'boss';

  const nodeSize = isBoss ? "w-24 h-24" : "w-20 h-20";
  const clipPathStyle = isBoss 
    ? { clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }
    : { clipPath: 'polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%)' };
  
  return (
    <motion.div
      custom={index}
      variants={nodeVariants}
      className="absolute"
      style={{
        left: `${node.position.x}%`,
        top: `${node.position.y}%`,
        transform: "translate(-50%, -50%)",
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <AnimatePresence>
        {isHovered && !isLocked && <NodeTooltip node={node} />}
      </AnimatePresence>

      <div className="relative">
        <button
          onClick={onClick}
          className={cn(
            "relative flex flex-col items-center justify-center group transition-transform duration-300",
            nodeSize,
            isLocked ? "cursor-not-allowed" : "cursor-pointer hover:scale-110"
          )}
        >
          {isCurrent && <PlayerToken />}

          {/* Pulsing ring for current node */}
          {isCurrent && (
            <motion.div
              className="absolute inset-0 bg-primary/20 rounded-full"
              animate={{ scale: [1, 1.4], opacity: [0.7, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              style={clipPathStyle}
            />
          )}

          {/* Node body */}
          <div
            className={cn(
              "absolute inset-0 bg-background/70 backdrop-blur-sm transition-colors duration-300",
              isLocked ? "bg-muted/10" : "group-hover:bg-background",
              isSelected && !isLocked ? "bg-background" : ""
            )}
            style={clipPathStyle}
          />
          
          {/* Node border */}
          <div
            className={cn(
              "absolute inset-0 border-2 transition-colors duration-300",
              isLocked ? "border-muted-foreground/20" : "border-primary/30 group-hover:border-primary",
              isSelected && !isLocked ? "border-primary" : ""
            )}
            style={{
              ...clipPathStyle,
              filter: isSelected && !isLocked ? `drop-shadow(0 0 8px hsl(var(--primary)))` : ``,
            }}
          />

          <div className="relative z-10 flex flex-col items-center justify-center text-center">
            <div className="absolute -top-1 flex gap-1">
              {Array.from({length: node.difficulty}).map((_, i) => (
                 <Star key={i} className={cn("w-2 h-2", isLocked ? "text-muted-foreground/30" : "text-primary/70")} fill="currentColor" />
              ))}
            </div>
            
            <div className="absolute h-1/2 flex items-center justify-center">
                <NodeIcon node={node} />
                {!NodeIcon({node}) && <p className={cn("font-headline text-4xl", isLocked ? 'text-muted-foreground/50': 'text-primary-foreground')}>{String(node.level).padStart(2, '0')}</p>}
            </div>

            <p className={cn("absolute bottom-2 font-headline text-[10px] uppercase tracking-wider", isLocked ? 'text-muted-foreground/50': 'text-muted-foreground group-hover:text-primary-foreground')}>
              {node.title}
            </p>
             {isDaily && (
                <div className="absolute top-1 right-1 text-xs font-bold text-accent animate-pulse">DAILY</div>
             )}
          </div>

        </button>
      </div>
    </motion.div>
  );
}
