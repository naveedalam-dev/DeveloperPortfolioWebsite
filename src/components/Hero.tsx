import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToPortfolio = () => {
    document.querySelector("#portfolio")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 gradient-hero opacity-10"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_hsl(var(--primary)/0.1),transparent_50%)]"></div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in-up">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Alex Morgan
              </span>
            </h1>
            <p className="text-2xl md:text-3xl text-muted-foreground font-medium">
              Mobile & Web App Developer
            </p>
          </div>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Crafting beautiful, high-performance applications that users love. 
            Specializing in React Native, Flutter, and modern web technologies.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button
              size="lg"
              onClick={scrollToContact}
              className="group bg-primary hover:bg-primary/90 text-primary-foreground shadow-elevated"
            >
              Get In Touch
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={scrollToPortfolio}
              className="border-2 hover:bg-muted"
            >
              View My Work
            </Button>
          </div>

          {/* Floating elements */}
          <div className="pt-8 flex justify-center gap-4 flex-wrap">
            <div className="px-4 py-2 rounded-full bg-card border border-border shadow-sm">
              <span className="text-sm font-medium">5+ Years Experience</span>
            </div>
            <div className="px-4 py-2 rounded-full bg-card border border-border shadow-sm">
              <span className="text-sm font-medium">50+ Projects Completed</span>
            </div>
            <div className="px-4 py-2 rounded-full bg-card border border-border shadow-sm">
              <span className="text-sm font-medium">100% Client Satisfaction</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
