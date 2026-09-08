"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user already saw the intro loading this session
    const hasSeenIntro = sessionStorage.getItem("scs_intro_seen");
    if (hasSeenIntro) {
      setLoading(false);
      return;
    }

    const timer = setTimeout(() => {
      setLoading(false);
      sessionStorage.setItem("scs_intro_seen", "true");
    }, 1400);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-white select-none"
        >
          {/* Subtle background glow */}
          <div className="absolute w-72 h-72 rounded-full bg-amber-400/15 blur-3xl" />

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative z-10 flex flex-col items-center"
          >
            {/* Logo Icon */}
            <div className="w-20 h-20 rounded-2xl bg-[#002766] p-2 flex items-center justify-center border-2 border-[#f59e0b]/60 shadow-[0_8px_30px_rgba(245,158,11,0.25)] mb-4 relative">
              <Image
                src="/logo-mark.svg"
                alt="Sri Chanukya School Crest"
                width={70}
                height={70}
                className="w-full h-full object-contain"
                priority
              />
            </div>

            {/* School Title */}
            <h2 className="text-2xl font-bold tracking-tight text-white mb-1">
              Sri Chanukya School
            </h2>

            <p className="text-xs uppercase tracking-widest text-amber-400/90 font-semibold mb-6">
              Pinnintipeta
            </p>

            {/* Elegant glowing loading bar */}
            <div className="w-36 h-1 bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{
                  repeat: Infinity,
                  duration: 1.1,
                  ease: "easeInOut",
                }}
                className="w-1/2 h-full bg-gradient-to-r from-amber-400 to-sky-400 rounded-full"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
