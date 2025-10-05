import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import ThemeToggle from "@/components/ThemeToggle";
import AIChat from "@/components/AIChat";
import Dashboard from "@/pages/Dashboard";
import BugBountyHunter from "@/pages/BugBountyHunter";
import CryptoWallets from "@/pages/CryptoWallets";
import StockTrading from "@/pages/StockTrading";
import BattleArena from "@/pages/BattleArena";
import RevenueCenter from "@/pages/RevenueCenter";
import SystemMonitor from "@/pages/SystemMonitor";
import NotFound from "@/pages/not-found";
import { Button } from "@/components/ui/button";
import { Bot } from "lucide-react";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/bug-bounty" component={BugBountyHunter} />
      <Route path="/crypto" component={CryptoWallets} />
      <Route path="/trading" component={StockTrading} />
      <Route path="/arena" component={BattleArena} />
      <Route path="/revenue" component={RevenueCenter} />
      <Route path="/system" component={SystemMonitor} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  const style = {
    "--sidebar-width": "18rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SidebarProvider style={style as React.CSSProperties}>
          <div className="flex h-screen w-full">
            <AppSidebar />
            <div className="flex flex-col flex-1 overflow-hidden">
              <header className="flex items-center justify-between p-4 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <SidebarTrigger data-testid="button-sidebar-toggle" />
                <div className="flex items-center gap-2">
                  <ThemeToggle />
                </div>
              </header>
              <main className="flex-1 overflow-auto p-8">
                <Router />
              </main>
            </div>
          </div>
          
          <Button
            size="icon"
            className="fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-2xl z-40"
            onClick={() => setIsChatOpen(!isChatOpen)}
            data-testid="button-open-ai-chat"
          >
            <Bot className="w-6 h-6" />
          </Button>
          
          <AIChat isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
        </SidebarProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
