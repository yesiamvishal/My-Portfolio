import { useEffect, useRef, useState } from "react";

export const RevealOnScroll = ({ children, className = "", delay = 0 }) => {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(node);
                }
            },
            { threshold: 0.05, rootMargin: "0px 0px -10% 0px" }
        );

        observer.observe(node);

        const fallbackTimer = setTimeout(() => {
            setIsVisible(true);
        }, 1200);

        return () => {
            observer.disconnect();
            clearTimeout(fallbackTimer);
        };
    }, []);

    return (
        <div
            ref={ref}
            className={`reveal-on-scroll ${isVisible ? "reveal-visible" : ""} ${className}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
};