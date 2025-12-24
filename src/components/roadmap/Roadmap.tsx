"use client";

import { motion } from "framer-motion";
import type { RoadmapNode as RoadmapNodeType } from "@/lib/roadmap-data";
import RoadmapNode from "./RoadmapNode";

const pathData = "M500,950 C 250,950 250,800 500,800 S 750,650 500,650 S 250,500 500,500 S 750,350 500,350 S 250,200 500,200 S 750,50 500,50";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.5,
    },
  },
};

const Path = () => (
  <svg viewBox="0 0 1000 1000" className="absolute inset-0 w-full h-full overflow-visible pointer-events-none">
    <defs>
      <linearGradient id="flow" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--accent) / 0.8)" />
        <stop offset="50%" stopColor="hsl(var(--primary) / 0.8)" />
        <stop offset="100%" stopColor="hsl(var(--accent) / 0.8)" />
      </linearGradient>
       <filter id="path-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
    </defs>
    {/* Base path */}
    <path d={pathData} fill="none" stroke="hsl(var(--primary) / 0.15)" strokeWidth="4" />
    {/* Animated flow path */}
    <motion.path
      d={pathData}
      fill="none"
      stroke="url(#flow)"
      strokeWidth="3"
      strokeDasharray="15 35"
      initial={{ strokeDashoffset: 0 }}
      animate={{ strokeDashoffset: -50 }}
      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
      filter="url(#path-glow)"
    />
  </svg>
);

type RoadmapProps = {
  nodes: RoadmapNodeType[];
  onNodeClick: (node: RoadmapNodeType, event: React.MouseEvent) => void;
  selectedNodeId?: number;
};

export default function Roadmap({ nodes, onNodeClick, selectedNodeId }: RoadmapProps) {
  return (
    <motion.div
      className="relative w-full max-w-2xl aspect-[10/9]"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <Path />
      {nodes.map((node, index) => (
        <RoadmapNode
          key={node.id}
          node={node}
          onClick={(e) => onNodeClick(node, e)}
          isSelected={selectedNodeId === node.id}
          index={index}
        />
      ))}
    </motion.div>
  );
}
