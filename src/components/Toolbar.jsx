import * as React from 'react';
import { Plus, Download, Upload, Undo2, Redo2, Search, Check, ChevronsUpDown } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { ISO_LANGUAGES } from "@/lib/constants";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";


export function Toolbar({
  languages,
  onAddLanguage,
  fileInputRef,
  onImport,
  onAddColor,
  onExport,
  undo,
  redo,
  canUndo,
  canRedo
}) {
  const [open, setOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");

  const popularLanguages = ISO_LANGUAGES.filter(iso => iso.isPopular);
  const otherLanguages = ISO_LANGUAGES.filter(iso => !iso.isPopular);

  return (
    <div className="flex flex-col gap-6 p-4 md:p-8 md:flex-row md:items-center md:justify-between bg-muted/20 border-b border-border/40 backdrop-blur-md">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        {/* Undo / Redo Container */}
        <div className="flex items-center gap-1 p-1 bg-background/40 rounded-2xl border border-border/40 shadow-sm w-fit">
          <Button
            variant="ghost"
            size="icon"
            onClick={undo}
            disabled={!canUndo}
            className="h-10 w-10 rounded-xl hover:bg-accent disabled:opacity-30 transition-all"
            title="Undo (Ctrl+Z)"
          >
            <Undo2 className="w-5 h-5 text-muted-foreground" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={redo}
            disabled={!canRedo}
            className="h-10 w-10 rounded-xl hover:bg-accent disabled:opacity-30 transition-all"
            title="Redo (Ctrl+Y)"
          >
            <Redo2 className="w-5 h-5 text-muted-foreground" />
          </Button>
        </div>

        <Separator orientation="vertical" className="hidden sm:block h-8 bg-white/5" />

        {/* Searchable Locale Selector */}
        <Popover open={open} onOpenChange={(val) => {
          setOpen(val);
          if (!val) setSearchQuery(""); // Reset query on close
        }}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={open}
              className="w-full sm:w-[240px] h-12 justify-between rounded-2xl bg-background/40 border-border/40 hover:bg-accent/30 font-bold transition-all shadow-sm"
            >
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-muted-foreground/60" />
                <span>Add Locale...</span>
              </div>
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-40" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[calc(100vw-2rem)] sm:w-[300px] p-0 rounded-2xl overflow-hidden shadow-2xl border-border/40 bg-popover/90 backdrop-blur-md">
            <Command className="bg-transparent" prophecies={true}>
              <CommandInput 
                placeholder="Search regions..." 
                className="h-14 font-medium border-none focus:ring-0" 
                value={searchQuery}
                onValueChange={setSearchQuery}
              />
              <CommandList className="max-h-[300px] md:max-h-[400px]">
                <CommandEmpty className="py-8 text-center text-sm text-muted-foreground font-medium">
                  Search to find more regions...
                </CommandEmpty>
                
                <CommandGroup heading="Recommended" className="p-2">
                  {popularLanguages.map((iso) => (
                    <CommandItem
                      key={iso.id}
                      value={iso.text}
                      onSelect={() => {
                        onAddLanguage(iso.id);
                        setOpen(false);
                      }}
                      className="rounded-xl py-3 px-4 font-bold aria-selected:bg-primary aria-selected:text-primary-foreground cursor-pointer transition-all mb-1"
                    >
                      <div className="flex items-center gap-3">
                        <Check className={cn("h-4 w-4 opacity-0", languages.includes(iso.id) && "opacity-100")} />
                        <div className="flex flex-col gap-0.5">
                          <span>{iso.label}</span>
                          <span className="text-[10px] opacity-40">Source: {iso.languageCode} ({iso.tag})</span>
                        </div>
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>

                {searchQuery.length > 0 && (
                  <CommandGroup heading="All Suggestions" className="p-2 border-t border-border/20">
                    {otherLanguages.map((iso) => (
                      <CommandItem
                        key={iso.id}
                        value={iso.text}
                        onSelect={() => {
                          onAddLanguage(iso.id);
                          setOpen(false);
                        }}
                        className="rounded-xl py-3 px-4 font-bold aria-selected:bg-primary aria-selected:text-primary-foreground cursor-pointer transition-all mb-1"
                      >
                        <div className="flex items-center gap-3">
                          <Check className={cn("h-4 w-4 opacity-0", languages.includes(iso.id) && "opacity-100")} />
                          <div className="flex flex-col gap-0.5">
                            <span>{iso.label}</span>
                            <span className="text-[10px] opacity-40">Source: {iso.languageCode} ({iso.tag})</span>
                          </div>
                        </div>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                )}
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
        <input type="file" ref={fileInputRef} className="hidden" accept=".json" onChange={onImport} />
        
        <div className="flex items-center gap-2 p-1.5 bg-background/40 rounded-2xl border border-border/40 shadow-sm w-full sm:w-auto overflow-x-auto no-scrollbar">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => fileInputRef.current?.click()}
            className="flex-1 sm:flex-initial h-10 px-4 rounded-xl hover:bg-accent font-bold transition-all whitespace-nowrap"
          >
            <Upload className="w-4 h-4 mr-2 text-blue-400" /> Import
          </Button>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={onAddColor}
            className="flex-1 sm:flex-initial h-10 px-4 rounded-xl hover:bg-accent font-bold transition-all whitespace-nowrap"
          >
            <Plus className="w-4 h-4 mr-2 text-teal-400" /> Color
          </Button>
          <Popover>
            <PopoverTrigger asChild>
              <Button 
                size="sm"
                className="flex-[2] sm:flex-initial h-10 px-6 rounded-xl bg-primary text-primary-foreground font-black shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all group/export whitespace-nowrap"
              >
                <Download className="w-4 h-4 mr-2 transition-transform group-hover/export:-translate-y-0.5" /> 
                Export 
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-2 rounded-2xl border-white/5 bg-[#0a0a0a] backdrop-blur-xl shadow-2xl">
              <div className="flex flex-col gap-1">
                <Button
                  variant="ghost"
                  className="h-12 w-full justify-start rounded-xl hover:bg-white/5 gap-3 group"
                  onClick={() => onExport({ minified: false })}
                >
                  <div className="bg-blue-500/10 p-2 rounded-lg group-hover:bg-blue-500/20 transition-colors">
                    <Download className="w-3.5 h-3.5 text-blue-400" />
                  </div>
                  <div className="flex flex-col items-start leading-none text-left">
                    <span className="font-bold text-xs tracking-tight text-foreground/90">Structured</span>
                  </div>
                </Button>
                <Button
                  variant="ghost"
                  className="h-12 w-full justify-start rounded-xl hover:bg-white/5 gap-3 group"
                  onClick={() => onExport({ minified: true })}
                >
                  <div className="bg-teal-500/10 p-2 rounded-lg group-hover:bg-teal-500/20 transition-colors">
                    <Download className="w-3.5 h-3.5 text-teal-400" />
                  </div>
                  <div className="flex flex-col items-start leading-none text-left">
                    <span className="font-bold text-xs tracking-tight text-foreground/90">Minified</span>
                  </div>
                </Button>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </div>
  );
}