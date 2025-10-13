import { Download, Code, Smartphone, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const About = () => {
  const highlights = [
    { icon: Code, label: "4+ Years", description: "Development Experience" },
    { icon: Smartphone, label: "50+", description: "Apps Delivered" },
    { icon: Award, label: "Expert", description: "Mobile & Web Dev" },
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image placeholder */}
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden shadow-elevated">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4">
                      <Code className="w-16 h-16 text-white" />
                    </div>
                    <p className="text-muted-foreground">Professional Photo</p>
                  </div>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -z-10 top-4 -right-4 w-full h-full rounded-2xl bg-primary/10"></div>
            </div>

            {/* Content */}
            <div className="space-y-6">
              <h3 className="text-3xl font-bold">
                Building Digital Experiences That Matter
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                With over 4+ years of experience in mobile and web app development, 
                I specialize in creating intuitive, high-performance applications 
                that solve real-world problems. My expertise spans across React Native, 
                Flutter, and modern web technologies.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                I'm passionate about clean code, user experience, and staying at the 
                forefront of technology. Whether it's a startup MVP or an enterprise 
                solution, I bring dedication and expertise to every project.
              </p>

              {/* Highlights grid */}
              <div className="grid grid-cols-3 gap-4 pt-4">
                {highlights.map((item, index) => (
                  <Card key={index} className="p-4 text-center gradient-card border-border/50">
                    <item.icon className="w-8 h-8 mx-auto mb-2 text-primary" />
                    <div className="font-bold text-lg">{item.label}</div>
                    <div className="text-xs text-muted-foreground">{item.description}</div>
                  </Card>
                ))}
              </div>

              <Button 
                asChild
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <a href="/Naveed-Alam-WEB-Developer-CV.pdf" download>
                  <Download className="mr-2 h-4 w-4" />
                  Download Resume
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
