import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const BALLOON_COLORS = [
    '#ec4899', // pink
    '#a855f7', // purple  
    '#f472b6', // light pink
    '#c084fc', // light purple
    '#fbbf24', // gold
    '#f9a8d4', // soft pink
];

/**
 * FloatingBalloons - Continuous GSAP floating balloon animations
 */
const FloatingBalloons = ({ count = 12 }) => {
    const containerRef = useRef(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const balloons = containerRef.current.querySelectorAll('.balloon');
        const timelines = [];

        balloons.forEach((balloon, index) => {
            // Initial position animation
            gsap.set(balloon, {
                x: `${Math.random() * 100}vw`,
                y: `${100 + Math.random() * 20}vh`,
                scale: 0.6 + Math.random() * 0.6,
                rotation: -15 + Math.random() * 30,
            });

            // Create floating timeline
            const tl = gsap.timeline({ repeat: -1, delay: index * 0.3 });

            tl.to(balloon, {
                y: `-${120 + Math.random() * 30}vh`,
                x: `+=${-50 + Math.random() * 100}`,
                rotation: `+=${-30 + Math.random() * 60}`,
                duration: 8 + Math.random() * 6,
                ease: 'none',
            });

            // Add wobble animation
            gsap.to(balloon, {
                x: `+=${-20 + Math.random() * 40}`,
                rotation: `+=${-10 + Math.random() * 20}`,
                duration: 2 + Math.random() * 2,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
            });

            timelines.push(tl);
        });

        return () => {
            timelines.forEach(tl => tl.kill());
        };
    }, [count]);

    return (
        <div ref={containerRef} className="fixed inset-0 pointer-events-none overflow-hidden z-10">
            {Array.from({ length: count }).map((_, i) => (
                <div
                    key={i}
                    className="balloon absolute"
                    style={{ left: `${(i / count) * 100}%` }}
                >
                    {/* Balloon body */}
                    <svg
                        width="60"
                        height="80"
                        viewBox="0 0 60 80"
                        className="drop-shadow-lg"
                    >
                        {/* Balloon */}
                        <ellipse
                            cx="30"
                            cy="30"
                            rx="28"
                            ry="32"
                            fill={BALLOON_COLORS[i % BALLOON_COLORS.length]}
                            opacity="0.9"
                        />
                        {/* Highlight */}
                        <ellipse
                            cx="20"
                            cy="20"
                            rx="8"
                            ry="10"
                            fill="white"
                            opacity="0.4"
                        />
                        {/* Knot */}
                        <polygon
                            points="26,60 30,65 34,60"
                            fill={BALLOON_COLORS[i % BALLOON_COLORS.length]}
                        />
                        {/* String */}
                        <path
                            d="M30 65 Q28 72 30 80 Q32 88 30 95"
                            stroke={BALLOON_COLORS[i % BALLOON_COLORS.length]}
                            strokeWidth="1.5"
                            fill="none"
                            opacity="0.6"
                        />
                    </svg>
                </div>
            ))}
        </div>
    );
};

export default FloatingBalloons;
