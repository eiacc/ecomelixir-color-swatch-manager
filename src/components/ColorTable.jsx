import { Trash2, MoreHorizontal, GripVertical } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { cn } from "@/lib/utils";
import { ISO_LANGUAGES } from "@/lib/constants";

// DnD Kit Imports
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  horizontalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

function SortableTableHead({ lang, isActive }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: lang });

  const langInfo = ISO_LANGUAGES.find(i => i.id === lang);
  const country = langInfo ? langInfo.countryCode : lang.split('-')[1] || lang;
  const language = langInfo ? langInfo.languageCode : lang.split('-')[0] || '';
  
  // High-performance native language name lookup
  const displayNames = new Intl.DisplayNames(['en'], { type: 'language' });
  const fullName = displayNames.of(lang);

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
    zIndex: isDragging ? 50 : undefined,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <TableHead
      ref={setNodeRef}
      style={style}
      className={cn(
        "group relative min-w-[135px] px-4 py-5 font-black text-[9px] uppercase text-muted-foreground/70 transition-colors hover:bg-muted/30 cursor-default border-r border-border/40 last:border-r-0",
        isActive && "text-primary"
      )}
    >
      <div className="flex flex-col items-center justify-center gap-0.5">
        <span className="truncate max-w-[100px]" title={fullName}>{country.toUpperCase()}</span>
        <span className="text-[7px] opacity-40 font-bold">({language.toUpperCase()})</span>
        <div
          {...attributes}
          {...listeners}
          className="absolute right-0 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 cursor-grab active:cursor-grabbing p-1 hover:bg-primary/10 rounded-md transition-all"
        >
          <GripVertical className="w-3 h-3 text-primary" />
        </div>
      </div>
    </TableHead>
  );
}

export function ColorTable({
  languages,
  colorData,
  onUpdateHex,
  onUpdateName,
  onRemoveRow,
  currentPage,
  totalPages,
  onPageChange,
  onReorder
}) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={(event) => {
        const { active, over } = event;
        if (active && over && active.id !== over.id) {
          const oldIndex = languages.indexOf(active.id);
          const newIndex = languages.indexOf(over.id);
          const newArr = [...languages];
          const [removed] = newArr.splice(oldIndex, 1);
          newArr.splice(newIndex, 0, removed);
          onReorder(newArr);
        }
      }}
    >
      <SortableContext items={languages} strategy={horizontalListSortingStrategy}>
        <div className="flex flex-col h-full bg-card/10">
          <div className="flex-1 overflow-auto custom-scrollbar">
            <Table className="border-collapse table-fixed w-max min-w-full">
              <TableHeader className="bg-[#0a0a0a] sticky top-0 z-50 border-b border-white/5">
                <TableRow className="border-b-0 hover:bg-transparent h-14">
                  <TableHead className="w-[180px] min-w-[180px] sticky left-0 z-50 bg-[#0a0a0a] px-8 py-0 font-black text-[10px] uppercase text-primary border-r border-white/5">
                    Identity
                  </TableHead>
                  <TableHead className="w-[84px] min-w-[84px] sticky left-[180px] z-50 bg-[#0a0a0a] text-center p-0 font-black text-[10px] uppercase text-muted-foreground/30 border-r border-white/10 shadow-[8px_0_24px_-12px_rgba(0,0,0,1)]">
                    Action
                  </TableHead>
                  {languages.map((lang) => (
                    <SortableTableHead key={lang} lang={lang} isActive={false} />
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {colorData.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={languages.length + 2} className="h-96 text-center bg-muted/5 backdrop-blur-sm">
                      <div className="flex flex-col items-center justify-center gap-6 animate-in fade-in zoom-in duration-700">
                        <div className="relative">
                          <div className="absolute inset-0 bg-primary/20 blur-[40px] rounded-full scale-150 opacity-50" />
                          <div className="relative bg-[#0a0a0a] border border-white/5 p-8 rounded-[2.5rem] shadow-2xl">
                            <MoreHorizontal className="w-12 h-12 text-primary/40" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <p className="text-2xl font-black tracking-tighter text-foreground/90 italic">Empty Palette<span className="text-primary">.</span></p>
                          <p className="text-sm font-bold text-muted-foreground/40 max-w-xs mx-auto leading-relaxed">
                            Start your journey by adding a unique color variant or importing a localized definition.
                          </p>
                        </div>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  colorData.map((row, idx) => (
                    <TableRow key={idx} className="group border-b border-white/[0.02] hover:bg-primary/[0.02] transition-colors last:border-0 h-[54px]">
                      <TableCell className="sticky left-0 z-40 bg-[#0a0a0a] px-8 border-r border-white/5">
                        <div className="flex items-center gap-4 text-xs md:text-sm">
                          <div className="relative group/color shrink-0">
                            <div
                              className="w-8 h-8 rounded-lg shadow-inner border border-white/5 ring-1 ring-black/40 transition-transform active:scale-90 cursor-pointer"
                              style={{ backgroundColor: row.hex }}
                            />
                            <input
                              type="color"
                              value={row.hex}
                              onChange={(e) => onUpdateHex(idx, e.target.value)}
                              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            />
                          </div>
                          <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                            <span className="text-[8px] font-black tracking-widest text-muted-foreground/30 uppercase leading-none">ID / HEX</span>
                            <Input
                              value={row.hex.toUpperCase()}
                              onChange={(e) => {
                                let val = e.target.value;
                                if (val && !val.startsWith('#')) val = '#' + val;
                                onUpdateHex(idx, val);
                              }}
                              className="h-7 w-full border-none bg-transparent p-0 font-mono text-[11px] font-bold tracking-tighter text-foreground/80 focus-visible:ring-0 focus-visible:bg-white/[0.03] transition-colors uppercase"
                            />
                          </div>
                        </div>
                      </TableCell>

                      <TableCell className="w-[84px] min-w-[84px] sticky left-[180px] z-40 bg-[#0a0a0a] p-0 text-center border-r border-white/10 shadow-[8px_0_32px_-16px_rgba(0,0,0,1)]">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onRemoveRow(idx)}
                          className="h-8 w-8 rounded-lg text-muted-foreground/40 hover:text-destructive hover:bg-destructive/10 transition-all opacity-20 group-hover:opacity-100 mx-auto"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </TableCell>

                      {languages.map(lang => (
                        <TableCell key={lang} className="p-0.5 min-w-[135px] border-r border-white/[0.02] last:border-r-0">
                          <Input
                            value={row.names[lang] || ''}
                            onChange={(e) => onUpdateName(idx, lang, e.target.value)}
                            placeholder={lang === 'en-US' ? "NAME" : row.names['en-US'] || "..."}
                            className="h-8 w-full rounded-lg border-none bg-transparent hover:bg-white/[0.03] px-3 font-bold text-[10px] transition-all focus:bg-background focus:ring-1 focus:ring-primary/10 placeholder:text-muted-foreground/10 truncate text-center"
                            title={row.names[lang] || ''}
                          />
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          <div className="p-6 border-t border-border/40 bg-muted/5">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      if (currentPage > 1) onPageChange(currentPage - 1);
                    }}
                    className={cn(currentPage === 1 && "pointer-events-none opacity-20")}
                  />
                </PaginationItem>

                {[...Array(totalPages)].map((_, i) => (
                  <PaginationItem key={i + 1}>
                    <PaginationLink
                      href="#"
                      isActive={currentPage === i + 1}
                      onClick={(e) => {
                        e.preventDefault();
                        onPageChange(i + 1);
                      }}
                      className="rounded-xl font-bold"
                    >
                      {i + 1}
                    </PaginationLink>
                  </PaginationItem>
                ))}

                <PaginationItem>
                  <PaginationNext
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      if (currentPage < totalPages) onPageChange(currentPage + 1);
                    }}
                    className={cn(currentPage === totalPages && "pointer-events-none opacity-20")}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </div>
      </SortableContext>
    </DndContext>
  );
}