"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Calculator, TrendingDown, AlertCircle } from "lucide-react";

export default function RevenueCalculator() {
    const [missedCalls, setMissedCalls] = useState(10);
    const [avgOrderValue, setAvgOrderValue] = useState(100);
    const [monthlyLoss, setMonthlyLoss] = useState(0);
    const [yearlyLoss, setYearlyLoss] = useState(0);

    useEffect(() => {
        const weeklyLoss = missedCalls * avgOrderValue;
        const yearly = weeklyLoss * 52;
        const monthly = Math.round(yearly / 12);
        setMonthlyLoss(monthly);
        setYearlyLoss(yearly);
    }, [missedCalls, avgOrderValue]);

    return (
        <div className="w-full max-w-4xl mx-auto p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className="relative overflow-hidden rounded-3xl bg-neutral-900 border border-neutral-800 p-8 shadow-2xl"
            >
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-neutral-900 via-neutral-900 to-neutral-800 opacity-50 z-0" />

                <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                    {/* Inputs Section */}
                    <div className="space-y-8">
                        <div className="space-y-2">
                            <h2 className="text-3xl font-bold text-white flex items-center gap-2">
                                <Calculator className="w-8 h-8 text-blue-500" />
                                Lost Revenue Calculator
                            </h2>
                            <p className="text-neutral-400">
                                See how much money you're leaving on the table by missing calls.
                            </p>
                        </div>

                        <div className="space-y-6">
                            {/* Missed Calls Slider */}
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <label className="text-sm font-medium text-neutral-300">
                                        Missed Calls / Week
                                    </label>
                                    <span className="text-2xl font-bold text-blue-500">
                                        {missedCalls}
                                    </span>
                                </div>
                                <input
                                    type="range"
                                    min="0"
                                    max="50"
                                    step="1"
                                    value={missedCalls}
                                    onChange={(e) => setMissedCalls(Number(e.target.value))}
                                    className="w-full h-2 bg-neutral-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                                />
                                <div className="flex justify-between text-xs text-neutral-500">
                                    <span>0</span>
                                    <span>50</span>
                                </div>
                            </div>

                            {/* Avg Order Value Input */}
                            <div className="space-y-4">
                                <label className="text-sm font-medium text-neutral-300 block">
                                    Average Order Value ($)
                                </label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 font-medium">
                                        $
                                    </span>
                                    <input
                                        type="number"
                                        min="0"
                                        value={avgOrderValue}
                                        onChange={(e) => setAvgOrderValue(Number(e.target.value))}
                                        className="w-full bg-neutral-800 border border-neutral-700 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Results Section */}
                    <div className="relative">
                        <div className="absolute inset-0 bg-red-500/10 blur-3xl rounded-full" />
                        <div className="relative bg-neutral-950/50 backdrop-blur-sm border border-red-500/20 rounded-2xl p-8 text-center space-y-6">
                            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-red-500/10 text-red-500 mb-2">
                                <TrendingDown className="w-6 h-6" />
                            </div>

                            <div className="space-y-2">
                                <p className="text-neutral-400 font-medium uppercase tracking-wider text-sm">
                                    Estimated Monthly Loss
                                </p>
                                <motion.div
                                    key={monthlyLoss}
                                    initial={{ scale: 0.9, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="text-5xl font-bold text-red-500"
                                >
                                    ${monthlyLoss.toLocaleString()}
                                </motion.div>
                            </div>

                            <div className="pt-6 border-t border-white/5">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-neutral-400">Yearly Projection</span>
                                    <span className="text-white font-semibold">
                                        ${yearlyLoss.toLocaleString()}
                                    </span>
                                </div>
                            </div>

                            <div className="bg-red-500/10 rounded-lg p-3 flex items-start gap-3 text-left">
                                <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                                <p className="text-xs text-red-200/80 leading-relaxed">
                                    This is revenue going directly to your competitors. An AI receptionist captures 100% of these opportunities.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
