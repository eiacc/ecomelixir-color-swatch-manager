import * as React from 'react';
import { 
  Info, Terminal, Book, Code2, ShieldCheck, Zap, 
  Upload, Download, Search, FileJson, MinusCircle, 
  CheckCircle2, Store, Users, Laptop
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Documentation() {
  const [activeBranch, setActiveBranch] = React.useState('merchant');

  return (
    <div className="flex flex-col gap-8 max-w-6xl mx-auto pb-20">
      {/* Branch Switcher */}
      <div className="flex items-center p-1.5 bg-muted/20 border border-border/40 rounded-[2rem] w-fit mx-auto backdrop-blur-xl shadow-2xl">
        <Button
          variant="ghost"
          onClick={() => setActiveBranch('merchant')}
          className={cn(
            "h-12 px-8 rounded-full font-black text-xs tracking-widest uppercase transition-all duration-500",
            activeBranch === 'merchant' 
              ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 scale-105" 
              : "text-muted-foreground/40 hover:text-muted-foreground hover:bg-white/5"
          )}
        >
          <Store className="w-4 h-4 mr-2" /> Merchant Guide
        </Button>
        <Button
          variant="ghost"
          onClick={() => setActiveBranch('developer')}
          className={cn(
            "h-12 px-8 rounded-full font-black text-xs tracking-widest uppercase transition-all duration-500",
            activeBranch === 'developer' 
              ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 scale-105" 
              : "text-muted-foreground/40 hover:text-muted-foreground hover:bg-white/5"
          )}
        >
          <Laptop className="w-4 h-4 mr-2" /> Developer Specs
        </Button>
      </div>

      {activeBranch === 'merchant' ? (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-12">
          {/* Header */}
          <div className="text-center space-y-2">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter italic">Merchant Playbook<span className="text-primary">.</span></h2>
            <p className="text-muted-foreground/60 font-bold uppercase text-[10px] tracking-[0.3em]">Shopify Integration Standard Operating Procedures</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* New Setup */}
            <Card className="border-border/40 bg-card/30 shadow-2xl backdrop-blur-md overflow-hidden group">
              <div className="h-2 bg-blue-500/40 w-full" />
              <CardHeader className="pt-8 px-8 pb-4">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-blue-500/10 text-blue-400 rounded-2xl group-hover:rotate-12 transition-transform duration-500">
                    <Zap size={28} />
                  </div>
                  <div className="space-y-1">
                    <CardTitle className="text-2xl font-black tracking-tight italic">New Setup</CardTitle>
                    <p className="text-xs font-bold text-blue-500/60 uppercase tracking-widest">Initial Configuration</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="px-8 pb-10 space-y-6">
                <p className="text-sm text-muted-foreground leading-relaxed">If you haven't implemented color swatches in your Shopify store yet, follow these steps to get started.</p>
                <div className="space-y-4">
                  {[
                    { step: 1, text: "Define your unique color variants and translations in the Editor (starts with English only)." },
                    { step: 2, text: "Hit the 'Export' button in the toolbar." },
                    { step: 3, text: "Select 'Production Minified' for the fastest site performance.", highlight: true },
                    { step: 4, text: "Login to Shopify -> 'Content' -> 'Files'." },
                    { step: 5, text: "Upload the exported file. If using the Ecomelixir theme, it applies automatically." }
                  ].map((item) => (
                    <div key={item.step} className="flex gap-4 group/step">
                      <div className="shrink-0 w-6 h-6 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-[10px] font-black text-blue-400 group-hover/step:bg-blue-500 group-hover/step:text-white transition-colors duration-300">
                        {item.step}
                      </div>
                      <p className={cn("text-sm leading-tight", item.highlight ? "font-black text-foreground" : "text-muted-foreground/80 font-medium")}>
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Existing Setup */}
            <Card className="border-border/40 bg-card/30 shadow-2xl backdrop-blur-md overflow-hidden group">
              <div className="h-2 bg-teal-500/40 w-full" />
              <CardHeader className="pt-8 px-8 pb-4">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-teal-500/10 text-teal-400 rounded-2xl group-hover:rotate-12 transition-transform duration-500">
                    <FileJson size={28} />
                  </div>
                  <div className="space-y-1">
                    <CardTitle className="text-2xl font-black tracking-tight italic">Updating Swatches</CardTitle>
                    <p className="text-xs font-bold text-teal-500/60 uppercase tracking-widest">Ongoing Maintenance</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="px-8 pb-10 space-y-6">
                <p className="text-sm text-muted-foreground leading-relaxed">Already have swatches configured? Here's how to safely update your definitions.</p>
                <div className="space-y-4">
                  {[
                    { step: 1, icon: Search, text: "Go to Shopify Files and search for 'ecomelixir-color-swatches'." },
                    { step: 2, icon: Download, text: "Click the file, then hit the 'Download' icon in the upper right corner." },
                    { step: 3, icon: Upload, text: "In this Color Manager, click 'Import' and select the downloaded file." },
                    { step: 4, icon: Code2, text: "Edit your colors or add new translations as needed." },
                    { step: 5, icon: MinusCircle, text: "Export as 'Minified', then delete the old file from Shopify Files." },
                    { step: 6, icon: CheckCircle2, text: "Upload the updated file to Shopify to verify your changes.", highlight: true }
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-4 group/step">
                      <div className="shrink-0 w-6 h-6 rounded-full bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 group-hover/step:bg-teal-500 group-hover/step:text-white transition-colors duration-300">
                        <item.icon size={12} />
                      </div>
                      <p className={cn("text-sm leading-tight", item.highlight ? "font-black text-foreground" : "text-muted-foreground/80 font-medium")}>
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      ) : (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter italic">Technical Specs<span className="text-primary">.</span></h2>
            <p className="text-muted-foreground/60 font-bold uppercase text-[10px] tracking-[0.3em]">Developer Engine Documentation</p>
          </div>

          <Card className="border-border/40 bg-slate-950/40 shadow-2xl backdrop-blur-sm group hover:border-primary/20 transition-all duration-300 overflow-hidden">
            <CardHeader className="flex flex-row items-center gap-4 pb-4 px-8 pt-8">
              <div className="p-3 bg-primary/10 text-primary rounded-2xl group-hover:scale-110 transition-transform duration-300">
                <Terminal size={24} />
              </div>
              <div className="space-y-1">
                <CardTitle className="text-2xl font-bold tracking-tight">Integration Guide</CardTitle>
                <p className="text-sm text-primary/60 font-medium uppercase tracking-tighter">Schema Definitions</p>
              </div>
            </CardHeader>
            <CardContent className="px-8 pb-8 space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/40">
                    <Code2 size={14} /> Global Schema
                  </div>
                  <div className="p-6 rounded-[2rem] bg-slate-900 border border-white/5 font-mono text-sm leading-relaxed shadow-inner">
                    <div className="text-muted-foreground/40 text-[10px] mb-2 uppercase font-black">// Production JSON</div>
                    <span className="text-purple-400">JSON</span>[<span className="text-teal-400">iso_code</span>][<span className="text-orange-400">color_id</span>] = <span className="text-blue-400">"hex_value"</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed font-bold">
                    The engine normalizes all keys to lower-case ISO 639-1 tags. Swatch identifiers are sanitized for safe CSS/Liquid consumption.
                  </p>
                </div>
                
                <div className="space-y-6">
                  <div className="flex gap-4 p-5 rounded-3xl bg-white/[0.02] border border-white/5">
                    <div className="mt-1 shrink-0 text-primary"><ShieldCheck size={20} /></div>
                    <div className="space-y-1">
                      <p className="font-black text-sm tracking-tight italic">Single Source of Truth</p>
                      <p className="text-[11px] text-muted-foreground font-medium leading-relaxed">
                        The English (EN) locale serves as the anchor for key generation. Ensure it is populated during development to prevent swatch ghosting.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-5 rounded-3xl bg-white/[0.02] border border-white/5">
                    <div className="mt-1 shrink-0 text-orange-400"><Zap size={20} /></div>
                    <div className="space-y-1">
                      <p className="font-black text-sm tracking-tight italic">Hydration Strategy</p>
                      <p className="text-[11px] text-muted-foreground font-medium leading-relaxed">
                        Theme assets are hydrated asynchronously. Using minified exports is mandatory for performance scores above 90.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}