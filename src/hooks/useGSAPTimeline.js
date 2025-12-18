import { useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';

/**
 * Custom hook for creating reusable GSAP timelines with automatic cleanup
 * @param {Object} options - Configuration options
 * @returns {Object} Timeline ref and control methods
 */
export const useGSAPTimeline = (options = {}) => {
    const timelineRef = useRef(null);
    const { paused = true, repeat = 0, yoyo = false, defaults = {} } = options;

    useEffect(() => {
        // Create timeline with options
        timelineRef.current = gsap.timeline({
            paused,
            repeat,
            yoyo,
            defaults: {
                ease: 'power2.out',
                duration: 0.6,
                ...defaults,
            },
        });

        // Cleanup on unmount
        return () => {
            if (timelineRef.current) {
                timelineRef.current.kill();
            }
        };
    }, [paused, repeat, yoyo]);

    const play = useCallback(() => {
        if (timelineRef.current) {
            timelineRef.current.play();
        }
    }, []);

    const pause = useCallback(() => {
        if (timelineRef.current) {
            timelineRef.current.pause();
        }
    }, []);

    const restart = useCallback(() => {
        if (timelineRef.current) {
            timelineRef.current.restart();
        }
    }, []);

    const reverse = useCallback(() => {
        if (timelineRef.current) {
            timelineRef.current.reverse();
        }
    }, []);

    return {
        timeline: timelineRef,
        play,
        pause,
        restart,
        reverse,
    };
};

/**
 * Hook for GSAP scroll trigger animations
 * @param {React.RefObject} ref - Element ref
 * @param {Object} animationProps - GSAP animation properties
 */
export const useScrollAnimation = (ref, animationProps = {}) => {
    useEffect(() => {
        if (!ref.current) return;

        const element = ref.current;

        gsap.fromTo(element,
            { opacity: 0, y: 50, ...animationProps.from },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: element,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse',
                },
                ...animationProps.to,
            }
        );

        return () => {
            gsap.killTweensOf(element);
        };
    }, [ref, animationProps]);
};

/**
 * Hook for entrance animations
 * @param {React.RefObject} ref - Element ref
 * @param {Object} options - Animation options
 */
export const useEntranceAnimation = (ref, options = {}) => {
    const { delay = 0, duration = 0.8, y = 30, stagger = 0 } = options;

    useEffect(() => {
        if (!ref.current) return;

        const elements = stagger > 0 ? ref.current.children : ref.current;

        gsap.fromTo(elements,
            { opacity: 0, y },
            {
                opacity: 1,
                y: 0,
                duration,
                delay,
                stagger,
                ease: 'power3.out',
            }
        );

        return () => {
            gsap.killTweensOf(elements);
        };
    }, [ref, delay, duration, y, stagger]);
};

export default useGSAPTimeline;
