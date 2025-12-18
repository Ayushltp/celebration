import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiVolume2, FiVolumeX, FiMusic } from 'react-icons/fi';
import gsap from 'gsap';

/**
 * MusicPlayer - Background music with AUTO-PLAY
 * Tries to play immediately, falls back to first user interaction
 */
const MusicPlayer = ({ src = '/Song/happy-birthday-357371.mp3' }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [showPrompt, setShowPrompt] = useState(true);
    const audioRef = useRef(null);
    const buttonRef = useRef(null);
    const hasTriedAutoPlay = useRef(false);

    // Try to auto-play music when component mounts
    useEffect(() => {
        if (hasTriedAutoPlay.current) return;
        hasTriedAutoPlay.current = true;

        const tryAutoPlay = () => {
            if (audioRef.current && !isPlaying) {
                audioRef.current.volume = 0.5;
                audioRef.current.play()
                    .then(() => {
                        setIsPlaying(true);
                        setShowPrompt(false);
                        // Remove event listeners once playing
                        removeAutoPlayListeners();
                    })
                    .catch(err => {
                        console.log('Auto-play blocked, waiting for user interaction');
                    });
            }
        };

        // Function to handle any user interaction for autoplay fallback
        const handleUserInteraction = () => {
            if (!isPlaying && audioRef.current) {
                audioRef.current.volume = 0.5;
                audioRef.current.play()
                    .then(() => {
                        setIsPlaying(true);
                        setShowPrompt(false);
                        removeAutoPlayListeners();
                    })
                    .catch(err => console.log('Play failed:', err));
            }
        };

        const removeAutoPlayListeners = () => {
            document.removeEventListener('click', handleUserInteraction);
            document.removeEventListener('touchstart', handleUserInteraction);
            document.removeEventListener('keydown', handleUserInteraction);
            document.removeEventListener('scroll', handleUserInteraction);
        };

        // Try autoplay immediately
        setTimeout(tryAutoPlay, 100);

        // Add fallback listeners for first user interaction
        document.addEventListener('click', handleUserInteraction, { once: true });
        document.addEventListener('touchstart', handleUserInteraction, { once: true });
        document.addEventListener('keydown', handleUserInteraction, { once: true });
        document.addEventListener('scroll', handleUserInteraction, { once: true });

        return () => {
            removeAutoPlayListeners();
        };
    }, []);

    // GSAP entrance animation
    useEffect(() => {
        if (!buttonRef.current) return;

        gsap.fromTo(buttonRef.current,
            { opacity: 0, scale: 0, y: 20 },
            {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.6,
                delay: 0.5,
                ease: 'back.out(1.7)'
            }
        );
    }, []);

    const handlePlayMusic = () => {
        if (audioRef.current) {
            audioRef.current.volume = 0.5;
            audioRef.current.play()
                .then(() => {
                    setIsPlaying(true);
                    setShowPrompt(false);
                })
                .catch(err => {
                    console.log('Audio play failed:', err);
                });
        }
    };

    const toggleMute = () => {
        if (audioRef.current) {
            audioRef.current.muted = !audioRef.current.muted;
            setIsMuted(!isMuted);
        }
    };

    const handleClick = () => {
        if (!isPlaying) {
            handlePlayMusic();
        } else {
            toggleMute();
        }
    };

    return (
        <>
            {/* Hidden audio element with autoplay attempt */}
            <audio ref={audioRef} loop preload="auto" autoPlay>
                <source src={src} type="audio/mpeg" />
            </audio>

            {/* Music control button */}
            <motion.div
                ref={buttonRef}
                className="fixed bottom-6 right-6 z-50"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
            >
                <button
                    onClick={handleClick}
                    className="music-player w-14 h-14 rounded-full flex items-center justify-center
                     text-white shadow-lg shadow-romantic-500/30
                     hover:shadow-xl hover:shadow-romantic-500/40
                     transition-all duration-300
                     focus:outline-none focus:ring-2 focus:ring-romantic-400"
                    aria-label={isPlaying ? (isMuted ? 'Unmute music' : 'Mute music') : 'Play music'}
                >
                    <AnimatePresence mode="wait">
                        {!isPlaying ? (
                            <motion.div
                                key="play"
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.5 }}
                            >
                                <FiMusic className="w-6 h-6" />
                            </motion.div>
                        ) : isMuted ? (
                            <motion.div
                                key="muted"
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.5 }}
                            >
                                <FiVolumeX className="w-6 h-6" />
                            </motion.div>
                        ) : (
                            <motion.div
                                key="playing"
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.5 }}
                            >
                                <FiVolume2 className="w-6 h-6" />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Pulse ring when not playing */}
                    {!isPlaying && (
                        <span className="absolute inset-0 rounded-full bg-romantic-500/30 animate-ping" />
                    )}
                </button>

                {/* Initial prompt tooltip */}
                <AnimatePresence>
                    {showPrompt && !isPlaying && (
                        <motion.div
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 10 }}
                            className="absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap
                         bg-romantic-900/90 text-romantic-200 text-sm px-3 py-2 rounded-lg
                         backdrop-blur-sm border border-romantic-500/30"
                        >
                            🎵 Click anywhere to play music
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </>
    );
};

export default MusicPlayer;
