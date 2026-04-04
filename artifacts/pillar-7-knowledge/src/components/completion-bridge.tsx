import { useEffect } from "react";
import { useLocation } from "wouter";

export function CompletionBridge({ destinationUrl }: { destinationUrl: string }) {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLocation(destinationUrl);
    }, 2500);
    return () => clearTimeout(timer);
  }, [destinationUrl, setLocation]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-6 text-center animate-in fade-in zoom-in duration-500">
      <div className="w-12 h-12 bg-primary/20 flex items-center justify-center rounded-full mb-4">
        <div className="w-4 h-4 bg-primary rounded-full"></div>
      </div>
      <h2 className="text-xl font-bold tracking-tight">Now the business can remember.</h2>
      <div className="space-y-2 text-muted-foreground text-sm max-w-md">
        <p>You've made one part of the way this business works visible, repeatable, and easier to hand on.</p>
        <p>This does not run the work. It shows how the work should be done.</p>
      </div>
    </div>
  );
}
