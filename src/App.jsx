import { useState, useRef, useEffect, useCallback } from 'react';
import { Card } from "@/components/ui/card";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useHistoryState } from "./hooks/use-history-state";

// Extracted Components
import { Documentation } from './components/Documentation';
import { Toolbar } from './components/Toolbar';
import { ActiveLocales } from './components/ActiveLocales';
import { ColorTable } from './components/ColorTable';
import { AppSidebar } from './components/AppSidebar';
import { SafeExportDialog } from './components/SafeExportDialog';

const DEFAULT_LANGS = ['en'];
const ITEMS_PER_PAGE = 20;

export default function App() {
  // --- STATE ---
  const [activeTab, setActiveTab] = useState('editor');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedLang, setSelectedLang] = useState('');
  const [isExportDialogOpen, setIsExportDialogOpen] = useState(false);
  const [pendingExportOptions, setPendingExportOptions] = useState(null);
  const fileInputRef = useRef(null);

  // Unified History State
  const [state, setState, { undo, redo, canUndo, canRedo }] = useHistoryState({
    languages: DEFAULT_LANGS,
    colorData: []
  });

  const { languages, colorData } = state;

  // --- ACTIONS ---
  const handleReorderLanguages = useCallback((newLangs) => {
    setState({ languages: newLangs, colorData });
  }, [colorData, setState]);

  const addLanguage = useCallback((code) => {
    if (!code) return;

    let newLangs;
    if (languages.includes(code)) {
      // Move existing to the front
      newLangs = [code, ...languages.filter(l => l !== code)];
    } else {
      // Add new to the front
      newLangs = [code, ...languages];
    }

    const newData = colorData.map(row => {
      const updatedNames = { ...row.names };
      if (!(code in updatedNames)) updatedNames[code] = "";
      return { ...row, names: updatedNames };
    });

    setState({ languages: newLangs, colorData: newData });
    setSelectedLang('');
  }, [languages, colorData, setState]);

  const removeLanguage = useCallback((code) => {
    if (languages.length <= 1) return alert("Must retain at least one column.");
    if (confirm(`Remove the entire ${code} locale?`)) {
      setState({
        languages: languages.filter(l => l !== code),
        colorData
      });
    }
  }, [languages, colorData, setState]);

  const addColorRow = useCallback(() => {
    const names = {};
    languages.forEach(l => names[l] = "");
    setState({
      languages,
      colorData: [{ hex: '#2563EB', names }, ...colorData] // Add to top
    });
  }, [languages, colorData, setState]);

  const removeColorRow = useCallback((index) => {
    const globalIndex = (currentPage - 1) * ITEMS_PER_PAGE + index;
    if (confirm("Delete this variant?")) {
      const newData = [...colorData];
      newData.splice(globalIndex, 1);
      setState({ languages, colorData: newData });
    }
  }, [languages, colorData, currentPage, setState]);

  const updateHex = useCallback((index, newHex) => {
    const globalIndex = (currentPage - 1) * ITEMS_PER_PAGE + index;
    const newData = colorData.map((row, i) => 
      i === globalIndex ? { ...row, hex: newHex } : row
    );
    setState({ languages, colorData: newData });
  }, [languages, colorData, currentPage, setState]);

  const updateName = useCallback((index, lang, newName) => {
    const globalIndex = (currentPage - 1) * ITEMS_PER_PAGE + index;
    const newData = colorData.map((row, i) => 
      i === globalIndex ? { ...row, names: { ...row.names, [lang]: newName } } : row
    );
    setState({ languages, colorData: newData });
  }, [languages, colorData, currentPage, setState]);

  // --- KEYBOARD SHORTCUTS & BROWSER WARNING ---
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
        if (e.shiftKey) redo();
        else undo();
      } else if ((e.metaKey || e.ctrlKey) && e.key === 'y') {
        redo();
      }
    };

    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = ''; // Standard browser warning
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [undo, redo]);

  // --- JSON I/O ---
  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target.result);
        let importedLangs = Object.keys(json);

        // Alignment Logic: Use Hex as the unique identifier across locales
        const hexMap = {}; // hex -> { [lang]: name }
        
        importedLangs.forEach(lang => {
          Object.entries(json[lang]).forEach(([name, hex]) => {
            const upperHex = hex.toUpperCase();
            if (!hexMap[upperHex]) hexMap[upperHex] = {};
            hexMap[upperHex][lang] = name;
          });
        });

        const parsedData = Object.entries(hexMap).map(([hex, names]) => ({
          hex,
          names
        }));

        setState({ languages: importedLangs, colorData: parsedData });
        setCurrentPage(1);
      } catch (err) {
        alert("Invalid JSON format");
      }
    };
    reader.readAsText(file);
    e.target.value = null;
  };

  const handleExport = (options = { minified: false }) => {
    setPendingExportOptions(options);
    setIsExportDialogOpen(true);
  };

  const onConfirmExport = async (type) => {
    setIsExportDialogOpen(false);
    const options = pendingExportOptions || { minified: false };
    const anchorLang = languages[0] || 'en';
    
    // Prepare the Output JSON
    const output = {};
    languages.forEach(lang => {
      const langOutput = {};
      let hasData = false;
      colorData.forEach(row => {
        const rawName = row.names[lang] || "";
        const trimmedName = rawName.trim();
        const fallbackName = (row.names[anchorLang] || "").trim();
        
        if (options.minified) {
          if (trimmedName === "") return;
          if (lang !== anchorLang && trimmedName === fallbackName) return;
        }

        let finalName = trimmedName !== "" ? trimmedName : fallbackName;
        if (!finalName || finalName === "") finalName = `variant_${row.hex.replace('#', '')}`;
        langOutput[finalName] = row.hex;
        hasData = true;
      });
      if (hasData || !options.minified) {
        output[lang] = langOutput;
      }
    });

    const jsonString = options.minified 
      ? JSON.stringify(output) 
      : JSON.stringify(output, null, 2);

    if (type === 'replace' && 'showSaveFilePicker' in window) {
      try {
        const handle = await window.showSaveFilePicker({
          suggestedName: 'ecomelixir-color-swatches.json',
          types: [{
            description: 'JSON Files',
            accept: { 'application/json': ['.json'] },
          }],
        });
        const writable = await handle.createWritable();
        await writable.write(jsonString);
        await writable.close();
      } catch (err) {
        if (err.name !== 'AbortError') console.error("Save failed:", err);
      }
    } else {
      // Standard Download Copy
      const blob = new Blob([jsonString], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = "ecomelixir-color-swatches.json";
      a.click();
      URL.revokeObjectURL(url);
    }
    setPendingExportOptions(null);
  };

  // --- PAGINATION ---
  const totalPages = Math.max(1, Math.ceil(colorData.length / ITEMS_PER_PAGE));
  const paginatedData = colorData.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  // --- RENDER ---
  return (
    <TooltipProvider>
      <SidebarProvider>
        <div className="flex min-h-screen w-full bg-[#050505] text-foreground font-satoshi selection:bg-primary/30 antialiased">
          <AppSidebar activeTab={activeTab} onTabChange={setActiveTab} />
          
          <SidebarInset className="flex flex-col flex-1 min-w-0 bg-transparent">
            {/* Mobile Header */}
            <header className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-white/5 bg-[#0a0a0a]/50 backdrop-blur-md px-4 md:hidden sticky top-0 z-[60]">
              <div className="flex items-center gap-2">
                <SidebarTrigger className="-ml-1" />
                <Separator orientation="vertical" className="mr-2 h-4 bg-white/5" />
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/20">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <span className="font-black text-sm tracking-tighter antialiased">Elixir<span className="text-primary">.</span></span>
                </div>
              </div>
            </header>

            <main className="flex-1 flex flex-col min-h-0 overflow-hidden relative">
              {/* Ambient Background Glow */}
              <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px] pointer-events-none z-0" />
              <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none z-0" />

              <div className="flex-1 flex flex-col p-4 md:p-8 lg:p-12 xl:p-16 gap-6 md:gap-10 overflow-hidden relative z-10">
                <div className="flex flex-col gap-1 mx-auto w-full max-w-7xl">
                  <h1 className="text-3xl md:text-5xl lg:text-7xl font-black tracking-tighter italic leading-none">
                    {activeTab === 'editor' ? 'Editor' : 'Documentation'}
                    <span className="text-primary">.</span>
                  </h1>
                  <p className="max-w-2xl text-[10px] md:text-xs lg:text-sm font-bold text-muted-foreground/50 uppercase tracking-[0.3em]">
                    {activeTab === 'editor' 
                      ? 'Localized Theme Orchestration Engine' 
                      : 'System Resource Library'}
                  </p>
                </div>

                <div className="flex-1 flex flex-col bg-[#0a0a0a]/40 border border-white/5 rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl backdrop-blur-sm mx-auto w-full max-w-7xl animate-in fade-in slide-in-from-bottom-6 duration-1000">
                  {activeTab === 'editor' ? (
                    <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
                      <Toolbar
                        languages={languages}
                        selectedLang={selectedLang}
                        onSelectLang={setSelectedLang}
                        onAddLanguage={addLanguage}
                        fileInputRef={fileInputRef}
                        onImport={handleImport}
                        onAddColor={addColorRow}
                        onExport={handleExport}
                        undo={undo}
                        redo={redo}
                        canUndo={canUndo}
                        canRedo={canRedo}
                      />
                      <ActiveLocales languages={languages} onRemove={removeLanguage} />
                      <ColorTable
                        languages={languages}
                        colorData={paginatedData}
                        onUpdateHex={updateHex}
                        onUpdateName={updateName}
                        onRemoveRow={removeColorRow}
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                        onReorder={handleReorderLanguages}
                      />
                    </div>
                  ) : (
                    <div className="flex-1 overflow-y-auto overflow-x-hidden p-6 md:p-12 scrollbar-none">
                      <Documentation />
                    </div>
                  )}
                </div>
              </div>
            </main>
          </SidebarInset>
        </div>
      </SidebarProvider>
      <SafeExportDialog 
        isOpen={isExportDialogOpen} 
        onClose={() => setIsExportDialogOpen(false)} 
        onConfirm={onConfirmExport} 
      />
    </TooltipProvider>
  );
}