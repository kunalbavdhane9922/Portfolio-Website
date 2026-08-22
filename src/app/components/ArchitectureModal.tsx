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
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Sun,
  Moon,
  Clock,
  ExternalLink,
  FileCode2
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
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [bgMode, setBgMode] = useState<"dark" | "light" | "neutral">("dark");
  const [svgError, setSvgError] = useState<boolean>(false);

  if (!architecture) return null;

  const activeNode = selectedNode || architecture.nodes[0];
  const hasSvg = Boolean(architecture.svgPath) && !svgError;

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.25, 2.5));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.25, 0.5));
  const handleResetZoom = () => setZoomLevel(1);

  const getBgClass = () => {
    switch (bgMode) {
      case "light": return "bg-white text-slate-900 border-slate-200";
      case "neutral": return "bg-slate-900 text-slate-100 border-slate-800";
      default: return "bg-[#0b0f19] text-slate-100 border-slate-800/80";
    }
  };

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

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-5xl max-h-[92vh] overflow-y-auto p-0 gap-0 bg-background/98 backdrop-blur-2xl border border-primary/20 shadow-2xl">
        {/* Header Banner */}
        <div className="p-5 md:p-6 bg-gradient-to-r from-primary/10 via-background to-secondary/20 border-b border-border/60 relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
            <Badge variant="outline" className="gap-1.5 px-3 py-1 bg-primary/10 text-primary border-primary/30 text-xs font-semibold uppercase tracking-wider">
              <Network className="w-3.5 h-3.5" />
              {architecture.badge}
            </Badge>

            {hasSvg && (
              <Badge variant="secondary" className="gap-1 px-2.5 py-0.5 text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                <CheckCircle2 className="w-3.5 h-3.5" /> SVG Diagram Ready
              </Badge>
            )}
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
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
            {architecture.metrics.map((m, idx) => (
              <div key={idx} className="p-2.5 rounded-lg bg-card/70 border border-border/50 backdrop-blur-sm flex flex-col justify-center">
                <span className="text-[11px] text-muted-foreground font-medium">{m.description}</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-bold text-primary">{m.label}</span>
                  <span className="text-xs font-semibold text-foreground">{m.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Main Body */}
        <div className="p-5 md:p-6 space-y-6">
          <Tabs defaultValue={hasSvg ? "svg" : "specs"} className="w-full">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 border-b border-border/40 pb-3">
              <TabsList className="bg-secondary/40 p-1 rounded-xl">
                {hasSvg && (
                  <TabsTrigger value="svg" className="text-xs sm:text-sm font-medium gap-1.5 px-4">
                    <FileCode2 className="w-4 h-4 text-primary" /> Architecture Diagram (SVG)
                  </TabsTrigger>
                )}
                <TabsTrigger value="specs" className="text-xs sm:text-sm font-medium gap-1.5 px-4">
                  <Layers className="w-4 h-4" /> System Specs & Flow
                </TabsTrigger>
                <TabsTrigger value="decisions" className="text-xs sm:text-sm font-medium gap-1.5 px-4">
                  <Info className="w-4 h-4" /> Engineering Decisions
                </TabsTrigger>
              </TabsList>

              {/* Viewport Control Bar (only active when viewing SVG) */}
              {hasSvg && (
                <div className="flex items-center gap-1.5 bg-secondary/30 p-1 rounded-lg border border-border/40">
                  <span className="text-xs font-mono text-muted-foreground px-2">
                    {Math.round(zoomLevel * 100)}%
                  </span>
                  <Button variant="ghost" size="icon" className="h-7 w-7" onClick={handleZoomOut} title="Zoom Out">
                    <ZoomOut className="w-3.5 h-3.5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7" onClick={handleZoomIn} title="Zoom In">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7" onClick={handleResetZoom} title="Reset Zoom">
                    <RotateCcw className="w-3.5 h-3.5" />
                  </Button>
                  <div className="w-px h-4 bg-border/60 mx-1" />
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-7 w-7" 
                    onClick={() => setBgMode(bgMode === "dark" ? "light" : bgMode === "light" ? "neutral" : "dark")} 
                    title="Toggle Canvas Background Contrast"
                  >
                    {bgMode === "light" ? <Sun className="w-3.5 h-3.5 text-amber-500" /> : <Moon className="w-3.5 h-3.5 text-primary" />}
                  </Button>
                  {architecture.svgPath && (
                    <Button variant="ghost" size="icon" className="h-7 w-7" asChild title="Open raw SVG in tab">
                      <a href={architecture.svgPath} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </Button>
                  )}
                </div>
              )}
            </div>

            {/* TAB 1: PUBLIC SVG DIAGRAM VIEW */}
            {hasSvg ? (
              <TabsContent value="svg" className="mt-0 focus-visible:outline-none">
                <div className={`p-4 rounded-xl border transition-all duration-300 shadow-inner overflow-hidden flex items-center justify-center min-h-[420px] max-h-[600px] relative ${getBgClass()}`}>
                  <div className="w-full h-full overflow-auto flex items-center justify-center p-2 custom-scrollbar">
                    <div 
                      className="transition-transform duration-300 origin-center flex items-center justify-center"
                      style={{ transform: `scale(${zoomLevel})` }}
                    >
                      <img
                        src={architecture.svgPath}
                        alt={`${architecture.title} Architecture Diagram`}
                        className="max-w-full h-auto object-contain rounded drop-shadow-md"
                        onError={() => setSvgError(true)}
                      />
                    </div>
                  </div>

                  <div className="absolute bottom-3 left-3 bg-background/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-border/50 text-[11px] text-muted-foreground flex items-center gap-2 pointer-events-none">
                    <Sparkles className="w-3.5 h-3.5 text-primary" />
                    <span>Vector High-Definition System Architecture</span>
                  </div>
                </div>
              </TabsContent>
            ) : (
              /* COMING SOON FALLBACK VIEW WHEN SVG IS NOT PRESENT */
              <TabsContent value="svg" className="mt-0 focus-visible:outline-none">
                <div className="p-10 rounded-xl border border-dashed border-primary/30 bg-secondary/10 flex flex-col items-center justify-center text-center space-y-4 min-h-[380px]">
                  <div className="p-4 rounded-full bg-primary/10 text-primary border border-primary/20 shadow-lg animate-pulse">
                    <Clock className="w-10 h-10" />
                  </div>
                  <div className="space-y-2 max-w-md">
                    <Badge variant="outline" className="bg-amber-500/10 text-amber-400 border-amber-500/30 uppercase text-[11px] font-mono px-3 py-0.5">
                      Architecture Diagram Coming Soon
                    </Badge>
                    <h3 className="text-xl font-bold text-foreground">
                      Visual SVG Blueprint Under Refinement
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      The official SVG architecture diagram for <strong className="text-foreground">{architecture.title}</strong> is currently being formatted. You can inspect the complete interactive node specifications and data flow sequence below!
                    </p>
                  </div>
                  <div className="pt-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="gap-2 border-primary/40 hover:bg-primary/10"
                      onClick={() => {
                        const tabsBtn = document.querySelector('[data-state="inactive"][value="specs"]') as HTMLButtonElement;
                        if (tabsBtn) tabsBtn.click();
                      }}
                    >
                      <Layers className="w-4 h-4 text-primary" /> View Interactive Node Specifications
                    </Button>
                  </div>
                </div>
              </TabsContent>
            )}

            {/* TAB 2: SYSTEM SPECS & NODE FLOW */}
            <TabsContent value="specs" className="space-y-6 mt-0 focus-visible:outline-none">
              <div className="p-4 rounded-xl bg-secondary/10 border border-border/40 space-y-4">
                <div className="flex items-center justify-between text-xs text-muted-foreground border-b border-border/30 pb-2">
                  <span className="font-semibold uppercase tracking-wider text-foreground/80 flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-primary" /> Component Topology
                  </span>
                  <span>{architecture.nodes.length} Components Detailed</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {architecture.nodes.map((node) => {
                    const IconComp = iconMap[node.iconName] || Network;
                    const isSelected = activeNode.id === node.id;
                    const badgeClass = getNodeBadgeColor(node.type);

                    return (
                      <button
                        key={node.id}
                        onClick={() => setSelectedNode(node)}
                        className={`text-left p-3.5 rounded-xl border transition-all duration-200 flex flex-col justify-between cursor-pointer relative overflow-hidden ${
                          isSelected
                            ? "bg-primary/10 border-primary ring-2 ring-primary/30 shadow-md scale-[1.02]"
                            : "bg-card hover:bg-card/80 border-border/60 hover:border-primary/40"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div className={`p-2 rounded-lg ${isSelected ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"}`}>
                            <IconComp className="w-5 h-5" />
                          </div>
                          <Badge variant="outline" className={`text-[10px] uppercase font-mono px-2 py-0.5 border ${badgeClass}`}>
                            {node.type}
                          </Badge>
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-foreground leading-tight">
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

              {/* Selected Node Drawer */}
              {activeNode && (
                <div className="p-5 rounded-xl bg-card border border-primary/30 shadow-lg space-y-3">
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
                      Key Responsibilities:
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
