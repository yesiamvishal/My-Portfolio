import { useState } from "react";
import { cn } from "@/lib/utils";

const skills = [
  // Programming
  { name: "Java", level: 85, category: "programming" },
  { name: "Python", level: 85, category: "programming" },

  // Web Technologies
  { name: "HTML/CSS", level: 80, category: "web" },
  { name: "JavaScript", level: 75, category: "web" },

  // Cyber Security
  { name: "Kali Linux", level: 80, category: "security" },
  { name: "Wireshark", level: 78, category: "security" },
  { name: "Nmap", level: 78, category: "security" },
  { name: "Burp Suite", level: 80, category: "security" },
  { name: "Vulnerability Assessment", level: 80, category: "security" },
  { name: "Ubuntu", level: 75, category: "security" },

  // Machine Learning
  { name: "NumPy", level: 70, category: "ml" },
  { name: "Pandas", level: 70, category: "ml" },
  { name: "Scikit-learn", level: 65, category: "ml" },
  { name: "Feature Engineering", level: 65, category: "ml" },
  { name: "Supervised Learning", level: 65, category: "ml" },

  // Tools
  { name: "Git/GitHub", level: 85, category: "tools" },
  { name: "Chrome Extension APIs", level: 75, category: "tools" },
];

const categories = ["all", "programming", "web", "security", "ml", "tools"];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );
  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-gradient"> Skills</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-forefround hover:bd-secondary"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, key) => (
            <div
              key={key}
              className="bg-card p-6 rounded-lg shadow-xs card-hover"
            >
              <div className="text-left mb-4">
                <h3 className="font-semibold text-lg"> {skill.name}</h3>
              </div>
              <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
                  style={{ width: skill.level + "%" }}
                />
              </div>

              <div className="text-right mt-1">
                <span className="text-sm text-muted-foreground">
                  {skill.level}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};