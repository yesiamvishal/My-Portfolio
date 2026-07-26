import { useEffect, useState } from "react";

const NAME = "VISHAL JANGID";

export const IntroAnimation = () => {
    const [isVisible, setIsVisible] = useState(true);
    const [isExiting, setIsExiting] = useState(false);

    useEffect(() => {
        document.body.style.overflow = "hidden";

        const exitTimer = setTimeout(() => setIsExiting(true), 2200);
        const removeTimer = setTimeout(() => {
            setIsVisible(false);
            document.body.style.overflow = "";
        }, 2900);

        return () => {
            clearTimeout(exitTimer);
            clearTimeout(removeTimer);
            document.body.style.overflow = "";
        };
    }, []);

    if (!isVisible) return null;

    return (
        <div
            className={`fixed inset-0 z-[999] flex flex-col items-center justify-center bg-background transition-all duration-700 ease-in-out ${isExiting ? "opacity-0 scale-110 pointer-events-none" : "opacity-100"
                }`}
        >
            <div className="flex flex-wrap justify-center px-6">
                {NAME.split("").map((char, index) => (
                    <span
                        key={index}
                        className="intro-letter text-4xl md:text-6xl font-bold tracking-widest text-gradient"
                        style={{ animationDelay: `${index * 60}ms` }}
                    >
                        {char === " " ? "\u00A0\u00A0" : char}
                    </span>
                ))}
            </div>
            <div
                className="intro-subtitle mt-4 text-sm md:text-base text-muted-foreground tracking-[0.3em] uppercase"
                style={{ animationDelay: `${NAME.length * 60 + 300}ms` }}
            >
                Welcome to my portfolio
            </div>
        </div>
    );
};