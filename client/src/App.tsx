import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Router, Switch, useLocation } from "wouter";
import { useEffect } from "react";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { useStaticLocation } from "./hooks/useStaticLocation";
import { siteAsset } from "./lib/sitePaths";
import Home from "./pages/Home";
import AITools from "./pages/AITools";
import StudyPathNavigator from "./pages/StudyPathNavigator";
import PromptLibrary from "./pages/PromptLibrary";
import ContextGuide from "./pages/ContextGuide";
import Foundation from "./pages/Foundation";
import Training from "./pages/Training";
import Examples from "./pages/Examples";
import Resources from "./pages/Resources";
import HubHome from "./hub/pages/Home";
import HubFoundations from "./hub/pages/Foundations";
import HubToolkit from "./hub/pages/Toolkit";
import HubPolicy from "./hub/pages/Policy";
import HubCareers from "./hub/pages/Careers";
import HubNavigation from "./hub/components/Navigation";
import HubFooter from "./hub/components/Footer";
import "./hub.css";

function ScrollRestoration() {
  const [location] = useLocation();
  useEffect(() => {
    const restore = () => requestAnimationFrame(() => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (id) document.getElementById(id)?.scrollIntoView();
      else window.scrollTo({ top: 0, behavior: "instant" });
    });
    restore();
    window.addEventListener("hashchange", restore);
    window.addEventListener("pushState", restore);
    window.addEventListener("popstate", restore);
    return () => {
      window.removeEventListener("hashchange", restore);
      window.removeEventListener("pushState", restore);
      window.removeEventListener("popstate", restore);
    };
  }, [location]);
  return null;
}

function NursingRoutes() {
  return (
    <div className="nursing-theme">
      <div className="border-b bg-slate-900 text-white">
        <div className="container flex items-center justify-between gap-3 py-2 text-sm">
          <a className="underline underline-offset-4 hover:text-cyan-200" href={siteAsset("")}>Back to College AI Literacy Hub</a>
          <span className="hidden sm:inline">Nursing Study Guide</span>
        </div>
      </div>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/tools" component={AITools} />
        <Route path="/study-path" component={StudyPathNavigator} />
        <Route path="/prompt-library" component={PromptLibrary} />
        <Route path="/context-guide" component={ContextGuide} />
        <Route path="/foundation" component={Foundation} />
        <Route path="/training" component={Training} />
        <Route path="/examples" component={Examples} />
        <Route path="/resources" component={Resources} />
        <Route component={NotFound} />
      </Switch>
    </div>
  );
}

function SiteRoutes() {
  const [location] = useLocation();
  if (location === "/nursing" || location.startsWith("/nursing/")) {
    return <Router base="/nursing"><NursingRoutes /></Router>;
  }
  return (
    <div className="hub-theme min-h-screen bg-background text-foreground">
      <HubNavigation />
      <main className="pt-16">
        <Switch>
          <Route path="/" component={HubHome} />
          <Route path="/foundations" component={HubFoundations} />
          <Route path="/toolkit" component={HubToolkit} />
          <Route path="/policy" component={HubPolicy} />
          <Route path="/careers" component={HubCareers} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <HubFooter />
    </div>
  );
}

function App() {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router base={base} hook={useStaticLocation}>
            <ScrollRestoration />
            <SiteRoutes />
          </Router>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
