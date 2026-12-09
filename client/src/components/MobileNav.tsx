import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { GraduationCap, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "wouter";
import SearchCommand from "./SearchCommand";

interface NavLink {
  href: string;
  label: string;
  isButton?: boolean;
}

interface NavSection {
  title: string;
  links: NavLink[];
}

const navSections: NavSection[] = [
  {
    title: "Your Study Journey",
    links: [
      { href: "/study-path", label: "Study Path Navigator" },
      { href: "/foundation", label: "Foundation Building" },
      { href: "/training", label: "Training Your Brain" },
    ],
  },
  {
    title: "Learning Tools",
    links: [
      { href: "/tools", label: "AI Tools" },
      { href: "/prompt-library", label: "Prompt Library" },
      { href: "/context-guide", label: "Guiding AI Conversations" },
    ],
  },
  {
    title: "Putting It All Together",
    links: [
      { href: "/examples", label: "Example Conversations" },
      { href: "/testimonials", label: "Student Success Stories" },
    ],
  },
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  const isActive = (href: string) => location === href;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild className="md:hidden">
        <Button variant="ghost" size="icon" aria-label="Open menu">
          <Menu className="h-6 w-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[300px] sm:w-[400px]">
        <SheetHeader className="border-b pb-4">
          <SheetTitle className="flex items-center gap-2 text-left">
            <GraduationCap className="h-6 w-6 text-primary" />
            <span>AI Study Guide</span>
          </SheetTitle>
        </SheetHeader>
        
        {/* Search in mobile menu */}
        <div className="mt-4 px-2">
          <SearchCommand />
        </div>
        
        <nav className="flex flex-col gap-6 mt-6">
          {navSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-3">
                {section.title}
              </h3>
              <div className="flex flex-col gap-1">
                {section.links.map((link) => (
                  <Link key={link.href} href={link.href}>
                    <Button
                      variant={isActive(link.href) ? "default" : "ghost"}
                      className="w-full justify-start text-left"
                      onClick={() => setOpen(false)}
                    >
                      {link.label}
                    </Button>
                  </Link>
                ))}
              </div>
            </div>
          ))}
          
          {/* Resources button */}
          <div className="border-t pt-4">
            <Link href="/resources">
              <Button
                variant="default"
                className="w-full justify-start text-left"
                onClick={() => setOpen(false)}
              >
                Downloadable Resources
              </Button>
            </Link>
          </div>
        </nav>
        <div className="absolute bottom-6 left-6 right-6">
          <Link href="/">
            <Button
              variant="outline"
              className="w-full"
              onClick={() => setOpen(false)}
            >
              <GraduationCap className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}
