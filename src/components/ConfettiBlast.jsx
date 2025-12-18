import ReactConfetti from 'react-confetti';
import { useState, useEffect } from 'react';

/**
 * ConfettiBlast - Celebration confetti effect on mount
 */
const ConfettiBlast = ({ duration = 5000 }) => {
    const [windowSize, setWindowSize] = useState({
        width: typeof window !== 'undefined' ? window.innerWidth : 1200,
        height: typeof window !== 'undefined' ? window.innerHeight : 800,
    });
    const [isActive, setIsActive] = useState(true);
    const [numberOfPieces, setNumberOfPieces] = useState(300);

    useEffect(() => {
        const handleResize = () => {
            setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight,
            });
        };

        window.addEventListener('resize', handleResize);

        // Gradually reduce confetti
        const reduceTimer = setTimeout(() => {
            setNumberOfPieces(100);
        }, duration * 0.6);

        // Stop confetti after duration
        const stopTimer = setTimeout(() => {
            setIsActive(false);
        }, duration);

        return () => {
            window.removeEventListener('resize', handleResize);
            clearTimeout(reduceTimer);
            clearTimeout(stopTimer);
        };
    }, [duration]);

    if (!isActive) return null;

    return (
        <div className="confetti-container">
            <ReactConfetti
                width={windowSize.width}
                height={windowSize.height}
                numberOfPieces={numberOfPieces}
                recycle={false}
                gravity={0.2}
                colors={[
                    '#ec4899', // pink
                    '#a855f7', // purple
                    '#f472b6', // light pink
                    '#c084fc', // light purple
                    '#fbbf24', // gold
                    '#f9a8d4', // soft pink
                    '#fcd34d', // warm yellow
                    '#e879f9', // fuchsia
                ]}
                confettiSource={{
                    x: windowSize.width / 2,
                    y: 0,
                    w: windowSize.width,
                    h: 0,
                }}
                initialVelocityX={{ min: -15, max: 15 }}
                initialVelocityY={{ min: 5, max: 20 }}
            />
        </div>
    );
};

export default ConfettiBlast;
