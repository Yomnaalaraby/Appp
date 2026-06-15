"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Mail, X, Heart } from "lucide-react";

export default function GrandFinaleSection() {
    const [selectedLetter, setSelectedLetter] = useState<number | null>(null);

    // الـ 3 جوابات بكلام طالع من القلب بيعبر عن رحلتكم، روحه، ومستقبلكم
    const letters = [
        {
            id: 1,
            title: "Letter 1: The Journey ⏳",
            envelopeText: "Open for a trip down memory lane...",
            greeting: "To my safe haven,",
            body: "Looking back at the last 5 years, I am in absolute awe of us. We grew up together, Maro. From the teenagers we were to the adults we are becoming, you have been my constant. You held my hand through every storm and celebrated every little victory with me. Thank you for making these 5 years the most beautiful chapters of my life. I wouldn't trade a single second of our journey.",
            signOff: "Forever yours, Yomna ❤️",
        },
        {
            id: 2,
            title: "Letter 2: My Soulmate ✨",
            envelopeText: "Open to read my heart...",
            greeting: "To the other half of my soul,",
            body: "I always thought people were exaggerating when they said they found their 'soulmate', until I realized what you are to me. You aren't just someone I love; you are a literal piece of my soul walking outside my body. When you hurt, I hurt. When you smile, my whole world lights up. I adore everything about you: your mind, your heart, and the way you look at me. You are my once-in-a-lifetime kind of love.",
            signOff: "Endlessly yours, Yomna ❤️",
        },
        {
            id: 3,
            title: "Letter 3: Your 21st & Beyond 💕 ",
            envelopeText: "Open for your birthday wish...",
            greeting: "To my 21-year-old boy,",
            body: "Happy 21st Birthday, my handsome! Seeing the man you are becoming fills my heart with so much pride. You are ambitious, kind, and so incredibly strong. As you step into this new year, I promise to be your biggest cheerleader, your resting place, and your partner in everything. Whatever the future holds, as long as I have you by my side, I know it's going to be beautiful.",
            signOff: "Happy Birthday, My Love ❤️",
        },
    ];

    return (
        <section
            id="finale"
            className="min-h-screen flex flex-col items-center justify-center relative bg-transparent py-24 px-4 z-10"
        >
            {/* العنوان */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
            >
                <h2 className="text-3xl md:text-5xl font-bold text-rose-500 drop-shadow-[0_0_10px_rgba(244,63,94,0.4)] mb-4">
                    Words Left Unspoken 💌
                </h2>
                <p className="text-neutral-400 text-lg">
                    3 letters for you. Click to open them...
                </p>
            </motion.div>

            {/* الجوابات المقفولة (Envelopes) */}
            <div className="flex flex-col md:flex-row gap-8 w-full max-w-4xl justify-center items-center">
                {letters.map((letter, index) => (
                    <motion.div
                        key={letter.id}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.2 }}
                        whileHover={{ scale: 1.05, y: -10 }}
                        onClick={() => setSelectedLetter(letter.id)}
                        className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 w-full md:w-1/3 flex flex-col items-center justify-center text-center cursor-pointer shadow-lg hover:shadow-[0_0_30px_rgba(225,29,72,0.15)] hover:border-rose-500/50 transition-all group"
                    >
                        <Mail size={48} className="text-neutral-500 group-hover:text-rose-500 transition-colors mb-4" />
                        <h3 className="text-xl font-bold text-neutral-200 mb-2 group-hover:text-white transition-colors">
                            {letter.title}
                        </h3>
                        <p className="text-neutral-500 text-sm italic group-hover:text-rose-300/70 transition-colors">
                            {letter.envelopeText}
                        </p>
                    </motion.div>
                ))}
            </div>

            {/* المودال (النافذة المنبثقة) للجواب المفتوح */}
            <AnimatePresence>
                {selectedLetter !== null && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                        {/* خلفية سودا شفافة بتغطي الموقع كله */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedLetter(null)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"
                        />

                        {/* الورقة المفتوحة */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, rotateX: 20 }}
                            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                            exit={{ opacity: 0, scale: 0.8, rotateX: -20 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="relative bg-neutral-100 w-full max-w-2xl rounded-sm p-8 md:p-12 shadow-[0_0_50px_rgba(244,63,94,0.3)] z-10 overflow-hidden"
                        >
                            {/* زرار الإغلاق */}
                            <button
                                onClick={() => setSelectedLetter(null)}
                                className="absolute top-4 right-4 text-neutral-400 hover:text-rose-600 transition-colors"
                            >
                                <X size={28} />
                            </button>

                            {/* تأثير ورقة الجواب القديمة */}
                            <div className="absolute top-0 left-0 w-full h-2 bg-rose-500/80"></div>

                            {/* محتوى الجواب */}
                            <div className="font-serif text-neutral-800">
                                <Heart size={32} className="text-rose-400 mb-6 mx-auto opacity-50" />

                                <h4 className="text-xl md:text-2xl font-bold text-rose-700 mb-6">
                                    {letters.find((l) => l.id === selectedLetter)?.greeting}
                                </h4>

                                <p className="text-base md:text-lg leading-relaxed text-neutral-700 mb-8 whitespace-pre-line">
                                    {letters.find((l) => l.id === selectedLetter)?.body}
                                </p>

                                <p className="text-lg font-bold text-rose-600 text-right font-signature">
                                    {letters.find((l) => l.id === selectedLetter)?.signOff}
                                </p>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}