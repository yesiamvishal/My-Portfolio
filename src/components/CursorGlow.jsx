import { useEffect, useState } from "react";

export const CursorGlow = () => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleMouseMove = (e) => {
            setPosition({ x: e.clientX, y: e.clientY });
            setIsVisible(true);
        };

        const handleMouseLeave = () => setIsVisible(false);

        window.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            document.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, []);

    return (
        <div
            className="fixed pointer-events-none z-0 transition-opacity duration-300"
            style={{
                left: position.x,
                top: position.y,
                opacity: isVisible ? 1 : 0,
                transform: "translate(-50%, -50%)",
                width: "500px",
                height: "500px",
                background: "radial-gradient(circle, hsl(var(--primary) / 0.15) 0%, transparent 70%)",
                borderRadius: "50%",
            }}
        />
    );
};