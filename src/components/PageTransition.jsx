import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

/**
 * PageTransition - GSAP-based page transition wrapper
 */
const PageTransition = ({ children }) => {
    const overlayRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        // Entrance animation
        const tl = gsap.timeline();

        if (overlayRef.current && contentRef.current) {
            tl.set(overlayRef.current, { scaleY: 1 })
                .to(overlayRef.current, {
                    scaleY: 0,
                    duration: 0.8,
                    ease: 'power4.inOut',
                    transformOrigin: 'top',
                })
                .fromTo(contentRef.current,
                    { opacity: 0, y: 30 },
                    { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
                    '-=0.4'
                );
        }

        return () => {
            tl.kill();
        };
    }, []);

    return (
        <>
            {/* Transition overlay */}
            <div
                ref={overlayRef}
                className="fixed inset-0 z-50 bg-gradient-to-b from-romantic-900 via-purple-900 to-romantic-900 origin-bottom"
                style={{ transformOrigin: 'bottom' }}
            />

            {/* Page content */}
            <motion.div
                ref={contentRef}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="relative z-10"
            >
                {children}
            </motion.div>
        </>
    );
};

export default PageTransition;
