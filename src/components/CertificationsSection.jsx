import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Award, ExternalLink, X, ZoomIn } from "lucide-react";

const certifications = [
    {
        id: 1,
        title: "Career Edge - Young Professional",
        issuer: "TCS iON",
        date: "Jul 2026",
        image: "/certifications/cert-tcs.jpg",
        credentialUrl: "#",
    },
    {
        id: 2,
        title: "45-Day Cyber Security Training Program",
        issuer: "Throttle Services Pvt. Ltd.",
        date: "Jul 2026",
        image: "/certifications/cert-throttle.jpg",
        credentialUrl: "#",
    },
    {
        id: 3,
        title: "Master Business English for Networking",
        issuer: "Udemy",
        date: "Jul 2025",
        image: "/certifications/cert-business-english.jpg",
        credentialUrl: "https://ude.my/UC-0f61fa4b-c813-4a13-9102-dfb82ef968aa",
    },
    {
        id: 4,
        title: "Ethical Hacking",
        issuer: "NPTEL - IIT Kharagpur",
        date: "Oct 2024",
        image: "/certifications/cert-ethical-hacking.jpg",
        credentialUrl: "#",
    },
    {
        id: 5,
        title: "Programming in Modern C++",
        issuer: "NPTEL - IIT Kharagpur",
        date: "Apr 2025",
        image: "/certifications/cert-cpp.jpg",
        credentialUrl: "#",
    },
    {
        id: 6,
        title: "German - I",
        issuer: "NPTEL - IIT Madras",
        date: "Apr 2025",
        image: "/certifications/cert-german.jpg",
        credentialUrl: "#",
    },
    {
        id: 7,
        title: "Problem Solving through Programming in C",
        issuer: "NPTEL - IIT Kharagpur",
        date: "Apr 2024",
        image: "/certifications/cert-c-programming.jpg",
        credentialUrl: "#",
    },
    {
        id: 8,
        title: "Entrepreneurship (Elite)",
        issuer: "NPTEL - IIT Madras",
        date: "Oct 2025",
        image: "/certifications/cert-entrepreneurship.jpg",
        credentialUrl: "#",
    },
    {
        id: 9,
        title: "Computer Networks and Internet Protocol (Elite)",
        issuer: "NPTEL - IIT Kharagpur",
        date: "Apr 2026",
        image: "/certifications/cert-networks.jpg",
        credentialUrl: "#",
    },
    {
        id: 10,
        title: "Cybersecurity Job Simulation",
        issuer: "Mastercard (via Forage)",
        date: "Apr 2026",
        image: "/certifications/cert-mastercard.jpg",
        credentialUrl: "#",
    },
    {
        id: 11,
        title: "Introduction to Critical Infrastructure Protection",
        issuer: "OPSWAT Academy",
        date: "Jun 2026",
        image: "/certifications/cert-icip.jpg",
        credentialUrl: "https://learn.opswatacademy.com/certificate/hQoAEVmXjQ",
    },
    {
        id: 12,
        title: "Kali Linux for Ethical Hackers",
        issuer: "Udemy",
        date: "Apr 2026",
        image: "/certifications/cert-kali-linux.jpg",
        credentialUrl: "https://ude.my/UC-3956b420-fa62-41cc-9c58-6b13917dcc04",
    },
    {
        id: 13,
        title: "Student AI Masterclass",
        issuer: "Google for Education / upEducators",
        date: "Apr 2026",
        image: "/certifications/cert-ai-masterclass.jpg",
        credentialUrl: "#",
    },
];

const CertificateLightbox = ({ cert, onClose }) => {
    const [isClosing, setIsClosing] = useState(false);

    const handleClose = () => {
        setIsClosing(true);
        setTimeout(onClose, 200);
    };

    useEffect(() => {
        const originalOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleKeyDown = (e) => {
            if (e.key === "Escape") handleClose();
        };
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = originalOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return createPortal(
        <div
            className={`fixed inset-0 z-[200] overflow-y-auto lightbox-scroll bg-black/90 backdrop-blur-sm lightbox-overlay ${isClosing ? "lightbox-overlay-closing" : ""}`}
            onClick={handleClose}
            role="dialog"
            aria-modal="true"
            aria-label={`${cert.title} certificate`}
        >
            <button onClick={handleClose} aria-label="Close certificate preview" className="fixed top-4 right-4 sm:top-6 sm:right-6 z-10 flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 active:bg-white/30 text-white transition-colors duration-200">
                <X size={22} />
            </button>

            <div
                className={`lightbox-content w-full max-w-3xl mx-auto flex flex-col items-center p-4 sm:p-8 ${isClosing ? "lightbox-content-closing" : ""}`}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="lightbox-border-glow p-[3px] rounded-xl w-full">
                    <div className="bg-black rounded-[10px] overflow-hidden flex items-center justify-center">
                        <img src={cert.image} alt={cert.title} className="lightbox-img" />
                    </div>
                </div>

                <div className="mt-4 text-center px-2">
                    <h3 className="text-white font-semibold text-base sm:text-lg">{cert.title}</h3>
                    <p className="text-white/70 text-sm mt-1">
                        {cert.issuer} &middot; {cert.date}
                    </p>

                    {cert.credentialUrl !== "#" && (
                        <a href={cert.credentialUrl} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="inline-flex items-center gap-1 text-sm text-primary hover:underline mt-2">
                            View Credential <ExternalLink size={14} />
                        </a>
                    )}
                </div>
            </div>
        </div>,
        document.body
    );
};

export const CertificationsSection = () => {
    const [selectedCert, setSelectedCert] = useState(null);

    return (
        <section id="certifications" className="py-24 px-4 relative bg-secondary/30">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                    My <span className="text-gradient">Certifications</span>
                </h2>

                <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                    Courses and certifications I've completed to keep leveling up my skills. Tap any certificate to view it full-size.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {certifications.map((cert) => (
                        <div key={cert.id} className="tilt-card group bg-card rounded-lg overflow-hidden shadow-xs card-hover">
                            <button onClick={() => setSelectedCert(cert)} aria-label={`View ${cert.title} certificate full-size`} className="relative h-40 w-full overflow-hidden flex items-center justify-center bg-secondary/40 cursor-zoom-in">
                                <img src={cert.image} alt={cert.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                                    <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" size={28} />
                                </div>
                                <span className="absolute bottom-2 right-2 flex items-center gap-1 px-2 py-1 rounded-full bg-black/60 text-white text-[11px] font-medium sm:hidden">
                                    <ZoomIn size={12} /> Tap to view
                                </span>
                            </button>

                            <div className="p-6">
                                <div className="flex items-center gap-2 mb-2 text-primary">
                                    <Award size={18} />
                                    <span className="text-xs font-medium uppercase tracking-wide">{cert.issuer}</span>
                                </div>

                                <h3 className="text-lg font-semibold mb-1">{cert.title}</h3>
                                <p className="text-muted-foreground text-sm mb-4">{cert.date}</p>

                                {cert.credentialUrl !== "#" && (
                                    <a href={cert.credentialUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm text-foreground/80 hover:text-primary transition-colors duration-300">
                                        View Credential <ExternalLink size={14} />
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {selectedCert && (
                <CertificateLightbox cert={selectedCert} onClose={() => setSelectedCert(null)} />
            )}
        </section>
    );
};