import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { FiHeart } from 'react-icons/fi';

/**
 * AnimatedButton - CTA button with GSAP glow, pulse animations, and music playback
 */
const AnimatedButton = ({
    text = "Aditi, click me",
    onClick,
    to = '/celebration',
    className = '',
    musicSrc = '/Song/happy-birthday-357371.mp3'
}) => {
    const navigate = useNavigate();
    const buttonRef = useRef(null);
    const glowRef = useRef(null);
    const audioRef = useRef(null);

    // GSAP glow loop animation
    useEffect(() => {
        if (!buttonRef.current || !glowRef.current) return;

        // Create glow timeline
        const glowTl = gsap.timeline({ repeat: -1, yoyo: true });

        glowTl.to(glowRef.current, {
            scale: 1.15,
            opacity: 0.8,
            duration: 1.5,
            ease: 'power2.inOut',
        }).to(glowRef.current, {
            scale: 1,
            opacity: 0.5,
            duration: 1.5,
            ease: 'power2.inOut',
        });

        // Pulse animation on button
        const pulseTl = gsap.timeline({ repeat: -1 });
        pulseTl.to(buttonRef.current, {
            scale: 1.02,
            duration: 1,
            ease: 'power1.inOut',
        }).to(buttonRef.current, {
            scale: 1,
            duration: 1,
            ease: 'power1.inOut',
        });

        // Entrance animation
        gsap.fromTo(buttonRef.current,
            { opacity: 0, y: 30, scale: 0.9 },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                ease: 'back.out(1.7)',
                delay: 0.3
            }
        );

        return () => {
            glowTl.kill();
            pulseTl.kill();
        };
    }, []);

    // Play music when button is clicked
    const playMusic = () => {
        if (audioRef.current) {
            audioRef.current.volume = 0.5;
            audioRef.current.play().catch(err => {
                console.log('Audio autoplay prevented:', err);
            });
        }
    };

    const handleClick = () => {
        // Play the romantic music immediately
        playMusic();

        // Button click animation
        const tl = gsap.timeline({
            onComplete: () => {
                if (onClick) onClick();
                navigate(to);
            }
        });

        tl.to(buttonRef.current, {
            scale: 0.95,
            duration: 0.1,
            ease: 'power2.in',
        }).to(buttonRef.current, {
            scale: 1.1,
            duration: 0.2,
            ease: 'power2.out',
        }).to(buttonRef.current, {
            scale: 20,
            opacity: 0,
            duration: 0.6,
            ease: 'power3.in',
        });
    };

    return (
        <>
            {/* Hidden audio element for music playback */}
            <audio ref={audioRef} preload="auto" loop>
                <source src={musicSrc} type="audio/mpeg" />
            </audio>

            <motion.div
                className={`relative inline-block ${className}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
            >
                {/* Glow layer */}
                <div
                    ref={glowRef}
                    className="absolute inset-0 bg-gradient-to-r from-romantic-500 via-purple-500 to-romantic-500 rounded-full blur-2xl opacity-50"
                />

                {/* Main button */}
                <button
                    ref={buttonRef}
                    onClick={handleClick}
                    className="relative btn-glow flex items-center gap-3 px-8 py-4 md:px-12 md:py-5 
                       bg-gradient-to-r from-romantic-500 via-purple-500 to-romantic-500 
                       rounded-full text-white font-semibold text-lg md:text-xl
                       shadow-lg shadow-romantic-500/30
                       hover:shadow-xl hover:shadow-romantic-500/40
                       transition-shadow duration-300
                       focus:outline-none focus:ring-2 focus:ring-romantic-400 focus:ring-offset-2 focus:ring-offset-transparent"
                >
                    <FiHeart className="w-5 h-5 md:w-6 md:h-6 animate-pulse" />
                    <span className="relative z-10">{text}</span>
                    <FiHeart className="w-5 h-5 md:w-6 md:h-6 animate-pulse" />
                </button>

                {/* Music hint */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5 }}
                    className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-romantic-400/60 text-xs"
                >
                    🎵 Tap for a surprise
                </motion.div>
            </motion.div>
        </>
    );
};

export default AnimatedButton;
