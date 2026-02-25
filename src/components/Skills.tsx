"use client";

import { motion } from "framer-motion";
import FadeIn from "./animations/FadeIn";
import StaggerContainer, {
    staggerItem,
} from "./animations/StaggerContainer";
import { skills } from "@/data/resume";
import {
    SiReact,
    SiNextdotjs,
    SiTypescript,
    SiJavascript,
    SiHtml5,
    SiTailwindcss,
    SiMui,
    SiBootstrap,
    SiNodedotjs,
    SiExpress,
    SiMongodb,
    SiSupabase,
    SiElectron,
    SiSwagger,
    SiGit,
    SiStorybook,
} from "react-icons/si";
import { TbBrandMantine } from "react-icons/tb";
import { IconType } from "react-icons";

const skillIcons: Record<string, IconType> = {
    "React.js": SiReact,
    "Next.js": SiNextdotjs,
    TypeScript: SiTypescript,
    JavaScript: SiJavascript,
    "HTML/CSS": SiHtml5,
    "Tailwind CSS": SiTailwindcss,
    "Material UI": SiMui,
    "Shadcn UI": SiReact,
    Mantine: TbBrandMantine,
    Bootstrap: SiBootstrap,
    "Node.js": SiNodedotjs,
    "Express.js": SiExpress,
    "Elysia.js": SiNodedotjs,
    MongoDB: SiMongodb,
    Supabase: SiSupabase,
    Sequelize: SiNodedotjs,
    "Payload CMS": SiNodedotjs,
    "Git & GitHub": SiGit,
    Electron: SiElectron,
    Swagger: SiSwagger,
    TurboRepo: SiReact,
    Storybook: SiStorybook,
};

const categories = [
    { key: "frontend" as const, label: "Frontend", color: "violet" },
    { key: "backend" as const, label: "Backend", color: "cyan" },
    { key: "tools" as const, label: "Tools & Others", color: "emerald" },
];

const colorMap: Record<string, { bar: string; bg: string; text: string }> = {
    violet: {
        bar: "from-violet-500 to-purple-500",
        bg: "bg-violet-500/10",
        text: "text-violet-400",
    },
    cyan: {
        bar: "from-cyan-500 to-blue-500",
        bg: "bg-cyan-500/10",
        text: "text-cyan-400",
    },
    emerald: {
        bar: "from-emerald-500 to-teal-500",
        bg: "bg-emerald-500/10",
        text: "text-emerald-400",
    },
};

export default function Skills() {
    return (
        <section id="skills" className="py-16 sm:py-24 md:py-32 relative scroll-mt-20">
            {/* Background accent */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/5 rounded-full blur-[120px]" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <FadeIn>
                    <div className="text-center mb-10 sm:mb-16">
                        <p className="text-violet-400 text-sm font-semibold tracking-widest uppercase mb-3">
                            My Skills
                        </p>
                        <h2 className="text-3xl md:text-5xl font-bold text-white">
                            Technical{" "}
                            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                                Arsenal
                            </span>
                        </h2>
                    </div>
                </FadeIn>

                {/* Skill Categories */}
                <div className="space-y-16">
                    {categories.map((cat) => (
                        <div key={cat.key}>
                            <FadeIn>
                                <h3
                                    className={`text-xl font-semibold ${colorMap[cat.color].text} mb-8 flex items-center gap-3`}
                                >
                                    <span
                                        className={`w-8 h-0.5 bg-gradient-to-r ${colorMap[cat.color].bar}`}
                                    />
                                    {cat.label}
                                </h3>
                            </FadeIn>

                            <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                                {skills[cat.key].map((skill) => {
                                    const Icon = skillIcons[skill.name] || SiReact;
                                    return (
                                        <motion.div
                                            key={skill.name}
                                            variants={staggerItem}
                                            whileHover={{ y: -5, scale: 1.05 }}
                                            className="group relative bg-[#0f0f1a] border border-white/[0.06] rounded-2xl p-5 text-center hover:border-violet-500/30 transition-all duration-500 cursor-default"
                                        >
                                            <div
                                                className={`absolute inset-0 ${colorMap[cat.color].bg} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                                            />
                                            <div className="relative z-10">
                                                <Icon
                                                    className={`text-2xl mx-auto mb-3 text-gray-400 group-hover:${colorMap[cat.color].text} transition-colors duration-300`}
                                                />
                                                <p className="text-sm text-gray-300 font-medium mb-3">
                                                    {skill.name}
                                                </p>
                                                {/* Progress bar */}
                                                <div className="w-full h-1 bg-white/[0.06] rounded-full overflow-hidden">
                                                    <motion.div
                                                        className={`h-full bg-gradient-to-r ${colorMap[cat.color].bar} rounded-full`}
                                                        initial={{ width: 0 }}
                                                        whileInView={{ width: `${skill.level}%` }}
                                                        viewport={{ once: true }}
                                                        transition={{ duration: 1.2, ease: "easeOut" }}
                                                    />
                                                </div>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </StaggerContainer>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
