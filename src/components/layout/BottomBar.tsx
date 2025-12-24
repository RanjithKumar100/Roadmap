"use client";

import { motion } from "framer-motion";

const Waveform = () => (
  <div className="flex items-end gap-0.5 h-4">
    <motion.div className="w-0.5 bg-primary" variants={{ initial: { height: "2px" }, animate: { height: "16px" } }} transition={{ duration: 0.6, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: 0 }} />
    <motion.div className="w-0.5 bg-primary" variants={{ initial: { height: "2px" }, animate: { height: "16px" } }} transition={{ duration: 0.6, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: 0.2 }} />
    <motion.div className="w-0.5 bg-primary" variants={{ initial: { height: "2px" }, animate: { height: "16px" } }} transition={{ duration: 0.6, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: 0.4 }} />
    <motion.div className="w-0.5 bg-primary" variants={{ initial: { height: "2px" }, animate: { height: "16px" } }} transition={{ duration: 0.6, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: 0.6 }} />
  </div>
);

export default function BottomBar() {
  return (
    <motion.footer 
      className="absolute bottom-0 left-0 right-0 z-20 flex items-center justify-between px-4 bg-gradient-to-t from-background/80 to-transparent backdrop-blur-sm overflow-hidden h-10"
      initial={{ y: "100%" }}
      animate={{ y: "0%" }}
      transition={{ duration: 0.5, ease: "easeOut", delay: 0.5 }}
    >
      <motion.div 
        className="flex items-center gap-2 font-code text-xs text-primary/80"
        initial="initial"
        animate="animate"
      >
        <Waveform />
        LIVE SYS FEED
      </motion.div>
      <div className="absolute left-0 w-full font-code text-xs text-muted-foreground whitespace-nowrap overflow-hidden">
        <motion.div 
          className="flex"
          animate={{ x: ['50%', '-50%'] }}
          transition={{
            x: {
              duration: 30,
              repeat: Infinity,
              ease: 'linear',
            },
          }}
        >
          <span className="mx-8">// NEW MISSIONS DEPLOYED</span>
          <span className="mx-8 text-primary/80">// DAILY CHALLENGE READY</span>
          <span className="mx-8">// PATCH 1.0.37 LOADED</span>
          <span className="mx-8">// SYSTEM STABLE</span>
          <span className="mx-8">// NEW MISSIONS DEPLOYED</span>
          <span className="mx-8 text-primary/80">// DAILY CHALLENGE READY</span>
          <span className="mx-8">// PATCH 1.0.37 LOADED</span>
          <span className="mx-8">// SYSTEM STABLE</span>
        </motion.div>
      </div>
    </motion.footer>
  );
}
