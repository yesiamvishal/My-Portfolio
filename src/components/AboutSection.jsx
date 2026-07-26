import { Code, ShieldCheck, Cpu } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      {" "}
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-gradient"> Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Java Developer & Enthusiastic Software Engineer
            </h3>

            <p className="text-muted-foreground">
              I'm a Computer Engineering student at Poornima Institute of Engineering & Technology, Jaipur, maintaining a 9.0 CGPA while building a strong foundation in Java and Python. I enjoy writing clean, efficient code and turning ideas into working software, from IoT automation systems to browser extensions.
            </p>

            <p className="text-muted-foreground">
              Alongside development, I'm transitioning into cybersecurity, certified in Ethical Hacking (NPTEL) and currently preparing for Security+. I've worked hands-on with Kali Linux, Wireshark, Nmap, and Burp Suite to identify and analyze real vulnerabilities, and I bring that same security-first mindset into everything I build.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button">Get In Touch</a>
              <a href="/resume.pdf" download className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300">Download CV</a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Java Development</h4>
                  <p className="text-muted-foreground">
                    Building reliable, well-structured applications in Java and Python, from IoT systems to automation tools.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <ShieldCheck className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Cybersecurity</h4>
                  <p className="text-muted-foreground">
                    Hands-on with Kali Linux, Wireshark, Nmap, and Burp Suite for vulnerability assessment and web security testing.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Cpu className="h-6 w-6 text-primary" />
                </div>

                <div className="text-left">
                  <h4 className="font-semibold text-lg">Software Engineering</h4>
                  <p className="text-muted-foreground">
                    Passionate about clean architecture, performance optimization, and continuously learning new technologies.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};