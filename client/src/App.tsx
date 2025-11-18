import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BottomNav } from "@/components/BottomNav";
import Home from "@/pages/Home";
import CuttingSpeed from "@/pages/CuttingSpeed";
import FeedRate from "@/pages/FeedRate";
import ToolRPM from "@/pages/ToolRPM";
import MRR from "@/pages/MRR";
import DrillTap from "@/pages/DrillTap";
import Hardness from "@/pages/Hardness";
import More from "@/pages/More";
import Privacy from "@/pages/Privacy";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/cutting-speed" component={CuttingSpeed} />
      <Route path="/feed-rate" component={FeedRate} />
      <Route path="/tool-rpm" component={ToolRPM} />
      <Route path="/mrr" component={MRR} />
      <Route path="/drill-tap" component={DrillTap} />
      <Route path="/hardness" component={Hardness} />
      <Route path="/more" component={More} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/calculators" component={Home} />
      <Route path="/charts" component={DrillTap} />
      <Route path="/converter" component={Hardness} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background text-foreground">
          <Router />
          <BottomNav />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
