import { cn } from "@/lib/utils";
import { Menu, X, Home, User, Sparkles, Award, Briefcase, FileText, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { name: "Home", href: "#hero", icon: Home },
  { name: "About", href: "#about", icon: User },
  { name: "Skills", href: "#skills", icon: Sparkles },
  { name: "Certifications", href: "#certifications", icon: Award },
  { name: "Projects", href: "#projects", icon: Briefcase },
  { name: "Resume", href: "#resume", icon: FileText },
  { name: "Contact", href: "#contact", icon: Mail },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 w-full z-[110] transition-all duration-300",
          isScrolled
            ? "py-3 bg-background/80 backdrop-blur-md shadow-md border-b border-border/50"
            : "py-5 bg-transparent"
        )}
      >
        <div className="container flex items-center justify-between">
          <a href="#hero" className="text-xl font-bold text-primary flex items-center transition-transform duration-300 hover:scale-105">
            <span className="relative z-10">
              <span className="text-glow text-foreground"> Vishal </span>{" "}
              Jangid
            </span>
          </a>

          {/* desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item, key) => (
              <a key={key} href={item.href} className="relative text-foreground/80 hover:text-primary transition-colors duration-300 nav-link-underline">
                {item.name}
              </a>
            ))}
            <ThemeToggle />
          </div>

          {/* mobile controls: theme toggle + hamburger, vertically centered together */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />

            <button
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="p-2 text-foreground transition-transform duration-300 active:scale-90"
              aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {createPortal(
        <div className={cn("fixed inset-0 z-[100] md:hidden", isMenuOpen ? "" : "pointer-events-none")}>
          {/* dim + blur backdrop */}
          <div
            onClick={() => setIsMenuOpen(false)}
            className={cn(
              "absolute inset-0 bg-background/85 backdrop-blur-xl transition-opacity duration-300",
              isMenuOpen ? "opacity-100" : "opacity-0"
            )}
          />

          {/* glassmorphism panel, centered as a card */}
          <div
            className={cn(
              "mobile-glass-panel absolute left-1/2 top-20 -translate-x-1/2 w-[88%] max-w-sm rounded-2xl overflow-hidden transition-all duration-300 ease-out",
              isMenuOpen
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 -translate-y-4 scale-95 pointer-events-none"
            )}
          >
            <div className="mobile-glass-accent" />

            <div className="flex flex-col">
              {navItems.map((item, key) => {
                const Icon = item.icon;
                return (
                  <a key={key} href={item.href} onClick={() => setIsMenuOpen(false)} className={cn("group flex items-center gap-3 px-5 py-4 text-base text-foreground/85 hover:text-primary hover:bg-primary/10 active:bg-primary/15 transition-colors duration-200", key !== navItems.length - 1 && "mobile-nav-divider", isMenuOpen ? "mobile-nav-item-in" : "")} style={{ animationDelay: isMenuOpen ? `${key * 55}ms` : "0ms" }}>
                    <Icon size={18} className="text-primary/70 group-hover:text-primary transition-colors duration-200" />
                    <span>{item.name}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};