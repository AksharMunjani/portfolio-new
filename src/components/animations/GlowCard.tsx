"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlowCardProps {
    children: ReactNode;
    className?: string;
}

export default function GlowCard({ children, className = "" }: GlowCardProps) {
    return (
        <motion.div
            className={`relative group ${className}`}
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
        >
            {/* Glow border effect */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-600 to-cyan-500 rounded-2xl opacity-0 group-hover:opacity-75 blur-sm transition-all duration-500" />
            <div className="relative bg-[#0f0f1a]/90 backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6 h-full overflow-hidden">
                {/* Inner shine */}
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/[0.03] to-cyan-500/[0.03] rounded-2xl" />
                <div className="relative z-10">{children}</div>
            </div>
        </motion.div>
    );
}
