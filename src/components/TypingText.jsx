import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * TypingText - Cinematic typing animation component
 * @param {Object} props
 * @param {string} props.text - Text to type out
 * @param {number} props.speed - Typing speed in ms per character
 * @param {number} props.delay - Initial delay before typing starts
 * @param {string} props.className - Additional CSS classes
 * @param {boolean} props.showCursor - Whether to show blinking cursor
 * @param {Function} props.onComplete - Callback when typing completes
 */
const TypingText = ({
    text,
    speed = 80,
    delay = 0,
    className = '',
    showCursor = true,
    onComplete = () => { },
    cursorChar = '|'
}) => {
    const [displayedText, setDisplayedText] = useState('');
    const [isComplete, setIsComplete] = useState(false);
    const containerRef = useRef(null);
    const cursorRef = useRef(null);

    useEffect(() => {
        let timeoutId;
        let charIndex = 0;

        const typeNextChar = () => {
            if (charIndex < text.length) {
                setDisplayedText(text.slice(0, charIndex + 1));
                charIndex++;
                timeoutId = setTimeout(typeNextChar, speed);
            } else {
                setIsComplete(true);
                onComplete();
            }
        };

        // Initial delay before starting
        timeoutId = setTimeout(typeNextChar, delay);

        return () => {
            clearTimeout(timeoutId);
        };
    }, [text, speed, delay, onComplete]);

    // GSAP cursor animation
    useEffect(() => {
        if (!cursorRef.current || !showCursor) return;

        const tl = gsap.timeline({ repeat: -1 });
        tl.to(cursorRef.current, {
            opacity: 0,
            duration: 0.5,
            ease: 'power2.inOut',
        }).to(cursorRef.current, {
            opacity: 1,
            duration: 0.5,
            ease: 'power2.inOut',
        });

        return () => {
            tl.kill();
        };
    }, [showCursor]);

    // Entrance animation for container
    useEffect(() => {
        if (!containerRef.current) return;

        gsap.fromTo(containerRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, delay: delay / 1000 }
        );
    }, [delay]);

    return (
        <span ref={containerRef} className={`inline-block ${className}`}>
            <span className="whitespace-pre-wrap">{displayedText}</span>
            {showCursor && (
                <span
                    ref={cursorRef}
                    className={`inline-block ml-1 font-light text-romantic-400 ${isComplete ? 'opacity-100' : ''}`}
                >
                    {cursorChar}
                </span>
            )}
        </span>
    );
};

export default TypingText;
