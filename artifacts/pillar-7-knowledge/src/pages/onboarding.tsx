import { Link } from "wouter";

export default function Onboarding() {
  return (
    <div className="flex-1 flex flex-col justify-center max-w-lg mx-auto w-full animate-in fade-in duration-700 pt-8">
      <div className="space-y-2 mb-12">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Your Business Memory System</h1>
        <p className="text-muted-foreground text-lg">This is where process and training become visible.</p>
      </div>

      <div className="space-y-4">
        <Link href="/process-notes/new" className="block p-6 bg-card border border-border rounded-none hover:border-primary transition-colors group relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          <div className="relative z-10 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-sm font-medium text-primary">Step 1</span>
              <h3 className="font-bold text-lg">Create one real process note</h3>
              <p className="text-muted-foreground text-sm">Document how a specific task is done.</p>
            </div>
            <div className="w-8 h-8 rounded border border-border flex items-center justify-center text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors">
              →
            </div>
          </div>
        </Link>

        <Link href="/training-guides/new" className="block p-6 bg-card border border-border rounded-none hover:border-primary transition-colors group relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          <div className="relative z-10 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-sm font-medium text-primary">Step 2</span>
              <h3 className="font-bold text-lg">Add one training guide</h3>
              <p className="text-muted-foreground text-sm">Bundle notes into a structured guide.</p>
            </div>
            <div className="w-8 h-8 rounded border border-border flex items-center justify-center text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors">
              →
            </div>
          </div>
        </Link>

        <Link href="/operating-rules/new" className="block p-6 bg-card border border-border rounded-none hover:border-primary transition-colors group relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          <div className="relative z-10 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-sm font-medium text-primary">Step 3</span>
              <h3 className="font-bold text-lg">Activate one operating rule</h3>
              <p className="text-muted-foreground text-sm">Set a non-negotiable standard.</p>
            </div>
            <div className="w-8 h-8 rounded border border-border flex items-center justify-center text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors">
              →
            </div>
          </div>
        </Link>
      </div>

      <div className="mt-16 text-center text-sm text-muted-foreground border-t border-border/40 pt-8 pb-8">
        This is not storage. This is consistency.
      </div>
    </div>
  );
}
