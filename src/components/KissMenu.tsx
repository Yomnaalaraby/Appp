"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, X } from "lucide-react";

export default function KissMenu() {
    const [isOpen, setIsOpen] = useState(false);
    const [videoType, setVideoType] = useState<"cute" | "naughty" | null>(null);

    return (
        <>
            {/* الزرار الثابت في أعلى اليمين */}
            <div className="fixed top-6 right-6 z-50 flex flex-col items-end gap-2">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="flex items-center gap-2 bg-linear-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white px-4 py-2 rounded-full shadow-lg font-medium transition-all transform hover:scale-105"
                >
                    <Heart size={18} fill="currentColor" className="animate-pulse" />
                    <span>Get a Kiss 💋</span>
                </button>

                {/* المنيو المنسدلة للاختيارات */}
                <AnimatePresence>
                    {isOpen && !videoType && (
                        <motion.div
                            initial={{ opacity: 0, y: -10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.95 }}
                            className="bg-neutral-900/90 backdrop-blur-md border border-neutral-800 p-2 rounded-2xl shadow-xl w-40 flex flex-col gap-1"
                        >
                            <button
                                onClick={() => setVideoType("cute")}
                                className="w-full text-left px-3 py-2 rounded-xl text-sm text-pink-400 hover:bg-pink-500/10 transition-colors"
                            >
                                Cute Mode ✨
                            </button>
                            <button
                                onClick={() => setVideoType("naughty")}
                                className="w-full text-left px-3 py-2 rounded-xl text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                            >
                                Naughty Mode 😼
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* شاشة عرض الفيديوهات (The Video Modal) */}
            <AnimatePresence>
                {videoType && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        {/* الخلفية المظلمة */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => { setVideoType(null); setIsOpen(false); }}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        />

                        {/* صندوق الفيديو */}
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative bg-neutral-900 border border-neutral-800 p-4 rounded-3xl max-w-sm w-full shadow-2xl z-10 overflow-hidden"
                        >
                            <button
                                onClick={() => { setVideoType(null); setIsOpen(false); }}
                                className="absolute top-3 right-3 text-neutral-400 hover:text-white bg-neutral-800 p-1.5 rounded-full transition-colors"
                            >
                                <X size={18} />
                            </button>

                            <div className="mt-6 rounded-2xl overflow-hidden aspect-video bg-black">
                                <video
                                    src={videoType === "cute" ? "/videos/cute-cat.mp4" : "/videos/naughty-cat.mp4"}
                                    autoPlay
                                    controls
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <p className="text-center text-sm text-neutral-400 mt-3 font-medium">
                                {videoType === "cute" ? "Muah! 😘" : "اتأدب يا ولد 😠"}
                            </p>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}