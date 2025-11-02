import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import Tools from "./pages/Tools";
import ToolDetail from "./pages/ToolDetail";
import KPIs from "./pages/KPIs";
import JiraStatus from "./pages/JiraStatus";
import Training from "./pages/Training";
import News from "./pages/News";
import AdminDashboard from "./pages/AdminDashboard";
import ChatBot from "./components/ChatBot";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/tools"} component={Tools} />
      <Route path={"/tools/:toolId"} component={ToolDetail} />
      <Route path={"/kpis"} component={KPIs} />
      <Route path={"/jira"} component={JiraStatus} />
      <Route path={"/training"} component={Training} />
      <Route path={"/news"} component={News} />
      <Route path={"/admin"} component={AdminDashboard} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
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
          <div className="flex flex-col min-h-screen">
            <Navigation />
            <main className="flex-1">
              <Router />
            </main>
            <Footer />
            <ChatBot />
          </div>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
