"use client";

import FadeIn from "./animations/FadeIn";
import { education } from "@/data/resume";
import { FiAward } from "react-icons/fi";

export default function Education() {
    return (
        <section id="education" className="py-16 sm:py-24 md:py-32 relative scroll-mt-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <FadeIn>
                    <div className="text-center mb-10 sm:mb-16">
                        <p className="text-violet-400 text-sm font-semibold tracking-widest uppercase mb-3">
                            Education
                        </p>
                        <h2 className="text-3xl md:text-5xl font-bold text-white">
                            Academic{" "}
                            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                                Background
                            </span>
                        </h2>
                    </div>
                </FadeIn>

                <FadeIn delay={0.2}>
                    <div className="max-w-2xl mx-auto">
                        <div className="group relative bg-[#0f0f1a] border border-white/[0.06] rounded-2xl p-8 hover:border-violet-500/30 transition-all duration-500">
                            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/[0.03] to-cyan-500/[0.03] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="relative z-10 flex items-start gap-5">
                                <div className="w-14 h-14 bg-violet-500/10 border border-violet-500/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                                    <FiAward className="text-violet-400 text-2xl" />
                                </div>
                                <div>
                                    <span className="inline-block px-3 py-1 rounded-full bg-violet-500/10 text-violet-300 text-xs font-medium mb-3">
                                        {education.period}
                                    </span>
                                    <h3 className="text-xl font-bold text-white mb-1">
                                        {education.degree}
                                    </h3>
                                    <p className="text-violet-400 text-sm font-medium mb-2">
                                        {education.university}
                                    </p>
                                    <p className="text-gray-500 text-sm">
                                        CGPA: {education.cgpa}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}
