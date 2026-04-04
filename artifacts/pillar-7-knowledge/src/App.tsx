import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { useGetSummary, getGetSummaryQueryKey } from "@workspace/api-client-react";
import { Layout } from "./components/layout";

import Onboarding from "./pages/onboarding";
import Home from "./pages/home";
import ProcessNoteNew from "./pages/process-notes/new";
import ProcessNoteDetail from "./pages/process-notes/detail";
import ProcessNoteEdit from "./pages/process-notes/edit";
import TrainingGuideNew from "./pages/training-guides/new";
import TrainingGuideDetail from "./pages/training-guides/detail";
import TrainingGuideEdit from "./pages/training-guides/edit";
import OperatingRuleNew from "./pages/operating-rules/new";
import OperatingRuleDetail from "./pages/operating-rules/detail";
import OperatingRuleEdit from "./pages/operating-rules/edit";
import { Skeleton } from "@/components/ui/skeleton";

const queryClient = new QueryClient();

function AppContent() {
  const { data: summary, isLoading } = useGetSummary({ query: { queryKey: getGetSummaryQueryKey() } });
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center space-y-4">
        <Skeleton className="w-12 h-12 rounded-full" />
        <Skeleton className="w-32 h-4" />
      </div>
    );
  }

  const isFirstUse = summary && summary.totalProcessNotes === 0 && summary.totalTrainingGuides === 0 && summary.totalOperatingRules === 0;

  return (
    <Layout>
      <Switch>
        <Route path="/">
          {isFirstUse ? <Onboarding /> : <Home />}
        </Route>
        <Route path="/home" component={Home} />
        
        <Route path="/process-notes/new" component={ProcessNoteNew} />
        <Route path="/process-notes/:id">
          {(params) => <ProcessNoteDetail id={parseInt(params.id)} />}
        </Route>
        <Route path="/process-notes/:id/edit">
          {(params) => <ProcessNoteEdit id={parseInt(params.id)} />}
        </Route>

        <Route path="/training-guides/new" component={TrainingGuideNew} />
        <Route path="/training-guides/:id">
          {(params) => <TrainingGuideDetail id={parseInt(params.id)} />}
        </Route>
        <Route path="/training-guides/:id/edit">
          {(params) => <TrainingGuideEdit id={parseInt(params.id)} />}
        </Route>

        <Route path="/operating-rules/new" component={OperatingRuleNew} />
        <Route path="/operating-rules/:id">
          {(params) => <OperatingRuleDetail id={parseInt(params.id)} />}
        </Route>
        <Route path="/operating-rules/:id/edit">
          {(params) => <OperatingRuleEdit id={parseInt(params.id)} />}
        </Route>

        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <AppContent />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
