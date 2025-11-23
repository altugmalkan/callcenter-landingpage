"use client";

import { motion } from "framer-motion";
import { Check, X, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Pricing() {
    return (
        <section id="pricing" className="py-24 px-4 bg-neutral-950 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-6xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        Unbeatable Value
                    </h2>
                    <p className="text-neutral-400 text-lg">
                        Stop overpaying for traditional staffing. Switch to AI.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {/* Traditional Option */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        className="p-8 rounded-3xl bg-neutral-900/30 border border-white/5 grayscale opacity-70 hover:opacity-100 transition-opacity"
                    >
                        <h3 className="text-xl font-bold text-neutral-400 mb-2">Traditional Receptionist</h3>
                        <div className="text-3xl font-bold text-neutral-500 mb-6">
                            $1,000<span className="text-lg font-normal text-neutral-600">/mo</span>
                        </div>

                        <ul className="space-y-4">
                            <li className="flex items-center gap-3 text-neutral-500">
                                <X className="w-5 h-5 text-red-500/50" />
                                <span>Available 9-5 only</span>
                            </li>
                            <li className="flex items-center gap-3 text-neutral-500">
                                <X className="w-5 h-5 text-red-500/50" />
                                <span>Sick days & holidays</span>
                            </li>
                            <li className="flex items-center gap-3 text-neutral-500">
                                <X className="w-5 h-5 text-red-500/50" />
                                <span>Requires training</span>
                            </li>
                            <li className="flex items-center gap-3 text-neutral-500">
                                <X className="w-5 h-5 text-red-500/50" />
                                <span>Missed calls during breaks</span>
                            </li>
                        </ul>
                    </motion.div>

                    {/* AI Option */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        className="relative p-8 rounded-3xl bg-neutral-900 border border-blue-500/30 shadow-2xl shadow-blue-500/10"
                    >
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg flex items-center gap-2">
                            <Zap className="w-4 h-4 fill-current" />
                            Limited Offer
                        </div>

                        <h3 className="text-xl font-bold text-white mb-2">AI Receptionist</h3>
                        <div className="flex items-baseline gap-2 mb-6">
                            <span className="text-5xl font-bold text-white">$99</span>
                            <span className="text-lg text-neutral-400">/mo</span>
                        </div>

                        <div className="mb-6 p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-200 text-sm text-center">
                            First 100 customers lock in this price for life.
                        </div>

                        <ul className="space-y-4 mb-8">
                            <li className="flex items-center gap-3 text-white">
                                <div className="p-1 rounded-full bg-green-500/20 text-green-500">
                                    <Check className="w-3 h-3" />
                                </div>
                                <span>24/7/365 Availability</span>
                            </li>
                            <li className="flex items-center gap-3 text-white">
                                <div className="p-1 rounded-full bg-green-500/20 text-green-500">
                                    <Check className="w-3 h-3" />
                                </div>
                                <span>No breaks, no sick days</span>
                            </li>
                            <li className="flex items-center gap-3 text-white">
                                <div className="p-1 rounded-full bg-green-500/20 text-green-500">
                                    <Check className="w-3 h-3" />
                                </div>
                                <span>Instant knowledge base</span>
                            </li>
                            <li className="flex items-center gap-3 text-white">
                                <div className="p-1 rounded-full bg-green-500/20 text-green-500">
                                    <Check className="w-3 h-3" />
                                </div>
                                <span>Unlimited concurrent calls</span>
                            </li>
                        </ul>

                        <button className="w-full py-4 rounded-xl bg-white text-black font-bold hover:bg-neutral-200 transition-colors">
                            Get Started Now
                        </button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
