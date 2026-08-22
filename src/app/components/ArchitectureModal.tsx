import { useState } from "react";
import { SystemArchitecture } from "../data/architectureData";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { 
  Network, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Sun, 
  Moon, 
  Clock, 
  ExternalLink 
} from "lucide-react";

interface ArchitectureModalProps {
  architecture: SystemArchitecture | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ArchitectureModal({ architecture, isOpen, onClose }: ArchitectureModalProps) {
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [bgMode, setBgMode] = useState<"dark" | "light" | "neutral">("dark");
  const [svgError, setSvgError] = useState<boolean>(false);

  if (!architecture) return null;

  const hasSvg = Boolean(architecture.svgPath) && !svgError;

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.25, 3));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.25, 0.4));
  const handleResetZoom = () => setZoomLevel(1);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-[94vw] w-[1250px] h-[85vh] p-0 gap-0 bg-[#090d16] text-slate-100 border border-primary/20 shadow-2xl overflow-hidden flex flex-col rounded-2xl">
        {/* Sleek Header */}
        <div className="px-6 py-4 bg-background/90 backdrop-blur-md border-b border-border/50 flex flex-wrap items-center justify-between gap-4 shrink-0 z-10">
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="gap-1.5 px-3 py-1 bg-primary/10 text-primary border-primary/30 text-xs font-semibold uppercase tracking-wider">
              <Network className="w-3.5 h-3.5" />
              Architecture
            </Badge>
            <DialogHeader className="p-0 space-y-0 text-left">
              <DialogTitle className="text-lg md:text-xl font-extrabold text-foreground leading-tight">
                {architecture.title}
              </DialogTitle>
            </DialogHeader>
          </div>

          {/* Quick Floating Viewport Controls */}
          {hasSvg && (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 bg-secondary/40 p-1 rounded-lg border border-border/40">
                <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground" onClick={handleZoomOut} title="Zoom Out">
                  <ZoomOut className="w-4 h-4" />
                </Button>
                <span className="text-xs font-mono w-12 text-center text-foreground font-medium">
                  {Math.round(zoomLevel * 100)}%
                </span>
                <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground" onClick={handleZoomIn} title="Zoom In">
                  <ZoomIn className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground" onClick={handleResetZoom} title="Reset View">
                  <RotateCcw className="w-4 h-4" />
                </Button>
                <div className="w-px h-4 bg-border/60 mx-1" />
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-7 w-7 text-muted-foreground hover:text-foreground"
                  onClick={() => setBgMode(bgMode === "dark" ? "light" : bgMode === "light" ? "neutral" : "dark")} 
                  title="Toggle Canvas Background"
                >
                  {bgMode === "light" ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-primary" />}
                </Button>
                {architecture.svgPath && (
                  <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground" asChild title="Open Raw SVG">
                    <a href={architecture.svgPath} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Main Landscape Diagram Canvas */}
        <div className="grow relative overflow-hidden bg-[#070a12] flex items-center justify-center">
          {hasSvg ? (
            <div className={`w-full h-full p-4 md:p-6 flex items-center justify-center overflow-auto custom-scrollbar ${
              bgMode === "light" ? "bg-white" : bgMode === "neutral" ? "bg-slate-900" : "bg-[#080c16]"
            }`}>
              <div 
                className="transition-transform duration-200 origin-center flex items-center justify-center w-full h-full"
                style={{ transform: `scale(${zoomLevel})` }}
              >
                <img
                  src={architecture.svgPath}
                  alt={`${architecture.title} Architecture Diagram`}
                  className="max-w-full max-h-full object-contain drop-shadow-xl select-none"
                  onError={() => setSvgError(true)}
                />
              </div>
            </div>
          ) : (
            /* COMING SOON LANDSCAPE PLACEHOLDER */
            <div className="w-full h-full flex flex-col items-center justify-center text-center p-8 space-y-4 bg-gradient-to-b from-secondary/10 via-background/60 to-background">
              <div className="p-5 rounded-full bg-primary/10 text-primary border border-primary/20 shadow-xl animate-pulse">
                <Clock className="w-12 h-12 text-primary" />
              </div>
              <div className="space-y-2 max-w-md">
                <Badge variant="outline" className="bg-amber-500/10 text-amber-400 border-amber-500/30 uppercase text-xs font-mono px-3 py-1">
                  Architecture Diagram Coming Soon
                </Badge>
                <h3 className="text-2xl font-bold text-foreground">
                  System Architecture Diagram Coming Soon
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The detailed SVG architecture diagram for <strong className="text-foreground">{architecture.title}</strong> is currently being refined and will be published shortly.
                </p>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
