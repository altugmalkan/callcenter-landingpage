"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTA() {
    return (
        <section className="py-24 px-4 bg-neutral-950 relative overflow-hidden">
            <div className="absolute inset-0 bg-blue-600/5" />

            <div className="max-w-4xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5 }}
                    className="p-8 md:p-12 rounded-3xl bg-neutral-900 border border-white/10 text-center"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        Ready to stop losing revenue?
                    </h2>
                    <p className="text-neutral-400 text-lg mb-10 max-w-2xl mx-auto">
                        Join the waitlist today and get 50% off your first 3 months. No credit card required.
                    </p>

                    <form className="max-w-md mx-auto space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input
                                type="text"
                                placeholder="Business Name"
                                className="w-full bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <input
                                type="email"
                                placeholder="Work Email"
                                className="w-full bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <input
                            type="tel"
                            placeholder="Phone Number"
                            className="w-full bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        <button className="w-full group relative flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all">
                            <span>Get Early Access</span>
                            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                        </button>
                    </form>

                    <p className="mt-6 text-sm text-neutral-500">
                        Limited spots available for the beta program.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
