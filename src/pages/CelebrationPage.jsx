import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import ConfettiBlast from '../components/ConfettiBlast';
import FloatingBalloons from '../components/FloatingBalloons';
import PartyPopper from '../components/PartyPopper';
import PhotoGallery from '../components/PhotoGallery';
import MusicPlayer from '../components/MusicPlayer';
import TypingText from '../components/TypingText';
import { FiHeart, FiStar } from 'react-icons/fi';

/**
 * CelebrationPage - Main birthday celebration with all effects
 */
const CelebrationPage = () => {
    const [showMessage, setShowMessage] = useState(false);
    const [showGallery, setShowGallery] = useState(false);
    const headlineRef = useRef(null);
    const messageRef = useRef(null);
    const containerRef = useRef(null);

    // GSAP headline animation
    useEffect(() => {
        if (!headlineRef.current) return;

        const tl = gsap.timeline({ delay: 0.5 });

        tl.fromTo(headlineRef.current,
            { opacity: 0, scale: 0.5, y: 50 },
            {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 1.2,
                ease: 'elastic.out(1, 0.5)'
            }
        );

        // Add shimmer effect
        gsap.to(headlineRef.current, {
            backgroundPosition: '200% center',
            duration: 3,
            repeat: -1,
            ease: 'none',
        });

        // Show message after headline
        setTimeout(() => setShowMessage(true), 2000);
        // Show gallery after message
        setTimeout(() => setShowGallery(true), 4000);
    }, []);

    // Message fade-in animation
    useEffect(() => {
        if (!messageRef.current || !showMessage) return;

        const paragraphs = messageRef.current.querySelectorAll('p');

        gsap.fromTo(paragraphs,
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.3,
                ease: 'power3.out',
            }
        );
    }, [showMessage]);

    // Birthday messages
    const birthdayMessages = [
        "On this special day, I want you to know how much you mean to me.",
        "Your smile lights up my world, your kindness inspires everyone around you.",
        "May this year bring you all the happiness, love, and dreams come true.",
        "You deserve all the beautiful things life has to offer. Happy Birthday! 💖"
    ];

    return (
        <div
            ref={containerRef}
            className="min-h-screen w-full relative overflow-x-hidden"
            style={{
                background: 'linear-gradient(135deg, #1a0a2e 0%, #2d1033 25%, #1a1a3e 50%, #2d1033 75%, #1a0a2e 100%)',
            }}
        >
            {/* Confetti blast */}
            <ConfettiBlast duration={8000} />

            {/* Floating balloons */}
            <FloatingBalloons count={15} />

            {/* Party poppers */}
            <PartyPopper side="left" delay={0.5} />
            <PartyPopper side="right" delay={0.8} />

            {/* Music player */}
            <MusicPlayer />

            {/* Ambient glow effects */}
            <div className="fixed top-1/4 left-1/4 w-96 h-96 bg-romantic-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="fixed bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-romantic-500/5 to-transparent rounded-full pointer-events-none" />

            {/* Main content */}
            <div className="relative z-20 flex flex-col items-center pt-16 pb-24 px-4">
                {/* Decorative stars */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="flex gap-4 mb-8"
                >
                    <FiStar className="w-6 h-6 text-warm-400 animate-pulse" />
                    <FiStar className="w-8 h-8 text-warm-300 animate-pulse" style={{ animationDelay: '0.3s' }} />
                    <FiStar className="w-6 h-6 text-warm-400 animate-pulse" style={{ animationDelay: '0.6s' }} />
                </motion.div>

                {/* Main headline */}
                <h1
                    ref={headlineRef}
                    className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-center mb-4
                     bg-gradient-to-r from-romantic-300 via-purple-300 to-romantic-300 
                     bg-clip-text text-transparent bg-[length:200%_auto]"
                    style={{ backgroundSize: '200% auto' }}
                >
                    Happy Birthday<br />
                    <span className="font-script text-6xl md:text-8xl lg:text-9xl">Aditi!</span>
                </h1>

                {/* Sparkle emoji decoration */}
                <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1, type: 'spring' }}
                    className="text-4xl md:text-5xl mb-12"
                >
                    🎂 🎁 🌟 🎈 💐
                </motion.div>

                {/* Birthday cake animation */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5, duration: 0.8 }}
                    className="relative mb-12"
                >
                    <div className="text-8xl md:text-9xl">🎂</div>
                    {/* Candle glow effect */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-warm-400 rounded-full blur-lg animate-pulse" />
                </motion.div>

                {/* Emotional message section */}
                <motion.div
                    ref={messageRef}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: showMessage ? 1 : 0 }}
                    className="max-w-2xl mx-auto text-center space-y-6 mb-16"
                >
                    {birthdayMessages.map((message, index) => (
                        <p
                            key={index}
                            className={`text-lg md:text-xl leading-relaxed ${index === birthdayMessages.length - 1
                                    ? 'text-romantic-200 font-semibold'
                                    : 'text-romantic-300/80'
                                }`}
                        >
                            {message}
                        </p>
                    ))}
                </motion.div>

                {/* Decorative divider */}
                <motion.div
                    initial={{ opacity: 0, scaleX: 0 }}
                    animate={{ opacity: showGallery ? 1 : 0, scaleX: showGallery ? 1 : 0 }}
                    transition={{ duration: 0.8 }}
                    className="w-32 h-px bg-gradient-to-r from-transparent via-romantic-400 to-transparent mb-16"
                />

                {/* Photo gallery */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: showGallery ? 1 : 0 }}
                    transition={{ duration: 0.8 }}
                    className="w-full"
                >
                    <PhotoGallery />
                </motion.div>

                {/* Final message */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: showGallery ? 1 : 0, y: showGallery ? 0 : 30 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="text-center mt-16 space-y-4"
                >
                    <p className="text-romantic-300/60 text-sm uppercase tracking-widest">
                        With all my love
                    </p>
                    <div className="flex items-center justify-center gap-2">
                        <FiHeart className="w-5 h-5 text-romantic-400" />
                        <span className="text-xl text-romantic-200 font-script">Forever & Always</span>
                        <FiHeart className="w-5 h-5 text-romantic-400" />
                    </div>
                </motion.div>
            </div>

            {/* Footer */}
            <motion.footer
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 5 }}
                className="absolute bottom-4 left-0 right-0 text-center text-romantic-500/30 text-sm"
            >
                Made with 💖 especially for you
            </motion.footer>
        </div>
    );
};

export default CelebrationPage;
