import { X } from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { ISO_LANGUAGES } from "@/lib/constants";

export function ActiveLocales({ languages, onRemove }) {
  if (languages.length === 0) return null;

  return (
    <div className="px-6 py-2.5 border-b border-white/5 flex items-center gap-2.5 flex-wrap bg-muted/10 min-h-[48px]">
      <span className="text-[9px] font-black text-muted-foreground/40 uppercase tracking-[0.25em] mr-1">
        Active Locales:
      </span>
      {languages.map(l => {
        const info = ISO_LANGUAGES.find(i => i.id === l);
        const label = info ? info.countryCode : l.split('-')[1] || l;
        
        // Dynamic native display name
        const displayNames = new Intl.DisplayNames(['en'], { type: 'language' });
        const fullName = displayNames.of(l);

        return (
          <Badge 
            key={l} 
            variant="outline" 
            className="h-7 px-3 gap-2 rounded-full bg-primary/5 hover:bg-primary/10 border-primary/20 text-primary font-black transition-all group/badge"
            title={fullName}
          >
            <span className="text-[9px] tracking-widest">{label.toUpperCase()}</span>
            <button 
              onClick={() => onRemove(l)}
              className="p-0.5 rounded-md hover:bg-primary/20 transition-all text-primary/40 hover:text-primary"
            >
              <X className="w-3 h-3" />
            </button>
          </Badge>
        );
      })}
    </div>
  );
}