"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const GlitchText = ({ text }: { text: string }) => {
  const [glitchedText, setGlitchedText] = useState(text);

  useEffect(() => {
    const interval = setInterval(() => {
      let newText = "";
      for (let i = 0; i < text.length; i++) {
        newText += Math.random() > 0.8 ? "█▓▒░"[Math.floor(Math.random() * 4)] : text[i];
      }
      setGlitchedText(newText);
    }, 50);

    setTimeout(() => {
      clearInterval(interval);
      setGlitchedText(text);
    }, 300);

    return () => clearInterval(interval);
  }, [text]);

  return <span className="font-code text-destructive text-lg text-glow-accent">{glitchedText}</span>;
};

export default function GlitchMessage({ position }: { position: { x: number; y: number } }) {
  return (
    <motion.div
      className="fixed z-50 pointer-events-none"
      style={{
        left: position.x,
        top: position.y,
        x: "-50%",
        y: "-50%",
      }}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ 
        opacity: [0, 1, 1, 0], 
        scale: 1,
        x: ["-50%", "-45%", "-55%", "-50%", "-52%", "-48%", "-50%"],
        y: ["-50%", "-48%", "-52%", "-50%", "-55%", "-45%", "-50%"],
      }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, times: [0, 0.2, 0.8, 1] }}
    >
      <div className="bg-black/50 backdrop-blur-sm p-2 rounded-md border border-destructive/50">
        <GlitchText text="ACCESS DENIED" />
      </div>
    </motion.div>
  );
}
