import { useGetProcessNote, getGetProcessNoteQueryKey } from "@workspace/api-client-react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, Edit } from "lucide-react";
import { StatusBadge } from "../home";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";

export default function ProcessNoteDetail({ id }: { id: number }) {
  const { data: note, isLoading, error } = useGetProcessNote(id, { 
    query: { enabled: !!id, queryKey: getGetProcessNoteQueryKey(id) } 
  });

  if (isLoading) {
    return (
      <div className="space-y-6 max-w-2xl mx-auto w-full">
        <Skeleton className="h-8 w-1/3" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (error || !note) {
    return <div className="text-center py-12 text-destructive">Failed to load process note.</div>;
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto w-full animate-in fade-in zoom-in-95 duration-300">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/home" className="text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <h1 className="text-2xl font-bold tracking-tight">{note.title}</h1>
        </div>
        <div className="flex items-center gap-4">
          <StatusBadge status={note.status} />
          <Link href={`/process-notes/${id}/edit`} className="text-sm flex items-center gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/80 px-3 py-1.5 rounded transition-colors">
            <Edit className="w-3 h-3" /> Edit
          </Link>
        </div>
      </div>

      <div className="bg-card border border-border p-6 space-y-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <div className="text-muted-foreground uppercase tracking-wider text-[10px] mb-1">Category</div>
            <div className="font-medium">{note.category}</div>
          </div>
          {note.appliesToRole && (
            <div>
              <div className="text-muted-foreground uppercase tracking-wider text-[10px] mb-1">Role</div>
              <div className="font-medium">{note.appliesToRole}</div>
            </div>
          )}
          {note.linkedJobType && (
            <div>
              <div className="text-muted-foreground uppercase tracking-wider text-[10px] mb-1">Job Type</div>
              <div className="font-medium">{note.linkedJobType}</div>
            </div>
          )}
          <div>
            <div className="text-muted-foreground uppercase tracking-wider text-[10px] mb-1">Last Updated</div>
            <div className="font-medium">{format(new Date(note.updatedAt), 'MMM d, yyyy')}</div>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Purpose</h3>
          <p className="text-foreground leading-relaxed">{note.purpose}</p>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Steps</h3>
          <div className="bg-background border border-border p-4 rounded whitespace-pre-wrap font-mono text-sm leading-relaxed">
            {note.steps}
          </div>
        </div>

        {note.notes && (
          <div className="space-y-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Additional Notes</h3>
            <p className="text-foreground text-sm leading-relaxed">{note.notes}</p>
          </div>
        )}
      </div>
    </div>
  );
}
