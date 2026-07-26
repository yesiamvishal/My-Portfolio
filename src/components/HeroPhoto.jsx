import { useRef, useState } from "react";
import { Code2, ShieldCheck } from "lucide-react";

export const HeroPhoto = () => {
    const cardRef = useRef(null);
    const [tilt, setTilt] = useState({ x: 0, y: 0 });
    const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
    const [isHovering, setIsHovering] = useState(false);

    const handleMouseMove = (e) => {
        const card = cardRef.current;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateY = ((x - centerX) / centerX) * 18;
        const rotateX = -((y - centerY) / centerY) * 18;
        setTilt({ x: rotateX, y: rotateY });

        setGlare({
            x: (x / rect.width) * 100,
            y: (y / rect.height) * 100,
            opacity: 0.35,
        });
    };

    const handleMouseEnter = () => setIsHovering(true);

    const handleMouseLeave = () => {
        setIsHovering(false);
        setTilt({ x: 0, y: 0 });
        setGlare((prev) => ({ ...prev, opacity: 0 }));
    };

    return (
        <div className="hero-photo-wrapper">
            <div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className={`hero-photo-tilt ${isHovering ? "hero-photo-hover" : ""}`}
                style={{
                    transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${isHovering ? 1.06 : 1})`,
                }}
            >
                <div className="hero-photo-border">
                    <div className="hero-photo-inner">
                        <img src="/profile.jpg" alt="Vishal Jangid" className="hero-photo-img" />
                        <div
                            className="hero-photo-glare"
                            style={{
                                background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,${glare.opacity}) 0%, transparent 55%)`,
                            }}
                        />
                    </div>
                </div>
            </div>

            <div className="hero-photo-badge hero-badge-1">
                <Code2 size={18} className="text-primary" />
            </div>
            <div className="hero-photo-badge hero-badge-2">
                <ShieldCheck size={18} className="text-primary" />
            </div>
        </div>
    );
};