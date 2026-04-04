import { Link } from "wouter";
import { useListProcessNotes, useListTrainingGuides, useListOperatingRules, useGetSummary, getListProcessNotesQueryKey, getListTrainingGuidesQueryKey, getListOperatingRulesQueryKey, getGetSummaryQueryKey } from "@workspace/api-client-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ConnectionFooter } from "@/components/connection-footer";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: summary } = useGetSummary({ query: { queryKey: getGetSummaryQueryKey() } });
  
  const { data: processNotes, isLoading: isLoadingNotes } = useListProcessNotes(undefined, { query: { queryKey: getListProcessNotesQueryKey() } });
  const { data: trainingGuides, isLoading: isLoadingGuides } = useListTrainingGuides(undefined, { query: { queryKey: getListTrainingGuidesQueryKey() } });
  const { data: operatingRules, isLoading: isLoadingRules } = useListOperatingRules(undefined, { query: { queryKey: getListOperatingRulesQueryKey() } });

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {summary && (
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-card border border-border p-4 rounded-sm">
            <div className="text-2xl font-bold text-foreground">{summary.activeProcessNotes}</div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Active Notes</div>
          </div>
          <div className="bg-card border border-border p-4 rounded-sm">
            <div className="text-2xl font-bold text-foreground">{summary.activeTrainingGuides}</div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Active Guides</div>
          </div>
          <div className="bg-card border border-border p-4 rounded-sm">
            <div className="text-2xl font-bold text-foreground">{summary.activeOperatingRules}</div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Active Rules</div>
          </div>
        </div>
      )}

      <Tabs defaultValue="notes" className="w-full">
        <TabsList className="w-full justify-start rounded-none border-b border-border bg-transparent p-0 h-auto space-x-6">
          <TabsTrigger value="notes" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 py-2 font-mono text-sm tracking-tight">Process Notes</TabsTrigger>
          <TabsTrigger value="guides" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 py-2 font-mono text-sm tracking-tight">Training Guides</TabsTrigger>
          <TabsTrigger value="rules" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 py-2 font-mono text-sm tracking-tight">Operating Rules</TabsTrigger>
        </TabsList>
        
        <TabsContent value="notes" className="pt-6 space-y-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold">Process Notes</h2>
            <Link href="/process-notes/new" className="text-xs bg-primary text-primary-foreground px-3 py-1.5 rounded hover:bg-primary/90 transition-colors">
              + New Note
            </Link>
          </div>
          
          {isLoadingNotes ? (
            <div className="space-y-2">
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
            </div>
          ) : processNotes?.length === 0 ? (
            <div className="text-center py-12 border border-dashed border-border rounded text-muted-foreground text-sm">
              No process notes yet.
            </div>
          ) : (
            <div className="space-y-2">
              {processNotes?.map(note => (
                <Link key={note.id} href={`/process-notes/${note.id}`} className="block bg-card border border-border p-4 hover:border-primary/50 transition-colors">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-foreground">{note.title}</h3>
                      <div className="text-xs text-muted-foreground mt-1 flex gap-2 items-center">
                        <span className="uppercase tracking-wider">{note.category}</span>
                        {note.appliesToRole && (
                          <>
                            <span className="w-1 h-1 rounded-full bg-border"></span>
                            <span>{note.appliesToRole}</span>
                          </>
                        )}
                      </div>
                    </div>
                    <StatusBadge status={note.status} />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="guides" className="pt-6 space-y-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold">Training Guides</h2>
            <Link href="/training-guides/new" className="text-xs bg-primary text-primary-foreground px-3 py-1.5 rounded hover:bg-primary/90 transition-colors">
              + New Guide
            </Link>
          </div>
          
          {isLoadingGuides ? (
             <div className="space-y-2">
               <Skeleton className="h-16 w-full" />
               <Skeleton className="h-16 w-full" />
             </div>
          ) : trainingGuides?.length === 0 ? (
            <div className="text-center py-12 border border-dashed border-border rounded text-muted-foreground text-sm">
              No training guides yet.
            </div>
          ) : (
            <div className="space-y-2">
              {trainingGuides?.map(guide => (
                <Link key={guide.id} href={`/training-guides/${guide.id}`} className="block bg-card border border-border p-4 hover:border-primary/50 transition-colors">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-foreground">{guide.title}</h3>
                      <div className="text-xs text-muted-foreground mt-1">
                        Audience: {guide.audience}
                      </div>
                    </div>
                    <StatusBadge status={guide.status} />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="rules" className="pt-6 space-y-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold">Operating Rules</h2>
            <Link href="/operating-rules/new" className="text-xs bg-primary text-primary-foreground px-3 py-1.5 rounded hover:bg-primary/90 transition-colors">
              + New Rule
            </Link>
          </div>
          
          {isLoadingRules ? (
             <div className="space-y-2">
               <Skeleton className="h-16 w-full" />
               <Skeleton className="h-16 w-full" />
             </div>
          ) : operatingRules?.length === 0 ? (
            <div className="text-center py-12 border border-dashed border-border rounded text-muted-foreground text-sm">
              No operating rules yet.
            </div>
          ) : (
            <div className="space-y-2">
              {operatingRules?.map(rule => (
                <Link key={rule.id} href={`/operating-rules/${rule.id}`} className="block bg-card border border-border p-4 hover:border-primary/50 transition-colors">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-foreground">{rule.title}</h3>
                      <div className="text-xs text-muted-foreground mt-1 flex gap-2 items-center">
                        <span className="uppercase tracking-wider">{rule.ruleType}</span>
                        <span className="w-1 h-1 rounded-full bg-border"></span>
                        <span>Applies to: {rule.appliesTo}</span>
                      </div>
                    </div>
                    <StatusBadge status={rule.status} />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      <ConnectionFooter />
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  if (status === 'draft') return <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border border-amber-900/50 text-amber-500 bg-amber-950/20">Draft</span>;
  if (status === 'active') return <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border border-green-900/50 text-green-500 bg-green-950/20">Active</span>;
  if (status === 'archived') return <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border border-border text-muted-foreground bg-muted/50">Archived</span>;
  return null;
}
