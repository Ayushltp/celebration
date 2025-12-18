import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

// Your friend's lovable photos with unique romantic captions
const FRIEND_PHOTOS = [
    {
        id: 1,
        src: '/images/049109e4-25d2-4fdb-acb9-3a739f5518f8.jpg',
        alt: 'Memory 1',
        caption: "Your smile is my favorite hello and hardest goodbye 💫"
    },
    {
        id: 2,
        src: '/images/0cfb2e4c-9c54-4954-95e1-1cba544a7cee.jpg',
        alt: 'Memory 2',
        caption: "Every moment with you feels like a beautiful dream ✨"
    },
    {
        id: 3,
        src: '/images/53d6f8fa-702a-4c61-8355-7e69bb23b556.jpg',
        alt: 'Memory 3',
        caption: "You make ordinary days feel absolutely magical 🌟"
    },
    {
        id: 4,
        src: '/images/9dc33056-92e3-481b-b0d1-579498b96256.jpg',
        alt: 'Memory 4',
        caption: "Your laughter is the melody my heart dances to 🎵"
    },
    {
        id: 5,
        src: '/images/b9ae3485-2d6b-4f8c-b954-1ef13a0970f1.jpg',
        alt: 'Memory 5',
        caption: "Forever grateful for every second spent with you 💖"
    },
    {
        id: 6,
        src: '/images/f5cd32f5-c231-422e-ae30-6c1ad1fa50c8.jpg',
        alt: 'Memory 6',
        caption: "You're not just special, you're absolutely irreplaceable 👑"
    },
];

/**
 * PhotoGallery - Infinite sliding carousel with 3D flip animation on hover
 */
const PhotoGallery = ({ photos = FRIEND_PHOTOS }) => {
    const containerRef = useRef(null);
    const sliderRef = useRef(null);
    const animationRef = useRef(null);

    // Duplicate photos for seamless infinite loop (triple for smooth looping)
    const duplicatedPhotos = [...photos, ...photos, ...photos];

    // GSAP infinite sliding animation - LEFT TO RIGHT
    useEffect(() => {
        if (!sliderRef.current) return;

        const slider = sliderRef.current;
        const totalWidth = slider.scrollWidth / 3;

        gsap.set(slider, { x: -totalWidth });

        animationRef.current = gsap.to(slider, {
            x: 0,
            duration: 20,
            ease: 'none',
            repeat: -1,
            onRepeat: () => {
                gsap.set(slider, { x: -totalWidth });
            }
        });

        return () => {
            if (animationRef.current) {
                animationRef.current.kill();
            }
        };
    }, []);

    const handleMouseEnter = () => {
        if (animationRef.current) {
            animationRef.current.pause();
        }
    };

    const handleMouseLeave = () => {
        if (animationRef.current) {
            animationRef.current.resume();
        }
    };

    return (
        <div className="w-full py-8 overflow-hidden">
            <h3 className="text-center text-2xl md:text-3xl font-display text-romantic-200 mb-8">
                Your Lovable Photos 💕
            </h3>

            {/* Infinite Slider Container */}
            <div
                ref={containerRef}
                className="relative w-full overflow-hidden"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                style={{
                    maskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)',
                    WebkitMaskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)'
                }}
            >
                {/* Sliding Track */}
                <div
                    ref={sliderRef}
                    className="flex gap-6"
                    style={{ width: 'fit-content' }}
                >
                    {duplicatedPhotos.map((photo, index) => (
                        <div
                            key={`${photo.id}-${index}`}
                            className="flip-card relative flex-shrink-0 w-64 h-80 md:w-72 md:h-96 cursor-pointer group"
                            style={{ perspective: '1000px' }}
                        >
                            {/* Flip Card Inner */}
                            <div className="flip-card-inner relative w-full h-full transition-transform duration-700 ease-in-out group-hover:rotate-y-180"
                                style={{ transformStyle: 'preserve-3d' }}>

                                {/* Front Side - Photo */}
                                <div
                                    className="flip-card-front absolute inset-0 rounded-2xl overflow-hidden"
                                    style={{ backfaceVisibility: 'hidden' }}
                                >
                                    {/* Animated border glow */}
                                    <div
                                        className="absolute -inset-0.5 bg-gradient-to-r from-romantic-500 via-purple-500 to-romantic-500 rounded-2xl opacity-0 group-hover:opacity-75 blur-sm transition-opacity duration-500 z-0"
                                        style={{
                                            backgroundSize: '200% 200%',
                                            animation: 'gradient-shift 3s ease infinite'
                                        }}
                                    />

                                    {/* Photo */}
                                    <div className="relative w-full h-full rounded-2xl overflow-hidden">
                                        <img
                                            src={photo.src}
                                            alt={photo.alt}
                                            className="w-full h-full object-cover"
                                        />

                                        {/* Subtle gradient */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-romantic-900/40 via-transparent to-transparent" />

                                        {/* Flip hint */}
                                        <div className="absolute bottom-4 left-4 right-4 text-center">
                                            <span className="text-white/80 text-xs bg-romantic-900/50 px-3 py-1 rounded-full backdrop-blur-sm">
                                                ✨ Hover to flip ✨
                                            </span>
                                        </div>
                                    </div>

                                    {/* Border */}
                                    <div className="absolute inset-0 rounded-2xl border-2 border-romantic-500/30" />
                                </div>

                                {/* Back Side - Caption */}
                                <div
                                    className="flip-card-back absolute inset-0 rounded-2xl overflow-hidden"
                                    style={{
                                        backfaceVisibility: 'hidden',
                                        transform: 'rotateY(180deg)'
                                    }}
                                >
                                    {/* Animated border glow */}
                                    <div
                                        className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 via-romantic-500 to-purple-500 rounded-2xl opacity-75 blur-sm z-0"
                                        style={{
                                            backgroundSize: '200% 200%',
                                            animation: 'gradient-shift 3s ease infinite'
                                        }}
                                    />

                                    {/* Back content */}
                                    <div className="relative w-full h-full rounded-2xl bg-gradient-to-br from-romantic-900 via-purple-900 to-romantic-900 flex flex-col items-center justify-center p-6 text-center">
                                        {/* Decorative hearts */}
                                        <div className="absolute top-4 left-4 text-3xl animate-pulse">💖</div>
                                        <div className="absolute top-4 right-4 text-3xl animate-pulse" style={{ animationDelay: '0.5s' }}>💕</div>
                                        <div className="absolute bottom-4 left-4 text-2xl animate-pulse" style={{ animationDelay: '1s' }}>✨</div>
                                        <div className="absolute bottom-4 right-4 text-2xl animate-pulse" style={{ animationDelay: '0.7s' }}>🌟</div>

                                        {/* Caption */}
                                        <p className="text-romantic-100 text-lg md:text-xl font-display leading-relaxed">
                                            "{photo.caption}"
                                        </p>

                                        {/* Memory number */}
                                        <div className="mt-6 text-romantic-400/80 text-sm">
                                            Memory #{(index % photos.length) + 1}
                                        </div>
                                    </div>

                                    {/* Border */}
                                    <div className="absolute inset-0 rounded-2xl border-2 border-romantic-400/50" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <p className="text-center mt-8 text-romantic-300/60 text-sm">
                ✨ Hover on photos to see special messages ✨
            </p>

            {/* CSS for animations */}
            <style>{`
                @keyframes gradient-shift {
                    0%, 100% {
                        background-position: 0% 50%;
                    }
                    50% {
                        background-position: 100% 50%;
                    }
                }
                
                .group:hover .flip-card-inner {
                    transform: rotateY(180deg);
                }
                
                .rotate-y-180 {
                    transform: rotateY(180deg);
                }
            `}</style>
        </div>
    );
};

export default PhotoGallery;
