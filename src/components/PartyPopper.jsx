import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * PartyPopper - Animated party popper burst effect
 */
const PartyPopper = ({ side = 'left', delay = 0 }) => {
    const containerRef = useRef(null);
    const particlesRef = useRef([]);

    useEffect(() => {
        if (!containerRef.current) return;

        const particles = containerRef.current.querySelectorAll('.particle');
        const popper = containerRef.current.querySelector('.popper');

        const tl = gsap.timeline({ delay });

        // Popper shake
        tl.to(popper, {
            rotation: side === 'left' ? -15 : 15,
            duration: 0.1,
            ease: 'power2.out',
        }).to(popper, {
            rotation: side === 'left' ? 10 : -10,
            duration: 0.1,
            ease: 'power2.out',
        }).to(popper, {
            rotation: 0,
            duration: 0.15,
            ease: 'elastic.out(1, 0.3)',
        });

        // Particle explosion
        particles.forEach((particle, i) => {
            const angle = (i / particles.length) * 180 - 90;
            const distance = 100 + Math.random() * 150;
            const xDir = side === 'left' ? 1 : -1;

            gsap.set(particle, {
                opacity: 0,
                scale: 0,
                x: 0,
                y: 0,
            });

            tl.to(particle, {
                opacity: 1,
                scale: 0.5 + Math.random() * 1,
                x: xDir * Math.cos(angle * Math.PI / 180) * distance,
                y: -Math.sin(angle * Math.PI / 180) * distance + Math.random() * 50,
                rotation: Math.random() * 720,
                duration: 0.6,
                ease: 'power2.out',
            }, delay + 0.2);

            // Fall down
            tl.to(particle, {
                y: `+=${200 + Math.random() * 100}`,
                opacity: 0,
                duration: 1.5,
                ease: 'power1.in',
            }, '-=0.3');
        });

        return () => {
            tl.kill();
        };
    }, [side, delay]);

    const particleColors = ['#ec4899', '#a855f7', '#fbbf24', '#f472b6', '#c084fc', '#10b981'];

    return (
        <div
            ref={containerRef}
            className={`fixed ${side === 'left' ? 'left-4 md:left-8' : 'right-4 md:right-8'} bottom-20 z-30`}
        >
            {/* Party Popper */}
            <div className="popper text-4xl md:text-6xl">
                {side === 'left' ? '🎉' : '🎊'}
            </div>

            {/* Particles */}
            {Array.from({ length: 20 }).map((_, i) => (
                <div
                    key={i}
                    className="particle absolute top-0 left-1/2"
                    style={{
                        width: `${6 + Math.random() * 8}px`,
                        height: `${6 + Math.random() * 8}px`,
                        backgroundColor: particleColors[i % particleColors.length],
                        borderRadius: Math.random() > 0.5 ? '50%' : '2px',
                    }}
                />
            ))}
        </div>
    );
};

export default PartyPopper;
