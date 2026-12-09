/**
 * Design Philosophy: Swiss Rationalism meets Digital Modernism
 * - Fixed top navigation with hierarchical clarity
 * - Navy Blue background with Lime Green hover states
 * - Clean typography using Montserrat for navigation items
 */

import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Foundations", path: "/foundations" },
  { label: "Toolkit & Prompting", path: "/toolkit" },
  { label: "Policy & Citations", path: "/policy" },
  { label: "Career Pathways", path: "/careers" },
  { label: "Nursing Study Guide", path: "/nursing" },
];

export default function Navigation() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const isActive = (path: string) =>
    path === "/nursing"
      ? location === path || location.startsWith(`${path}/`)
      : location === path;

  return (
    <nav
      aria-label="College AI Literacy Hub navigation"
      className="fixed top-0 left-0 right-0 z-50 bg-primary text-primary-foreground shadow-lg"
      onKeyDown={event => {
        if (event.key === "Escape" && mobileMenuOpen) {
          setMobileMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      }}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link
            href="/"
            className="flex items-center space-x-2 font-display font-bold text-xl hover:text-accent transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span>AI Literacy Hub</span>
          </Link>

          <div className="hidden xl:flex items-center space-x-1">
            {navItems.map(item => (
              <Link
                key={item.path}
                href={item.path}
                aria-current={isActive(item.path) ? "page" : undefined}
                className={`px-3 py-2 rounded-md font-display font-semibold text-sm whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  isActive(item.path)
                    ? "bg-accent text-accent-foreground"
                    : "hover:bg-primary-foreground/10 hover:text-accent"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <Button
            ref={menuButtonRef}
            type="button"
            variant="ghost"
            size="icon"
            className="xl:hidden text-primary-foreground hover:text-accent hover:bg-primary-foreground/10"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="hub-mobile-navigation"
            onClick={() => setMobileMenuOpen(open => !open)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </Button>
        </div>

        {mobileMenuOpen && (
          <div
            id="hub-mobile-navigation"
            className="xl:hidden pb-4 space-y-2 max-h-[calc(100dvh-4rem)] overflow-y-auto animate-in slide-in-from-top-2 duration-200"
          >
            {navItems.map(item => (
              <Link
                key={item.path}
                href={item.path}
                aria-current={isActive(item.path) ? "page" : undefined}
                className={`block px-4 py-3 rounded-md font-display font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  isActive(item.path)
                    ? "bg-accent text-accent-foreground"
                    : "hover:bg-primary-foreground/10 hover:text-accent"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
