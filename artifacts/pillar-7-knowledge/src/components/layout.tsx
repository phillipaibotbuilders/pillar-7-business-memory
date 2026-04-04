import { Link } from "wouter";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] bg-background text-foreground flex flex-col font-mono selection:bg-primary/30">
      <header className="border-b border-border/40 bg-card/50 backdrop-blur sticky top-0 z-10">
        <div className="max-w-screen-md mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="font-bold tracking-tight text-primary-foreground hover:text-primary transition-colors flex items-center gap-2">
            <div className="w-2 h-2 bg-primary"></div>
            Business Memory
          </Link>
        </div>
      </header>
      <main className="flex-1 max-w-screen-md mx-auto w-full p-4 md:py-8 flex flex-col">
        {children}
      </main>
    </div>
  );
}
