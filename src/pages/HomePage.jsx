import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import TypingText from '../components/TypingText';
import CountdownTimer from '../components/CountdownTimer';
import AnimatedButton from '../components/AnimatedButton';
import { isBirthdayUnlocked } from '../utils/dateUtils';
import { FiHeart } from 'react-icons/fi';

/**
 * HomePage - Pre-birthday experience with countdown and unlock logic
 */
const HomePage = () => {
    const [isUnlocked, setIsUnlocked] = useState(isBirthdayUnlocked());
    const [showMessage, setShowMessage] = useState(false);
    const containerRef = useRef(null);
    const heartsRef = useRef(null);

    // Check unlock status periodically
    useEffect(() => {
        const checkInterval = setInterval(() => {
            if (isBirthdayUnlocked()) {
                setIsUnlocked(true);
                clearInterval(checkInterval);
            }
        }, 1000);

        return () => clearInterval(checkInterval);
    }, []);

    // GSAP background animation
    useEffect(() => {
        if (!containerRef.current) return;

        // Subtle gradient shift
        gsap.to(containerRef.current, {
            backgroundPosition: '100% 100%',
            duration: 20,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
        });
    }, []);

    // Create floating hearts
    useEffect(() => {
        if (!heartsRef.current) return;

        const createHeart = () => {
            const heart = document.createElement('div');
            heart.innerHTML = '💖';
            heart.className = 'floating-heart text-lg md:text-2xl';
            heart.style.left = `${Math.random() * 100}%`;
            heart.style.animationDuration = `${8 + Math.random() * 8}s`;
            heartsRef.current.appendChild(heart);

            setTimeout(() => {
                heart.remove();
            }, 16000);
        };

        const interval = setInterval(createHeart, 2000);

        // Create initial hearts
        for (let i = 0; i < 5; i++) {
            setTimeout(createHeart, i * 400);
        }

        return () => clearInterval(interval);
    }, []);

    const handleTypingComplete = () => {
        setShowMessage(true);
    };

    return (
        <div
            ref={containerRef}
            className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden px-4 py-8"
            style={{
                background: 'linear-gradient(135deg, #1a0a1a 0%, #2d1f3d 25%, #1a0a2e 50%, #2d1f3d 75%, #1a0a1a 100%)',
                backgroundSize: '200% 200%',
            }}
        >
            {/* Floating hearts background */}
            <div ref={heartsRef} className="romantic-bg" />

            {/* Ambient glow effects */}
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-romantic-500/20 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl" />

            {/* Main content */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 text-center max-w-2xl mx-auto"
            >
                {/* Decorative hearts */}
                <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="flex justify-center gap-2 mb-6"
                >
                    <FiHeart className="w-6 h-6 text-romantic-400 animate-pulse" />
                    <FiHeart className="w-8 h-8 text-romantic-300 animate-pulse" style={{ animationDelay: '0.2s' }} />
                    <FiHeart className="w-6 h-6 text-romantic-400 animate-pulse" style={{ animationDelay: '0.4s' }} />
                </motion.div>

                {/* Main headline */}
                <h1 className="headline-display text-gradient mb-6">
                    <TypingText
                        text="Something Special is Coming..."
                        speed={70}
                        delay={500}
                        onComplete={handleTypingComplete}
                    />
                </h1>

                {/* Subtitle with fade-in */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: showMessage ? 1 : 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-xl md:text-2xl text-romantic-200/80 font-light mb-12 font-display italic"
                >
                    For the most beautiful soul, Aditi ✨
                </motion.p>

                {/* Countdown or CTA Button */}
                {!isUnlocked ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.5, duration: 0.8 }}
                        className="space-y-8"
                    >
                        <p className="text-romantic-300/70 text-sm md:text-base uppercase tracking-widest">
                            The celebration begins in
                        </p>
                        <CountdownTimer onComplete={() => setIsUnlocked(true)} />

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 2.5 }}
                            className="text-romantic-400/60 text-sm mt-8"
                        >
                            6th January • Midnight
                        </motion.p>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                        className="space-y-6"
                    >
                        <p className="text-romantic-200/80 text-lg md:text-xl mb-8 font-script">
                            ✨ It's finally here! ✨
                        </p>
                        <AnimatedButton text="Aditi, click me 💖" />
                    </motion.div>
                )}
            </motion.div>

            {/* Bottom decorative element */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3 }}
                className="absolute bottom-8 text-romantic-500/30 text-sm"
            >
                Made with 💖
            </motion.div>
        </div>
    );
};

export default HomePage;
