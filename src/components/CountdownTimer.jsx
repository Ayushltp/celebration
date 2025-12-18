import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { getTimeUntilBirthday, formatNumber } from '../utils/dateUtils';

/**
 * CountdownTimer - Elegant countdown timer to birthday
 */
const CountdownTimer = ({ onComplete = () => { } }) => {
    const [timeLeft, setTimeLeft] = useState(getTimeUntilBirthday());
    const containerRef = useRef(null);

    useEffect(() => {
        const timer = setInterval(() => {
            const newTime = getTimeUntilBirthday();
            setTimeLeft(newTime);

            if (newTime.total <= 0) {
                clearInterval(timer);
                onComplete();
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [onComplete]);

    // GSAP entrance animation
    useEffect(() => {
        if (!containerRef.current) return;

        const items = containerRef.current.querySelectorAll('.countdown-item');

        gsap.fromTo(items,
            { opacity: 0, y: 40, scale: 0.8 },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                stagger: 0.15,
                ease: 'back.out(1.7)',
                delay: 0.5,
            }
        );
    }, []);

    const timeUnits = [
        { label: 'Days', value: timeLeft.days },
        { label: 'Hours', value: timeLeft.hours },
        { label: 'Minutes', value: timeLeft.minutes },
        { label: 'Seconds', value: timeLeft.seconds },
    ];

    return (
        <div ref={containerRef} className="flex flex-wrap justify-center gap-3 md:gap-6 px-4">
            {timeUnits.map((unit, index) => (
                <div
                    key={unit.label}
                    className="countdown-item flex flex-col items-center"
                >
                    <div className="relative">
                        {/* Glow effect */}
                        <div className="absolute inset-0 bg-gradient-to-br from-romantic-500/30 to-purple-500/30 rounded-2xl blur-xl" />

                        {/* Main container */}
                        <div className="relative glass-card px-4 py-3 md:px-6 md:py-4 min-w-[70px] md:min-w-[90px]">
                            <AnimatePresence mode="popLayout">
                                <motion.span
                                    key={unit.value}
                                    initial={{ y: -20, opacity: 0, scale: 0.8 }}
                                    animate={{ y: 0, opacity: 1, scale: 1 }}
                                    exit={{ y: 20, opacity: 0, scale: 0.8 }}
                                    transition={{
                                        type: 'spring',
                                        stiffness: 300,
                                        damping: 30
                                    }}
                                    className="block text-3xl md:text-5xl font-bold text-gradient text-center"
                                >
                                    {formatNumber(unit.value)}
                                </motion.span>
                            </AnimatePresence>
                        </div>
                    </div>

                    <span className="mt-2 text-xs md:text-sm text-romantic-300/80 font-medium uppercase tracking-widest">
                        {unit.label}
                    </span>
                </div>
            ))}
        </div>
    );
};

export default CountdownTimer;
