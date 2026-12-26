import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ExternalLink, Github, Network, FileSearch, Workflow, TextSearch, Boxes, Monitor, type LucideIcon } from "lucide-react";

const conceptIcons: Record<string, LucideIcon> = {
  "RAG": FileSearch,
  "Agentic Workflows": Workflow,
  "BM25": TextSearch,
  "Domain-Driven Design": Boxes,
  "JavaFX": Monitor,
};
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArchitectureModal } from "./ArchitectureModal";
import { architecturesData, SystemArchitecture } from "../data/architectureData";

const techIcons: Record<string, string> = {
  "React": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  "TypeScript": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
  "Chrome Extension": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/chrome/chrome-original.svg",
  "IndexedDB": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
  "PostgreSQL": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
  "Kafka": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apachekafka/apachekafka-original.svg",
  "Node.js": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
  "Express.js": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",
  "MongoDB": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
  "Redis": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg",
  "Docker": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
  "FastAPI": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg",
  "MySQL": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
  "Nginx": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nginx/nginx-original.svg",
  "SQLAlchemy": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlalchemy/sqlalchemy-original.svg",
  "Python": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
  "Qdrant": "https://cdn.simpleicons.org/qdrant/E02E49",
  "BullMQ": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
  "LLMs": "/icons/llms.svg",
  "Sentence Transformers": "https://cdn.simpleicons.org/huggingface/FFD21E",
  "FAISS": "https://cdn.simpleicons.org/meta/0866FF",
  "Streamlit": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/streamlit/streamlit-original.svg",
  "Java": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
  "SQLite": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg",
  "Maven": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/maven/maven-original.svg"
};

export function Projects() {
  const [selectedArchitecture, setSelectedArchitecture] = useState<SystemArchitecture | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenArchitecture = (archId: string) => {
    const arch = architecturesData[archId];
    if (arch) {
      setSelectedArchitecture(arch);
      setIsModalOpen(true);
    }
  };

  const projects: Array<{
    id: string;
    title: string;
    description: string;
    image: string;
    technologies: string[];
    github?: string;
    demo?: string;
  }> = [
    {
      id: "adaptive-ai-mentor",
      title: "Adaptive AI Mentoring Chrome Extension",
      description: "Offline-first, learning-centric Chrome Extension (Manifest V3) for competitive programming platforms like LeetCode. Observes editor telemetry, models learner struggle state, and delivers progressive, non-escalating hints without revealing complete solutions.",
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&h=400&fit=crop",
      technologies: ["TypeScript", "React", "Chrome Extension", "IndexedDB", "Node.js"],
      github: "https://github.com/kunalbavdhane9922/Adaptive-AI-Mentoring-Extension-for-Competitive-Programming-",
      demo: "https://github.com/kunalbavdhane9922/Adaptive-AI-Mentoring-Extension-for-Competitive-Programming-"
    },
    {
      id: "sovereign-ai",
      title: "Sovereign AI Enterprise Protocol (Kyrti AI)",
      description: "Designing a multi-tenant AI-native enterprise platform supporting AI workforce orchestration and organizational governance. Built event-driven communication patterns using Kafka and semantic persistence layers with PostgreSQL & Qdrant vector retrieval.",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=400&fit=crop",
      technologies: ["React", "PostgreSQL", "Qdrant", "Kafka", "Domain-Driven Design"],
      github: "https://github.com/kunalbavdhane9922/Kyrti-Stop-managing-prompts.-Start-leading-an-enterprise.",
      demo: "https://kyrti.netlify.app/"
    },
    {
      id: "leetcode-tracker",
      title: "LeetCode Tracker & DSA Coaching Platform",
      description: "Full-stack platform analyzing user coding activity to generate personalized topic-wise DSA learning roadmaps. Features Redis + BullMQ asynchronous job processing and MongoDB aggregation pipelines with 60% dashboard latency reduction.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      technologies: ["Node.js", "Express.js", "React", "MongoDB", "Redis", "BullMQ", "Docker"],
      github: "https://github.com/kunalbavdhane9922/LeetCode-Tracker-DSA-Coaching-Platform",
      demo: "https://github.com/kunalbavdhane9922/LeetCode-Tracker-DSA-Coaching-Platform"
    },
    {
      id: "url-redirection",
      title: "Scalable URL Redirection Platform",
      description: "High-performance URL shortening service using Base62 encoding to generate collision-free short links in MySQL with optimized indexing. Implemented Redis cache-aside strategy and containerized stateless FastAPI microservices with Nginx.",
      image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&h=400&fit=crop",
      technologies: ["FastAPI", "MySQL", "Redis", "Docker", "Nginx", "SQLAlchemy"],
      github: "https://github.com/kunalbavdhane9922/Scalable-URL-Redirection-Platform",
      demo: "https://github.com/kunalbavdhane9922/Scalable-URL-Redirection-Platform"
    },
    {
      id: "stock-analytics",
      title: "Real-Time Stock Market Analytics Engine",
      description: "Real-time streaming ingestion and analysis system for live stock market technical pattern detection. Implemented moving averages, volume spike detection, and candlestick pattern algorithms over Kafka and FastAPI.",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop",
      technologies: ["Python", "FastAPI", "Kafka", "Redis", "MySQL", "Docker", "React"],
      github: "https://github.com/kunalbavdhane9922/Real-Time-Stock-Market-Analytics-Engine",
      demo: "https://github.com/kunalbavdhane9922/Real-Time-Stock-Market-Analytics-Engine"
    },
    {
      id: "jobsignal",
      title: "JobSignal — Evidence-Gated Job Ranking Engine",
      description: "Hybrid job retrieval pipeline combining BM25 lexical search with Sentence Transformers and FAISS dense vector search. A qualification-aware ranking layer separates candidate preferences from evidence-backed eligibility, using a three-way Recommend / Needs Verification / Reject disposition evaluated with NDCG@10, Recall@10, and hard-constraint violation rate.",
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&h=400&fit=crop",
      technologies: ["Python", "BM25", "Sentence Transformers", "FAISS", "RAG", "LLMs", "FastAPI", "Streamlit"]
    },
    {
      id: "warrant",
      title: "Warrant — Cause-Aware Agent Memory Diagnosis & Repair",
      description: "Agent memory diagnosis pipeline that distinguishes genuine state changes, context-dependent observations, and unreliable information instead of treating every contradiction as an overwrite. Evidence-based conflict resolution uses source reliability, temporal validity, and contextual consistency, with minimal repair that preserves valid historical information.",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
      technologies: ["Python", "LLMs", "RAG", "Agentic Workflows", "PostgreSQL", "FastAPI"]
    },
    {
      id: "applysafe",
      title: "ApplySafe — Consent-Bound Application Execution System",
      description: "Version-bound consent model that ties user authorization to the exact application content and personal-data disclosures approved for submission. Dispatch-time validation detects approval drift, blocking execution when content changes after approval, while idempotent execution reconciliation prevents unsafe retries and duplicate applications.",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop",
      technologies: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Docker"]
    },
    {
      id: "universal-db-migrator",
      title: "Universal DB Migrator",
      description: "Offline-first desktop application for moving relational schemas and data across MySQL, PostgreSQL, and SQLite with zero silent data loss. Features deterministic SHA-256 fingerprinted migration plans, bounded-batch streaming with keyset checkpoints, session-vault credential isolation, and L0–L3 structural and value-level verification.",
      image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=600&h=400&fit=crop",
      technologies: ["Java", "JavaFX", "MySQL", "PostgreSQL", "SQLite", "Maven"],
      github: "https://github.com/kunalbavdhane9922/Data-Migration-Tool"
    }
  ];

  return (
    <section className="py-20 px-4 bg-secondary/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Featured Projects & Systems</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Showcasing high-performance full-stack applications, distributed systems, and real-time AI platforms.
          </p>
        </div>
        
        {/* 3 Projects per row grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden flex flex-col h-full transition-all hover:shadow-xl group border-border/70 hover:border-primary/40">
              {/* Image Container with Hover Quick Action */}
              <div className="aspect-video overflow-hidden shrink-0 relative cursor-pointer" onClick={() => handleOpenArchitecture(project.id)}>
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <Badge className="gap-1.5 bg-primary text-primary-foreground font-semibold px-3 py-1.5 shadow-lg border-none text-xs">
                    <Network className="h-3.5 w-3.5" />
                    Click to View Architecture
                  </Badge>
                </div>
              </div>

              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-lg font-bold group-hover:text-primary transition-colors leading-snug">{project.title}</CardTitle>
                </div>
              </CardHeader>

              <CardContent className="space-y-4 flex flex-col justify-between grow">
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech, techIndex) => {
                      const iconUrl = techIcons[tech];
                      const ConceptIcon = conceptIcons[tech];
                      const isDarkLogo = ["Express", "Express.js", "Flask", "GitHub", "AWS"].includes(tech);
                      return (
                        <div 
                          key={techIndex} 
                          className="flex items-center gap-1 px-2 py-0.5 bg-secondary/30 border border-border/40 rounded-md text-[11px] font-medium"
                        >
                          {iconUrl ? (
                            <img 
                              src={iconUrl} 
                              alt={tech} 
                              className={`w-3 h-3 object-contain shrink-0 ${isDarkLogo ? "dark:invert" : ""}`} 
                            />
                          ) : ConceptIcon ? (
                            <ConceptIcon className="w-3 h-3 text-primary shrink-0" />
                          ) : null}
                          <span>{tech}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2.5 pt-4 border-t mt-auto">
                  {/* Primary Action: Show Architecture Button */}
                  <Button 
                    variant="default"
                    size="sm"
                    className="w-full gap-2 font-semibold bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground shadow-md transition-all hover:scale-[1.01]"
                    onClick={() => handleOpenArchitecture(project.id)}
                  >
                    <Network className="h-4 w-4" />
                    Show Architecture
                  </Button>

                  {/* Secondary Actions: Github and Demo (rendered only when a repository link is available) */}
                  {(project.github || project.demo) && (
                    <div className="flex gap-2">
                      {project.github && (
                        <Button variant="outline" size="sm" className="gap-1.5 flex-1 text-xs border-primary/30 hover:bg-primary/10 transition-colors" asChild>
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            <Github className="h-3.5 w-3.5" />
                            View Code
                          </a>
                        </Button>
                      )}
                      {project.demo && (
                        <Button variant="outline" size="sm" className="gap-1.5 flex-1 text-xs border-primary/30 hover:bg-primary/10 transition-colors" asChild>
                          <a href={project.demo} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-3.5 w-3.5" />
                            View Code
                          </a>
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Render Architecture Modal */}
      <ArchitectureModal
        architecture={selectedArchitecture}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
}