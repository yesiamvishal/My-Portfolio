import { Download, FileText } from "lucide-react";

export const ResumeSection = () => {
    return (
        <section id="resume" className="py-20 px-4 relative">
            <div className="container mx-auto max-w-3xl text-center">
                <div className="gradient-border p-10 md:p-14 flex flex-col items-center gap-6">
                    <div className="p-4 rounded-full bg-primary/10">
                        <FileText className="h-8 w-8 text-primary" />
                    </div>

                    <h2 className="text-2xl md:text-3xl font-bold">
                        Want the full <span className="text-gradient">picture?</span>
                    </h2>

                    <p className="text-muted-foreground max-w-md">
                        Grab a copy of my resume for a complete rundown of my education, projects, internships, and certifications.
                    </p>

                    <a href="/resume.pdf" download className="resume-download-btn group relative inline-flex items-center gap-2 px-8 py-3 rounded-full text-white font-medium overflow-hidden">
                        <span className="resume-download-glow"></span>
                        <Download className="relative z-10 transition-transform duration-300 group-hover:-translate-y-1" size={20} />
                        <span className="relative z-10">Download Resume</span>
                    </a>
                </div>
            </div>
        </section>
    );
};