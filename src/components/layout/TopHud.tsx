"use client";

import { useState, useEffect } from "react";
import { Settings, Flame } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";

const RankBadge = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_0_5px_hsl(var(--primary))]">
    <defs>
      <filter id="glow">
        <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
        <feMerge>
          <feMergeNode in="coloredBlur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <path d="M24 4L30.9282 18H44.8564L33.9641 26.9443L38.8564 41.0557L24 32.1115L9.1436 41.0557L14.0359 26.9443L3.1436 18H17.0718L24 4Z" stroke="hsl(var(--primary))" strokeWidth="2" filter="url(#glow)"/>
    <path d="M24 10.2361L28.3262 21H38.2918L30.4828 27.5279L33.1436 37.7639L24 31.2361L14.8564 37.7639L17.5172 27.5279L9.70821 21H19.6738L24 10.2361Z" fill="hsl(var(--primary) / 0.1)" stroke="hsl(var(--primary))" strokeWidth="0.5" />
  </svg>
);


export default function TopHud() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const pad = (n: number) => n.toString().padStart(2, '0');
      setTime(`${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}`);
    };
    if (typeof window !== 'undefined') {
        updateClock();
        const timerId = setInterval(updateClock, 1000);
        return () => clearInterval(timerId);
    }
  }, []);

  return (
    <motion.header 
      className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between p-4 bg-gradient-to-b from-background/80 to-transparent"
      initial={{ y: "-100%" }}
      animate={{ y: "0%" }}
      transition={{ duration: 0.5, ease: "easeOut", delay: 0.5 }}
    >
      <div className="flex items-center gap-4 text-lg font-headline text-primary-foreground">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary drop-shadow-[0_0_4px_hsl(var(--primary))]"><path d="M12 2L2 7V17L12 22L22 17V7L12 2ZM12 4.236L19.929 8.5V15.5L12 19.764L4.071 15.5V8.5L12 4.236Z" fill="currentColor"/><path d="M12 7L7 9.5V14.5L12 17L17 14.5V9.5L12 7Z" fill="currentColor" fillOpacity="0.5"/></svg>
        <h1 className="hidden md:block uppercase tracking-widest">Roadmap // <span className="text-primary text-glow">Code Ops Path</span></h1>
      </div>

      <div className="hidden lg:flex flex-col items-center gap-1 text-sm font-headline">
        <div className="flex gap-4 text-muted-foreground uppercase text-xs tracking-wider">
          <span>Current Season: 01</span>
          <span>Operator: Spectre_01</span>
        </div>
        <div className="w-64 flex items-center gap-2">
            <span className="text-xs text-primary font-code">38%</span>
            <Progress value={38} className="h-1 bg-primary/10 [&>div]:bg-primary" />
        </div>
      </div>

      <div className="flex items-center gap-4 font-headline text-primary-foreground">
        <div className="hidden lg:flex items-center gap-1 text-sm uppercase text-orange-400">
          <Flame className="w-4 h-4 drop-shadow-[0_0_2px_#f97316]" />
          <span>Streak: 5</span>
        </div>
        <RankBadge />
        <div className="flex flex-col items-end text-sm">
          <span className="font-code text-primary text-glow">{time || "19:52"} ZULU</span>
          <div className="flex items-center gap-2">
            <span className="text-green-400 text-xs uppercase">Online</span>
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 drop-shadow-[0_0_2px_#4ade80] animate-pulse"></div>
          </div>
        </div>
        <button className="text-muted-foreground hover:text-primary transition-colors duration-300">
          <Settings />
        </button>
      </div>
    </motion.header>
  );
}
