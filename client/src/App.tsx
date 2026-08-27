/** Gota & Gulal design reminder: preserve a warm, light invitation-like experience across the home, named-wish, and recovery routes. */
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { decodeCreatorSegment } from "./lib/wish";
import Home from "./pages/Home";

function Router() {
  return (
    <Switch>
      <Route path="/">{() => <Home />}</Route>
      <Route path="/wish/:creator">
        {(params: { creator: string }) => {
          const creator = decodeCreatorSegment(params.creator);
          return creator ? <Home routeCreator={creator} /> : <NotFound />;
        }}
      </Route>
      <Route path="/wish" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster richColors position="top-center" />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
