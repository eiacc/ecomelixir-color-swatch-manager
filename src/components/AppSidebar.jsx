import { Palette, BookOpen, Settings2 } from 'lucide-react';
import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";

export function AppSidebar({ activeTab, onTabChange }) {
  const items = [
    {
      title: "Language Editor",
      id: "editor",
      icon: Palette,
    },
    {
      title: "Documentation",
      id: "docs",
      icon: BookOpen,
    },
  ];

  return (
    <Sidebar collapsible="icon" className="border-r border-white/5 bg-background/50 backdrop-blur-xl">
      <SidebarHeader className="h-20 flex items-center px-6 border-b border-white/5">
        <div className="flex items-center gap-4">
          <div className="bg-primary/20 p-2 rounded-2xl border border-primary/20 shadow-[0_0_15px_rgba(var(--primary),0.2)]">
            <Settings2 className="w-5 h-5 text-primary" />
          </div>
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="font-black text-lg tracking-tighter leading-none mb-0.5">
              Elixir<span className="text-primary">.</span>
            </span>
            <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-[0.2em] opacity-40">
              V-Next Engine
            </span>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent className="group-data-[collapsible=icon]:px-0 px-3 pt-6">
        <SidebarGroup>
          <SidebarGroupLabel className="px-4 mb-4 text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground/30 group-data-[collapsible=icon]:hidden">
            Management
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-3 group-data-[collapsible=icon]:gap-2">
              {items.map((item) => (
                <SidebarMenuItem key={item.id} className="flex justify-center">
                  <SidebarMenuButton 
                    isActive={activeTab === item.id}
                    onClick={() => onTabChange(item.id)}
                    tooltip={item.title}
                    className={cn(
                      "group rounded-xl transition-all duration-500",
                      "group-data-[collapsible=icon]:w-10 group-data-[collapsible=icon]:h-10 group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:justify-center",
                      activeTab === item.id 
                        ? "bg-primary/10 border border-primary/20 shadow-[inset_0_0_12px_rgba(var(--primary),0.05)]" 
                        : "hover:bg-white/[0.03] border border-transparent",
                      "w-full h-12"
                    )}
                  >
                    <item.icon className={cn(
                      "transition-all duration-500",
                      "group-data-[collapsible=icon]:w-4.5 group-data-[collapsible=icon]:h-4.5",
                      activeTab === item.id 
                        ? 'text-primary scale-110 drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]' 
                        : 'text-muted-foreground/40 group-hover:text-muted-foreground',
                      "w-4.5 h-4.5"
                    )} />
                    <span className={cn(
                      "font-bold text-[13px] tracking-tight ml-2 group-data-[collapsible=icon]:hidden transition-colors duration-500",
                      activeTab === item.id ? "text-foreground" : "text-muted-foreground/60"
                    )}>
                      {item.title}
                    </span>
                    {activeTab === item.id && (
                      <div className="ml-auto w-1 h-4 rounded-full bg-primary group-data-[collapsible=icon]:hidden shadow-[0_0_10px_rgba(var(--primary),0.5)]" />
                    )}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>

          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      
      <SidebarFooter className="p-6 border-t border-border/50 group-data-[collapsible=icon]:hidden">
        <div className="text-[10px] text-muted-foreground uppercase tracking-widest text-center">
          V-Next Theme Latest
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
