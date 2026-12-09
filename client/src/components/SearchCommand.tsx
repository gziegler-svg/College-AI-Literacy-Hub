import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { BookOpen, Brain, FileText, GraduationCap, Lightbulb, Search, Sparkles, Target } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import contentData from "../../../content-data.json";

interface SearchResult {
  id: string;
  title: string;
  description: string;
  url: string;
  category: string;
  icon: React.ReactNode;
}

export default function SearchCommand() {
  const [open, setOpen] = useState(false);
  const [, setLocation] = useLocation();

  // Keyboard shortcut: Cmd+K or Ctrl+K
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  // Build searchable content
  const searchableContent: SearchResult[] = [
    // Pages
    {
      id: "home",
      title: "Home",
      description: "Main landing page with overview of AI study tools",
      url: "/",
      category: "Pages",
      icon: <GraduationCap className="h-4 w-4" />,
    },
    {
      id: "tools",
      title: "AI Tools Directory",
      description: "Browse NotebookLM, Goblin Tools, Gemini, and Quizlet",
      url: "/tools",
      category: "Pages",
      icon: <Sparkles className="h-4 w-4" />,
    },
    {
      id: "study-path",
      title: "Study Path Navigator",
      description: "Interactive assessment to find your study approach",
      url: "/study-path",
      category: "Pages",
      icon: <Target className="h-4 w-4" />,
    },
    {
      id: "prompt-library",
      title: "Prompt Library",
      description: "Searchable templates for all study types",
      url: "/prompt-library",
      category: "Pages",
      icon: <BookOpen className="h-4 w-4" />,
    },
    {
      id: "context-guide",
      title: "Guiding AI Conversations",
      description: "Master effective AI conversation techniques",
      url: "/context-guide",
      category: "Pages",
      icon: <Brain className="h-4 w-4" />,
    },
    {
      id: "foundation",
      title: "Foundation Building",
      description: "Memorization and deep learning strategies",
      url: "/foundation",
      category: "Pages",
      icon: <BookOpen className="h-4 w-4" />,
    },
    {
      id: "training",
      title: "Training Your Brain",
      description: "Application and critical thinking development",
      url: "/training",
      category: "Pages",
      icon: <Brain className="h-4 w-4" />,
    },
    {
      id: "examples",
      title: "Example Conversations",
      description: "See good vs poor prompting in action",
      url: "/examples",
      category: "Pages",
      icon: <Lightbulb className="h-4 w-4" />,
    },
    {
      id: "resources",
      title: "Downloadable Resources",
      description: "PDF guides, checklists, and templates",
      url: "/resources",
      category: "Pages",
      icon: <FileText className="h-4 w-4" />,
    },
    // AI Tools
    ...contentData.aiTools.map((tool) => ({
      id: `tool-${tool.id}`,
      title: tool.name,
      description: tool.description,
      url: "/tools",
      category: "AI Tools",
      icon: <Sparkles className="h-4 w-4" />,
    })),
    // Prompts
    ...contentData.promptTemplates.map((prompt) => ({
      id: `prompt-${prompt.id}`,
      title: prompt.title,
      description: prompt.description,
      url: "/prompt-library",
      category: `Prompts - ${prompt.category}`,
      icon: <FileText className="h-4 w-4" />,
    })),
  ];

  const handleSelect = (url: string) => {
    setOpen(false);
    setLocation(url);
  };

  return (
    <>
      {/* Search trigger button */}
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground border rounded-md hover:bg-accent hover:text-accent-foreground transition-colors w-full md:w-64"
      >
        <Search className="h-4 w-4" />
        <span className="hidden sm:inline">Search...</span>
        <kbd className="hidden md:inline-flex pointer-events-none h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 ml-auto">
          <span className="text-xs">⌘</span>K
        </kbd>
      </button>

      {/* Command palette dialog */}
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search for pages, tools, prompts..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          
          {/* Group by category */}
          {["Pages", "AI Tools", ...Array.from(new Set(searchableContent.filter(item => item.category.startsWith("Prompts")).map(item => item.category)))].map((category) => {
            const items = searchableContent.filter((item) => item.category === category);
            if (items.length === 0) return null;

            return (
              <CommandGroup key={category} heading={category}>
                {items.map((item) => (
                  <CommandItem
                    key={item.id}
                    value={`${item.title} ${item.description}`}
                    onSelect={() => handleSelect(item.url)}
                  >
                    {item.icon}
                    <div className="ml-2">
                      <div className="font-medium">{item.title}</div>
                      <div className="text-xs text-muted-foreground line-clamp-1">
                        {item.description}
                      </div>
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            );
          })}
        </CommandList>
      </CommandDialog>
    </>
  );
}
