import { useGetTrainingGuide, useGetProcessNote, getGetTrainingGuideQueryKey, getGetProcessNoteQueryKey } from "@workspace/api-client-react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, Edit, Link as LinkIcon } from "lucide-react";
import { StatusBadge } from "../home";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";

export default function TrainingGuideDetail({ id }: { id: number }) {
  const { data: guide, isLoading, error } = useGetTrainingGuide(id, { 
    query: { enabled: !!id, queryKey: getGetTrainingGuideQueryKey(id) } 
  });

  const { data: linkedNote } = useGetProcessNote(guide?.linkedProcessNoteId || 0, {
    query: { enabled: !!guide?.linkedProcessNoteId, queryKey: getGetProcessNoteQueryKey(guide?.linkedProcessNoteId || 0) }
  });

  if (isLoading) {
    return (
      <div className="space-y-6 max-w-2xl mx-auto w-full">
        <Skeleton className="h-8 w-1/3" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (error || !guide) {
    return <div className="text-center py-12 text-destructive">Failed to load training guide.</div>;
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto w-full animate-in fade-in zoom-in-95 duration-300">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/home" className="text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <h1 className="text-2xl font-bold tracking-tight">{guide.title}</h1>
        </div>
        <div className="flex items-center gap-4">
          <StatusBadge status={guide.status} />
          <Link href={`/training-guides/${id}/edit`} className="text-sm flex items-center gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/80 px-3 py-1.5 rounded transition-colors">
            <Edit className="w-3 h-3" /> Edit
          </Link>
        </div>
      </div>

      <div className="bg-card border border-border p-6 space-y-8">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-muted-foreground uppercase tracking-wider text-[10px] mb-1">Audience</div>
            <div className="font-medium">{guide.audience}</div>
          </div>
          <div>
            <div className="text-muted-foreground uppercase tracking-wider text-[10px] mb-1">Last Updated</div>
            <div className="font-medium">{format(new Date(guide.updatedAt), 'MMM d, yyyy')}</div>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Summary</h3>
          <p className="text-foreground leading-relaxed">{guide.summary}</p>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Checklist</h3>
          <div className="bg-background border border-border p-4 rounded whitespace-pre-wrap font-mono text-sm leading-relaxed">
            {guide.checklist}
          </div>
        </div>

        {linkedNote && (
          <div className="space-y-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Linked Process Note</h3>
            <Link href={`/process-notes/${linkedNote.id}`} className="block bg-background border border-border p-3 rounded hover:border-primary transition-colors">
               <div className="flex items-center gap-2">
                 <LinkIcon className="w-4 h-4 text-primary" />
                 <span className="font-medium">{linkedNote.title}</span>
               </div>
            </Link>
          </div>
        )}

        {guide.notes && (
          <div className="space-y-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Additional Notes</h3>
            <p className="text-foreground text-sm leading-relaxed">{guide.notes}</p>
          </div>
        )}
      </div>
    </div>
  );
}
