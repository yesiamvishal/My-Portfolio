import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "WEB VULNERABILITY SCANNER",
    description: "Point it at a target. Watch it find the holes. Crawls, tests forms for SQLi & XSS, checks headers and redirects, scans ports and grabs banners - all live, all at once.",
    image: "/projects/project11.png",
    tags: ["Python", "SQL Injection", "XSS"],
    demoUrl: "https://github.com/yesiamvishal/CyberScan-Pro",
    githubUrl: "https://github.com/yesiamvishal/CyberScan-Pro",
  },
  {
    id: 2,
    title: "Password Strength Analyzer",
    description:
      "A sleek, privacy-first password strength analyzer that runs entirely in your browser. No data is ever sent to a server.",
    image: "/projects/project22.png",
    tags: ["HTML5", "CSS3", "JavaScript", "Github"],
    demoUrl: "https://yesiamvishal.github.io/password-strength-analyzer/",
    githubUrl: "https://github.com/yesiamvishal/password-strength-analyzer",
  },
  {
    id: 3,
    title: "Phishing Email Detector",
    description:
      "AI-powered phishing email detection using Machine Learning. Red & Black cybersecurity theme.",
    image: "/projects/project33.png",
    tags: ["Python", "Scikit-learn", "Flast", "Render"],
    demoUrl: "https://phishguard-6m9w.onrender.com/",
    githubUrl: "https://github.com/yesiamvishal/phishguard",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Featured <span className="text-primary"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/yesiamvishal"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
