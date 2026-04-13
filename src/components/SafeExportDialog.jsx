import * as React from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Copy, FileEdit, X } from 'lucide-react';
import { cn } from "@/lib/utils";

export function SafeExportDialog({ isOpen, onClose, onConfirm }) {
  const isFileSystemApiSupported = typeof window !== 'undefined' && 'showSaveFilePicker' in window;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md bg-[#0a0a0a] border-white/5 shadow-2xl rounded-[2rem] p-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/40 via-blue-500/40 to-primary/40" />
        
        <div className="p-8 space-y-8">
          <DialogHeader className="items-center text-center space-y-4">
            <div className="w-16 h-16 rounded-[2rem] bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <DialogTitle className="text-2xl font-black tracking-tighter italic">Export Safety Check</DialogTitle>
              <DialogDescription className="text-muted-foreground/60 font-medium leading-relaxed">
                You are downloading <span className="text-foreground">ecomelixir-color-swatches.json</span>. 
                Multiple downloads may create duplicates (e.g., "... (1).json") in your folder.
              </DialogDescription>
            </div>
          </DialogHeader>

          <div className="grid gap-3">
            <Button
              onClick={() => onConfirm('replace')}
              disabled={!isFileSystemApiSupported}
              className={cn(
                "h-16 rounded-2xl justify-start px-6 gap-4 bg-primary/10 hover:bg-primary/20 border-primary/20 group relative overflow-hidden transition-all duration-300",
                !isFileSystemApiSupported && "opacity-50 grayscale cursor-not-allowed"
              )}
            >
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-500">
                <FileEdit className="w-5 h-5" />
              </div>
              <div className="flex flex-col items-start translate-y-[1px]">
                <span className="font-black text-sm tracking-tight text-foreground italic">Replace Existing File</span>
                <span className="text-[10px] font-bold text-muted-foreground/40 uppercase tracking-widest">Recommended: prevents duplicates</span>
              </div>
            </Button>

            <Button
              onClick={() => onConfirm('download')}
              variant="ghost"
              className="h-16 rounded-2xl justify-start px-6 gap-4 border border-white/5 hover:bg-white/5 group transition-all duration-300"
            >
              <div className="p-2.5 rounded-xl bg-white/5 text-muted-foreground group-hover:text-primary transition-colors">
                <Copy className="w-5 h-5" />
              </div>
              <div className="flex flex-col items-start translate-y-[1px]">
                <span className="font-bold text-sm tracking-tight text-foreground/80 lowercase italic font-black">Download new copy</span>
                <span className="text-[10px] font-bold text-muted-foreground/40 uppercase tracking-widest">Standard browser download</span>
              </div>
            </Button>
          </div>

          <DialogFooter className="sm:justify-center">
            <Button
              variant="link"
              onClick={onClose}
              className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/30 hover:text-primary transition-colors"
            >
              Cancel Export
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}
