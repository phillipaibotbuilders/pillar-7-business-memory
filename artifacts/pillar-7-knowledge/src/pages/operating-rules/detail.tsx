import { useGetOperatingRule, getGetOperatingRuleQueryKey } from "@workspace/api-client-react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, Edit } from "lucide-react";
import { StatusBadge } from "../home";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";

export default function OperatingRuleDetail({ id }: { id: number }) {
  const { data: rule, isLoading, error } = useGetOperatingRule(id, { 
    query: { enabled: !!id, queryKey: getGetOperatingRuleQueryKey(id) } 
  });

  if (isLoading) {
    return (
      <div className="space-y-6 max-w-2xl mx-auto w-full">
        <Skeleton className="h-8 w-1/3" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (error || !rule) {
    return <div className="text-center py-12 text-destructive">Failed to load operating rule.</div>;
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto w-full animate-in fade-in zoom-in-95 duration-300">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/home" className="text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <h1 className="text-2xl font-bold tracking-tight">{rule.title}</h1>
        </div>
        <div className="flex items-center gap-4">
          <StatusBadge status={rule.status} />
          <Link href={`/operating-rules/${id}/edit`} className="text-sm flex items-center gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/80 px-3 py-1.5 rounded transition-colors">
            <Edit className="w-3 h-3" /> Edit
          </Link>
        </div>
      </div>

      <div className="bg-card border border-border p-6 space-y-8">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
          <div>
            <div className="text-muted-foreground uppercase tracking-wider text-[10px] mb-1">Rule Type</div>
            <div className="font-medium">{rule.ruleType}</div>
          </div>
          <div>
            <div className="text-muted-foreground uppercase tracking-wider text-[10px] mb-1">Applies To</div>
            <div className="font-medium">{rule.appliesTo}</div>
          </div>
          <div>
            <div className="text-muted-foreground uppercase tracking-wider text-[10px] mb-1">Last Updated</div>
            <div className="font-medium">{format(new Date(rule.updatedAt), 'MMM d, yyyy')}</div>
          </div>
        </div>

        <div className="bg-primary/5 border border-primary/20 p-6 rounded relative">
          <div className="absolute top-0 left-0 w-1 h-full bg-primary rounded-l"></div>
          <p className="text-lg font-medium leading-relaxed">{rule.statement}</p>
        </div>

        {rule.notes && (
          <div className="space-y-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Additional Notes</h3>
            <p className="text-foreground text-sm leading-relaxed">{rule.notes}</p>
          </div>
        )}
      </div>
    </div>
  );
}
