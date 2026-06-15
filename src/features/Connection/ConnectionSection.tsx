"use client";

import { motion } from "framer-motion";

export default function ConnectionSection() {
    // رسايل حب بتلخص رحلتكم، تقدري تعدليها وتكتبي أي كلام بينكم أو إيفيهات تخصكم
    const messages = [
        {
            id: 1,
            text: "Do you remember our first conversation? I had no idea you'd become my whole world.",
            align: "left"
        },
        {
            id: 2,
            text: "5 years of late-night calls, endless laughs, and sharing our biggest dreams.",
            align: "right"
        },
        {
            id: 3,
            text: "You're not just my partner; you're my best friend, my safe space, and my home.",
            align: "left"
        },
        {
            id: 4,
            text: "Even after all this time, I still get butterflies every time your name lights up my screen. 🦋",
            align: "right"
        },
        {
            id: 5,
            text: "I still remember the exact moment I realized I was completely and helplessly in love with you.",
            align: "left"
        },
        {
            id: 6,
            text: "You make the hard days so much easier and the good days absolutely magical.",
            align: "right"
        },
        {
            id: 7,
            text: "I am so incredibly proud of the man you are at 21. Watching you grow is my favorite privilege.",
            align: "left"
        },
        {
            id: 8,
            text: "And I promise to keep choosing you, every single day, for the rest of our lives.",
            align: "right"
        },
        {
            id: 9,
            text: "Thank you for being my greatest plot twist, Maro. Here is to forever! ❤️",
            align: "left"
        },
    ];
    return (
        <section
            id="connection"
            className="min-h-screen flex flex-col items-center justify-center relative bg-transparent py-24 px-4 z-10"
        >
            {/* عنوان السيكشن */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
            >
                <h2 className="text-3xl md:text-5xl font-bold text-rose-500 drop-shadow-[0_0_10px_rgba(244,63,94,0.4)] mb-4">
                    Our Connection 💬
                </h2>
                <p className="text-neutral-400 text-lg">
                    From the first "hello" to a million "I love you"s...
                </p>
            </motion.div>

            {/* محاكاة الشات (Chat Bubbles) */}
            <div className="w-full max-w-2xl flex flex-col gap-6">
                {messages.map((msg, index) => (
                    <motion.div
                        key={msg.id}
                        // الرسالة بتدخل من اليمين أو الشمال على حسب اتجاهها
                        initial={{ opacity: 0, x: msg.align === "left" ? -50 : 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6, delay: index * 0.2 }}
                        className={`flex ${msg.align === "left" ? "justify-start" : "justify-end"}`}
                    >
                        <div
                            className={`max-w-[85%] md:max-w-[75%] p-4 md:p-5 rounded-2xl text-sm md:text-base font-medium shadow-lg backdrop-blur-sm leading-relaxed tracking-wide ${msg.align === "left"
                                ? "bg-neutral-800/80 text-neutral-100 rounded-tl-sm border border-neutral-700/50" // ستايل الطرف الأول (رمادي غامق)
                                : "bg-rose-600/80 text-white rounded-tr-sm border border-rose-500/50 shadow-[0_0_15px_rgba(225,29,72,0.2)]" // ستايل الطرف التاني (روز مضيء)
                                }`}
                        >
                            {msg.text}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}