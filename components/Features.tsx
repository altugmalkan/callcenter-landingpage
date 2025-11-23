"use client";

import { motion } from "framer-motion";
import { Clock, Globe, Coins, Zap, Calendar, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
    {
        title: "24/7 Availability",
        description: "Never miss a call again. Your AI receptionist works nights, weekends, and holidays without breaks.",
        icon: Clock,
        className: "md:col-span-2",
        color: "text-blue-500",
        bg: "bg-blue-500/10",
    },
    {
        title: "Multi-Language Support",
        description: "Fluent in 50+ languages. Instantly switch between English, Spanish, French, and more.",
        icon: Globe,
        className: "md:col-span-1",
        color: "text-purple-500",
        bg: "bg-purple-500/10",
    },
    {
        title: "Cost Efficient",
        description: "A fraction of the cost of a full-time human receptionist. Save thousands per month.",
        icon: Coins,
        className: "md:col-span-1",
        color: "text-green-500",
        bg: "bg-green-500/10",
    },
    {
        title: "Instant Scheduling",
        description: "Directly integrates with your calendar (Google, Outlook) to book appointments in real-time.",
        icon: Calendar,
        className: "md:col-span-2",
        color: "text-orange-500",
        bg: "bg-orange-500/10",
    },
];

export default function Features() {
    return (
        <section id="features" className="py-24 px-4 bg-neutral-950 relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
                <div className="absolute top-[20%] right-[10%] w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-[20%] left-[10%] w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
            </div>

            <div className="max-w-6xl mx-auto relative z-10">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-3xl md:text-5xl font-bold text-white">
                        Everything you need to <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                            scale your operations
                        </span>
                    </h2>
                    <p className="text-neutral-400 max-w-2xl mx-auto text-lg">
                        Replace your traditional call center with an intelligent AI that learns, adapts, and performs.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={cn(
                                "group relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/50 p-8 hover:bg-neutral-900/80 transition-colors",
                                feature.className
                            )}
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                            <div className="relative z-10 space-y-4">
                                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", feature.bg)}>
                                    <feature.icon className={cn("w-6 h-6", feature.color)} />
                                </div>

                                <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                                    {feature.title}
                                </h3>

                                <p className="text-neutral-400 leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
