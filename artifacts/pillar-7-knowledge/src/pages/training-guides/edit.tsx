import { useEffect } from "react";
import { useLocation, Link } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useGetTrainingGuide, useUpdateTrainingGuide, useListProcessNotes, getGetTrainingGuideQueryKey, getListTrainingGuidesQueryKey, getListProcessNotesQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
  audience: z.string().min(1, "Audience is required"),
  summary: z.string().min(1, "Summary is required"),
  checklist: z.string().min(1, "Checklist is required"),
  linkedProcessNoteId: z.number().optional().nullable(),
  status: z.enum(["draft", "active", "archived"]),
  notes: z.string().optional().nullable(),
});

export default function TrainingGuideEdit({ id }: { id: number }) {
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();

  const { data: guide, isLoading } = useGetTrainingGuide(id, { 
    query: { enabled: !!id, queryKey: getGetTrainingGuideQueryKey(id) } 
  });
  
  const { data: processNotes } = useListProcessNotes(undefined, { query: { queryKey: getListProcessNotesQueryKey() } });
  
  const updateGuide = useUpdateTrainingGuide();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      audience: "",
      summary: "",
      checklist: "",
      linkedProcessNoteId: null,
      status: "draft",
      notes: "",
    },
  });

  useEffect(() => {
    if (guide) {
      form.reset({
        title: guide.title,
        audience: guide.audience,
        summary: guide.summary,
        checklist: guide.checklist,
        linkedProcessNoteId: guide.linkedProcessNoteId,
        status: guide.status,
        notes: guide.notes || "",
      });
    }
  }, [guide, form]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    updateGuide.mutate(
      { id, data: values },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetTrainingGuideQueryKey(id) });
          queryClient.invalidateQueries({ queryKey: getListTrainingGuidesQueryKey() });
          setLocation(`/training-guides/${id}`);
        },
      }
    );
  }

  if (isLoading) {
    return (
      <div className="space-y-6 max-w-2xl mx-auto w-full">
        <Skeleton className="h-8 w-1/3" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!guide) return null;

  return (
    <div className="space-y-6 max-w-2xl mx-auto w-full animate-in fade-in zoom-in-95 duration-300">
      <div className="flex items-center gap-4">
        <Link href={`/training-guides/${id}`} className="text-muted-foreground hover:text-foreground">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <h1 className="text-2xl font-bold tracking-tight">Edit Training Guide</h1>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="bg-card border border-border p-6 space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. New Barista Orientation" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="audience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Audience</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. All new hires" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Status</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="draft">Draft</SelectItem>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="archived">Archived</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="summary"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Summary</FormLabel>
                  <FormControl>
                    <Textarea placeholder="What is the goal of this training?" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="checklist"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Training Checklist</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="- Point 1&#10;- Point 2" 
                      className="min-h-[150px] font-mono text-sm" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="linkedProcessNoteId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Linked Process Note <span className="text-muted-foreground font-normal">(Optional)</span></FormLabel>
                  <Select 
                    onValueChange={(v) => field.onChange(v === "none" ? null : parseInt(v))} 
                    value={field.value?.toString() || "none"}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a note" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      {processNotes?.map(note => (
                        <SelectItem key={note.id} value={note.id.toString()}>{note.title}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Additional Notes <span className="text-muted-foreground font-normal">(Optional)</span></FormLabel>
                  <FormControl>
                    <Textarea placeholder="Any other context..." {...field} value={field.value || ""} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="flex justify-end gap-4">
            <Button type="button" variant="outline" onClick={() => setLocation(`/training-guides/${id}`)}>
              Cancel
            </Button>
            <Button type="submit" disabled={updateGuide.isPending}>
              {updateGuide.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
