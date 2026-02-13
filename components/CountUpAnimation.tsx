import React, { useState, useEffect, useRef } from 'react';

interface CountUpAnimationProps {
    initial?: number;
    target: number;
    duration?: number;
    prefix?: string;
    suffix?: string;
    separator?: string;
    decimals?: number;
}

const CountUpAnimation: React.FC<CountUpAnimationProps> = ({
    initial = 0,
    target,
    duration = 2000,
    prefix = '',
    suffix = '',
    separator = '.',
    decimals = 0,
}) => {
    const [count, setCount] = useState(initial);
    const elementRef = useRef<HTMLSpanElement>(null);
    const hasAnimated = useRef(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !hasAnimated.current) {
                    hasAnimated.current = true;

                    const startTime = Date.now();
                    const tick = () => {
                        const now = Date.now();
                        const progress = Math.min((now - startTime) / duration, 1);

                        // Ease out quart
                        const easeProgress = 1 - Math.pow(1 - progress, 4);

                        const currentCount = initial + (target - initial) * easeProgress;
                        setCount(currentCount);

                        if (progress < 1) {
                            requestAnimationFrame(tick);
                        } else {
                            setCount(target);
                        }
                    };

                    requestAnimationFrame(tick);
                }
            },
            { threshold: 0.2 } // Trigger when 20% visible
        );

        if (elementRef.current) {
            observer.observe(elementRef.current);
        }

        return () => observer.disconnect();
    }, [initial, target, duration]);

    const formattedNumber = count.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, separator);

    return (
        <span ref={elementRef}>
            {prefix}{formattedNumber}{suffix}
        </span>
    );
};

export default React.memo(CountUpAnimation);
