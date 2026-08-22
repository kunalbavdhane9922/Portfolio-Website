import React, { useState } from "react";
import { SystemArchitecture, ArchNode } from "../data/architectureData";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Network, 
  Cpu, 
  Database, 
  Zap, 
  Layers, 
  BrainCircuit, 
  ShieldCheck, 
  Layout, 
  Server, 
  Workflow, 
  Globe, 
  Activity, 
  Radio, 
  Code, 
  Camera, 
  Fingerprint, 
  Volume2, 
  LineChart, 
  CheckCircle2, 
  BarChart3, 
  Shield, 
  ArrowRight, 
  Info, 
  Check, 
  Sparkles,
  Maximize2
} from "lucide-react";

interface ArchitectureModalProps {
  architecture: SystemArchitecture | null;
  isOpen: boolean;
  onClose: () => void;
}

const iconMap: Record<string, React.ElementType> = {
  Layout,
  ShieldCheck,
  Layers,
  Cpu,
  BrainCircuit,
  Database,
  Zap,
  Server,
  Workflow,
  Globe,
  Activity,
  Radio,
  Code,
  Camera,
  Fingerprint,
  Volume2,
  LineChart,
  CheckCircle2,
  BarChart3,
  Shield
};

export function ArchitectureModal({ architecture, isOpen, onClose }: ArchitectureModalProps) {
  const [selectedNode, setSelectedNode] = useState<ArchNode | null>(null);

  if (!architecture) return null;

  // Set default selected node when modal opens or architecture changes
  const activeNode = selectedNode || architecture.nodes[0];

  const getNodeBadgeColor = (type: ArchNode["type"]) => {
    switch (type) {
      case "client": return "bg-blue-500/10 text-blue-400 border-blue-500/30";
      case "gateway": return "bg-purple-500/10 text-purple-400 border-purple-500/30";
      case "service": return "bg-emerald-500/10 text-emerald-400 border-emerald-500/30";
      case "broker": return "bg-amber-500/10 text-amber-400 border-amber-500/30";
      case "database": return "bg-cyan-500/10 text-cyan-400 border-cyan-500/30";
      case "ai":
      case "ml": return "bg-pink-500/10 text-pink-400 border-pink-500/30";
      default: return "bg-primary/10 text-primary border-primary/30";
    }
  };

  const getNodeGlowColor = (type: ArchNode["type"]) => {
    switch (type) {
      case "client": return "hover:border-blue-500 hover:shadow-blue-500/20";
      case "gateway": return "hover:border-purple-500 hover:shadow-purple-500/20";
      case "service": return "hover:border-emerald-500 hover:shadow-emerald-500/20";
      case "broker": return "hover:border-amber-500 hover:shadow-amber-500/20";
      case "database": return "hover:border-cyan-500 hover:shadow-cyan-500/20";
      case "ai":
      case "ml": return "hover:border-pink-500 hover:shadow-pink-500/20";
      default: return "hover:border-primary hover:shadow-primary/20";
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0 gap-0 bg-background/95 backdrop-blur-xl border border-primary/20 shadow-2xl">
        {/* Top Header Banner */}
        <div className="p-6 bg-gradient-to-r from-primary/10 via-background to-secondary/20 border-b border-border/60 relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
          <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
            <Badge variant="outline" className="gap-1.5 px-3 py-1 bg-primary/10 text-primary border-primary/30 text-xs font-semibold uppercase tracking-wider">
              <Network className="w-3.5 h-3.5" />
              {architecture.badge}
            </Badge>
            <span className="text-xs font-mono text-muted-foreground flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Click nodes to inspect specs
            </span>
          </div>
          <DialogHeader>
            <DialogTitle className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-foreground via-foreground/90 to-muted-foreground bg-clip-text text-transparent">
              {architecture.title}
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground mt-1">
              {architecture.subtitle}
            </DialogDescription>
          </DialogHeader>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
            {architecture.metrics.map((m, idx) => (
              <div key={idx} className="p-3 rounded-lg bg-card/60 border border-border/50 backdrop-blur-sm flex flex-col justify-center">
                <span className="text-xs text-muted-foreground font-medium">{m.description}</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-lg font-bold text-primary">{m.label}</span>
                  <span className="text-xs font-semibold text-foreground">{m.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabbed Content Section */}
        <div className="p-6">
          <Tabs defaultValue="diagram" className="w-full">
            <TabsList className="grid grid-cols-3 w-full max-w-md mx-auto mb-6 bg-secondary/40 p-1 rounded-xl">
              <TabsTrigger value="diagram" className="text-xs sm:text-sm font-medium">
                Visual Flow
              </TabsTrigger>
              <TabsTrigger value="pipeline" className="text-xs sm:text-sm font-medium">
                Data Pipeline
              </TabsTrigger>
              <TabsTrigger value="decisions" className="text-xs sm:text-sm font-medium">
                Trade-Offs
              </TabsTrigger>
            </TabsList>

            {/* TAB 1: VISUAL ARCHITECTURE DIAGRAM */}
            <TabsContent value="diagram" className="space-y-6 mt-0 focus-visible:outline-none">
              <div className="p-4 rounded-xl bg-secondary/10 border border-border/40 space-y-4">
                <div className="flex items-center justify-between text-xs text-muted-foreground border-b border-border/30 pb-2">
                  <span className="font-semibold uppercase tracking-wider text-foreground/80 flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-primary" /> System Topology & Components
                  </span>
                  <span>{architecture.nodes.length} Components Connected</span>
                </div>

                {/* Nodes Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {architecture.nodes.map((node) => {
                    const IconComp = iconMap[node.iconName] || Network;
                    const isSelected = activeNode.id === node.id;
                    const badgeClass = getNodeBadgeColor(node.type);
                    const glowClass = getNodeGlowColor(node.type);

                    return (
                      <button
                        key={node.id}
                        onClick={() => setSelectedNode(node)}
                        className={`text-left p-3.5 rounded-xl border transition-all duration-200 shadow-sm flex flex-col justify-between cursor-pointer relative overflow-hidden group ${
                          isSelected
                            ? "bg-primary/10 border-primary ring-2 ring-primary/30 shadow-md scale-[1.02]"
                            : `bg-card hover:bg-card/80 border-border/60 ${glowClass}`
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div className={`p-2 rounded-lg ${isSelected ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground group-hover:text-primary transition-colors"}`}>
                            <IconComp className="w-5 h-5" />
                          </div>
                          <Badge variant="outline" className={`text-[10px] uppercase font-mono px-2 py-0.5 border ${badgeClass}`}>
                            {node.type}
                          </Badge>
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-foreground leading-tight group-hover:text-primary transition-colors">
                            {node.name}
                          </h4>
                          <span className="text-[11px] font-mono text-muted-foreground mt-0.5 block truncate">
                            {node.tech}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Selected Node Details Drawer */}
              {activeNode && (
                <div className="p-5 rounded-xl bg-card border border-primary/30 shadow-lg space-y-3 relative overflow-hidden transition-all duration-300">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/40 pb-3">
                    <div className="flex items-center gap-2.5">
                      {(() => {
                        const SelectedIcon = iconMap[activeNode.iconName] || Network;
                        return (
                          <div className="p-2 rounded-lg bg-primary/15 text-primary border border-primary/30">
                            <SelectedIcon className="w-5 h-5" />
                          </div>
                        );
                      })()}
                      <div>
                        <h3 className="text-base font-bold text-foreground">{activeNode.name}</h3>
                        <span className="text-xs font-mono text-primary font-medium">{activeNode.protocol}</span>
                      </div>
                    </div>
                    <Badge className={`text-xs px-2.5 py-0.5 border ${getNodeBadgeColor(activeNode.type)}`}>
                      {activeNode.tech}
                    </Badge>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {activeNode.description}
                  </p>

                  <div className="pt-2">
                    <span className="text-xs font-semibold text-foreground uppercase tracking-wider block mb-2">
                      Key Architectural Responsibilities:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {activeNode.keyFeatures.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-1.5 p-2 rounded-md bg-secondary/30 border border-border/30 text-xs font-medium text-foreground">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span className="truncate">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </TabsContent>

            {/* TAB 2: DATA PIPELINE SEQUENCE */}
            <TabsContent value="pipeline" className="space-y-4 mt-0 focus-visible:outline-none">
              <div className="text-xs text-muted-foreground mb-4">
                Sequential execution flow showing data payload movement across nodes:
              </div>
              <div className="space-y-3">
                {architecture.flowSteps.map((step) => (
                  <div key={step.step} className="p-4 rounded-xl bg-card border border-border/60 hover:border-primary/40 transition-all shadow-sm">
                    <div className="flex items-start gap-3">
                      <div className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/20 text-primary font-bold text-xs shrink-0 border border-primary/40">
                        {step.step}
                      </div>
                      <div className="grow space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="text-sm font-bold text-foreground">{step.title}</h4>
                          <div className="flex items-center gap-1 text-[11px] font-mono text-muted-foreground bg-secondary/50 px-2 py-0.5 rounded-md border border-border/40">
                            <span>{step.fromNode}</span>
                            <ArrowRight className="w-3 h-3 text-primary shrink-0" />
                            <span className="text-primary font-semibold">{step.toNode}</span>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {step.description}
                        </p>
                        <div className="mt-2 p-2 rounded bg-muted/40 font-mono text-[11px] text-primary/90 border border-border/30 overflow-x-auto">
                          {step.payload}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* TAB 3: TRADE-OFFS & DECISIONS */}
            <TabsContent value="decisions" className="space-y-4 mt-0 focus-visible:outline-none">
              <div className="text-xs text-muted-foreground mb-4">
                Key architectural engineering decisions and system trade-offs:
              </div>
              <div className="grid grid-cols-1 gap-4">
                {architecture.decisions.map((dec, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-card border border-border/60 space-y-3 shadow-sm hover:border-primary/40 transition-all">
                    <div className="flex items-start gap-2.5">
                      <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <h4 className="text-base font-bold text-foreground">{dec.title}</h4>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs pt-1">
                      <div className="p-3 rounded-lg bg-secondary/20 border border-border/40 space-y-1">
                        <span className="font-semibold text-primary block uppercase tracking-wider text-[10px]">Rationale</span>
                        <p className="text-muted-foreground leading-relaxed">{dec.rationale}</p>
                      </div>
                      <div className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/20 space-y-1">
                        <span className="font-semibold text-amber-400 block uppercase tracking-wider text-[10px]">Trade-Off</span>
                        <p className="text-muted-foreground leading-relaxed">{dec.tradeOff}</p>
                      </div>
                      <div className="p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/20 space-y-1">
                        <span className="font-semibold text-emerald-400 block uppercase tracking-wider text-[10px]">Outcome</span>
                        <p className="text-muted-foreground leading-relaxed">{dec.outcome}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}
