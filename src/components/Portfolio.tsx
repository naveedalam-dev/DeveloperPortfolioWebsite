import { useState } from "react";
import { ExternalLink, Github, Smartphone } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Project {
  id: number;
  name: string;
  description: string;
  fullDescription: string;
  technologies: string[];
  appStore?: string;
  playStore?: string;
  github?: string;
  image: string;
}

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      name: "FitTrack Pro",
      description: "Comprehensive fitness tracking app with AI-powered workout recommendations",
      fullDescription: "A full-featured fitness tracking application that uses machine learning to provide personalized workout recommendations. Features include progress tracking, nutrition planning, and social challenges. Built with React Native for cross-platform support.",
      technologies: ["React Native", "TypeScript", "Firebase", "TensorFlow Lite"],
      appStore: "#",
      playStore: "#",
      image: "fitness",
    },
    {
      id: 2,
      name: "ShopEasy",
      description: "E-commerce platform with real-time inventory management",
      fullDescription: "Modern e-commerce solution featuring real-time inventory tracking, secure payment processing, and an intuitive shopping experience. Includes admin dashboard for merchant management and analytics.",
      technologies: ["Flutter", "Node.js", "PostgreSQL", "Stripe"],
      appStore: "#",
      playStore: "#",
      github: "#",
      image: "shopping",
    },
    {
      id: 3,
      name: "TaskFlow",
      description: "Project management tool for remote teams",
      fullDescription: "Collaborative project management platform designed for distributed teams. Features include kanban boards, time tracking, file sharing, and video conferencing integration. Built with a focus on performance and real-time collaboration.",
      technologies: ["React", "Next.js", "Supabase", "WebRTC"],
      github: "#",
      image: "productivity",
    },
    {
      id: 4,
      name: "MediConnect",
      description: "Telemedicine app connecting patients with healthcare providers",
      fullDescription: "HIPAA-compliant telemedicine platform enabling secure video consultations, prescription management, and health record access. Includes appointment scheduling and automated reminders.",
      technologies: ["React Native", "AWS", "WebRTC", "PostgreSQL"],
      appStore: "#",
      playStore: "#",
      image: "medical",
    },
    {
      id: 5,
      name: "LearnHub",
      description: "Interactive learning platform with gamification",
      fullDescription: "Educational platform featuring interactive courses, progress tracking, and gamification elements to boost engagement. Includes video lessons, quizzes, and peer-to-peer learning features.",
      technologies: ["Flutter", "Firebase", "Python", "TensorFlow"],
      appStore: "#",
      playStore: "#",
      image: "education",
    },
    {
      id: 6,
      name: "TravelMate",
      description: "Travel planning and booking assistant",
      fullDescription: "All-in-one travel companion app for planning trips, booking accommodations, and discovering local experiences. Features AI-powered itinerary suggestions and real-time travel updates.",
      technologies: ["React Native", "TypeScript", "Maps API", "OpenAI"],
      appStore: "#",
      playStore: "#",
      github: "#",
      image: "travel",
    },
  ];

  return (
    <section id="portfolio" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-4"></div>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A selection of projects that showcase my expertise and passion for development
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Card
                key={project.id}
                className="group overflow-hidden hover:shadow-elevated transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center overflow-hidden">
                  <Smartphone className="w-16 h-16 text-primary/40 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{project.technologies.length - 3}
                      </Badge>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    className="w-full justify-between group-hover:text-primary"
                  >
                    View Details
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Project Details Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl">{selectedProject?.name}</DialogTitle>
            <DialogDescription className="text-base pt-2">
              {selectedProject?.fullDescription}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 pt-4">
            <div>
              <h4 className="font-semibold mb-3">Technologies Used</h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject?.technologies.map((tech, index) => (
                  <Badge key={index} variant="secondary">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Links</h4>
              <div className="flex flex-wrap gap-3">
                {selectedProject?.appStore && (
                  <Button variant="outline" size="sm" asChild>
                    <a href={selectedProject.appStore} target="_blank" rel="noopener noreferrer">
                      <Smartphone className="mr-2 h-4 w-4" />
                      App Store
                    </a>
                  </Button>
                )}
                {selectedProject?.playStore && (
                  <Button variant="outline" size="sm" asChild>
                    <a href={selectedProject.playStore} target="_blank" rel="noopener noreferrer">
                      <Smartphone className="mr-2 h-4 w-4" />
                      Play Store
                    </a>
                  </Button>
                )}
                {selectedProject?.github && (
                  <Button variant="outline" size="sm" asChild>
                    <a href={selectedProject.github} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      GitHub
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Portfolio;
