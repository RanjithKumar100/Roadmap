"use client";

import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import type { RoadmapNode as RoadmapNodeType } from "@/lib/roadmap-data";
import { roadmapNodes } from "@/lib/roadmap-data";

import TopHud from "@/components/layout/TopHud";
import BottomBar from "@/components/layout/BottomBar";
import Roadmap from "@/components/roadmap/Roadmap";
import MissionBriefingPanel from "@/components/roadmap/MissionBriefingPanel";
import GlitchMessage from "@/components/roadmap/GlitchMessage";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [selectedNode, setSelectedNode] = useState<RoadmapNodeType | null>(null);
  const [glitch, setGlitch] = useState<{ show: boolean; position: { x: number; y: number } }>({ show: false, position: { x: 0, y: 0 } });
  const { toast } = useToast();

  const handleNodeClick = useCallback((node: RoadmapNodeType, event: React.MouseEvent) => {
    if (node.status === "locked") {
      setGlitch({ show: true, position: { x: event.clientX, y: event.clientY } });
      setTimeout(() => setGlitch(g => ({ ...g, show: false })), 500);
    } else if (node.status === 'completed' && node.type === 'reward') {
      toast({
        title: "REWARD COLLECTED",
        description: `You've received: ${node.rewards.items.join(', ')}`,
      })
    }
     else {
      setSelectedNode(node);
    }
  }, [toast]);

  const closePanel = useCallback(() => {
    setSelectedNode(null);
  }, []);

  return (
    <div className="flex h-screen w-screen flex-col bg-background font-body overflow-hidden isolate">
      {/* Background Effects */}
      <div className="absolute inset-0 z-[-1] pointer-events-none">
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'linear-gradient(hsl(var(--primary)/.1) 1px, transparent 1px), linear-gradient(to right, hsl(var(--primary)/.1) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background"></div>
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 1px, hsl(var(--primary) / 0.05) 1px, hsl(var(--primary) / 0.05) 2px)`,
            animation: 'scanline 20s linear infinite',
            backgroundSize: '100% 4px',
          }}
        />
         <div className="absolute inset-0" style={{background: 'radial-gradient(circle, transparent 40%, hsl(var(--background)) 90%)'}}/>
      </div>
      <style jsx global>{`
          @keyframes scanline {
            0% { background-position-y: 0; }
            100% { background-position-y: 100vh; }
          }
        `}</style>
      
      <TopHud />

      <div className="flex-1 flex items-center justify-center relative z-10 p-4 md:p-8 lg:p-12 overflow-hidden">
        <Roadmap nodes={roadmapNodes} onNodeClick={handleNodeClick} selectedNodeId={selectedNode?.id} />
      </div>

      <AnimatePresence>
        {selectedNode && (
          <MissionBriefingPanel node={selectedNode} onClose={closePanel} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {glitch.show && <GlitchMessage position={glitch.position} />}
      </AnimatePresence>

      <BottomBar />
    </div>
  );
}
