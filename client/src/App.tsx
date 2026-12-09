import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import AITools from "./pages/AITools";
import StudyPathNavigator from "./pages/StudyPathNavigator";
import PromptLibrary from "./pages/PromptLibrary";
import ContextGuide from "./pages/ContextGuide";
import Foundation from "./pages/Foundation";
import Training from "./pages/Training";
import Examples from "./pages/Examples";
import Resources from "./pages/Resources";
import Testimonials from "./pages/Testimonials";
import AdminTestimonials from "./pages/AdminTestimonials";

function Router() {
  return (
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
      <Route path="/testimonials" component={Testimonials} />
      <Route path="/admin/testimonials" component={AdminTestimonials} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
