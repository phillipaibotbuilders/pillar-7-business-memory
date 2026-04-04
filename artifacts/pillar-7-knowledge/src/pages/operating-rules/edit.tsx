import { useEffect } from "react";
import { useLocation, Link } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useGetOperatingRule, useUpdateOperatingRule, getGetOperatingRuleQueryKey, getListOperatingRulesQueryKey } from "@workspace/api-client-react";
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
  ruleType: z.string().min(1, "Rule Type is required"),
  statement: z.string().min(1, "Statement is required"),
  appliesTo: z.string().min(1, "Applies To is required"),
  status: z.enum(["active", "archived"]),
  notes: z.string().optional().nullable(),
});

export default function OperatingRuleEdit({ id }: { id: number }) {
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();

  const { data: rule, isLoading } = useGetOperatingRule(id, { 
    query: { enabled: !!id, queryKey: getGetOperatingRuleQueryKey(id) } 
  });
  
  const updateRule = useUpdateOperatingRule();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      ruleType: "",
      statement: "",
      appliesTo: "",
      status: "active",
      notes: "",
    },
  });

  useEffect(() => {
    if (rule) {
      form.reset({
        title: rule.title,
        ruleType: rule.ruleType,
        statement: rule.statement,
        appliesTo: rule.appliesTo,
        status: rule.status,
        notes: rule.notes || "",
      });
    }
  }, [rule, form]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    updateRule.mutate(
      { id, data: values },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetOperatingRuleQueryKey(id) });
          queryClient.invalidateQueries({ queryKey: getListOperatingRulesQueryKey() });
          setLocation(`/operating-rules/${id}`);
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

  if (!rule) return null;

  return (
    <div className="space-y-6 max-w-2xl mx-auto w-full animate-in fade-in zoom-in-95 duration-300">
      <div className="flex items-center gap-4">
        <Link href={`/operating-rules/${id}`} className="text-muted-foreground hover:text-foreground">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <h1 className="text-2xl font-bold tracking-tight">Edit Operating Rule</h1>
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
                    <Input placeholder="e.g. Mandatory PPE Area" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="ruleType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Rule Type</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Safety, Compliance, Quality" {...field} />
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
              name="statement"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Rule Statement</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="The exact wording of the non-negotiable rule..." 
                      className="min-h-[100px] text-sm" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="appliesTo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Applies To</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. All Warehouse Staff" {...field} />
                  </FormControl>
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
                    <Textarea placeholder="Any other context or enforcement details..." {...field} value={field.value || ""} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="flex justify-end gap-4">
            <Button type="button" variant="outline" onClick={() => setLocation(`/operating-rules/${id}`)}>
              Cancel
            </Button>
            <Button type="submit" disabled={updateRule.isPending}>
              {updateRule.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
