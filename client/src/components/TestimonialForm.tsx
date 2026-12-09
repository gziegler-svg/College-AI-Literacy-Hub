import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Loader2, CheckCircle2 } from "lucide-react";

const testimonialSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(255),
  program: z.string().min(5, "Program must be at least 5 characters").max(255),
  tool: z.enum(["BoodleBox", "NotebookLM", "Quizlet", "Goblin Tools", "Gemini"]),
  studyType: z.enum(["foundation", "training"]),
  quote: z.string().min(50, "Quote must be at least 50 characters").max(1000, "Quote must be less than 1000 characters"),
  achievement: z.string().min(20, "Achievement must be at least 20 characters").max(500, "Achievement must be less than 500 characters"),
});

type TestimonialFormValues = z.infer<typeof testimonialSchema>;

export default function TestimonialForm() {
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<TestimonialFormValues>({
    resolver: zodResolver(testimonialSchema),
    defaultValues: {
      name: "",
      program: "",
      tool: undefined,
      studyType: undefined,
      quote: "",
      achievement: "",
    },
  });

  const utils = trpc.useUtils();

  const submitTestimonial = trpc.testimonials.submit.useMutation({
    onSuccess: () => {
      setSubmitted(true);
      form.reset();
      // Invalidate the testimonials list to show the new submission
      utils.testimonials.list.invalidate();
      toast.success("Thank you for sharing your success story!", {
        description: "Your testimonial has been published!",
      });
    },
    onError: (error) => {
      toast.error("Failed to submit testimonial", {
        description: error.message,
      });
    },
  });

  const onSubmit = (data: TestimonialFormValues) => {
    submitTestimonial.mutate(data);
  };

  if (submitted) {
    return (
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader>
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-8 w-8 text-primary" />
            <div>
              <CardTitle>Testimonial Submitted!</CardTitle>
              <CardDescription>Thank you for sharing your success story</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Your testimonial has been published and is now visible to other nursing students. Thank you for inspiring others!
          </p>
          <Button
            onClick={() => setSubmitted(false)}
            variant="outline"
            className="w-full"
          >
            Submit Another Testimonial
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Share Your Success Story</CardTitle>
        <CardDescription>
          Help inspire other nursing students by sharing how AI tools have helped you succeed
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Sarah Johnson" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="program"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Program/School</FormLabel>
                    <FormControl>
                      <Input placeholder="BSN Student, University Name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="tool"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>AI Tool Used</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a tool" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="BoodleBox">BoodleBox</SelectItem>
                        <SelectItem value="NotebookLM">NotebookLM</SelectItem>
                        <SelectItem value="Quizlet">Quizlet</SelectItem>
                        <SelectItem value="Goblin Tools">Goblin Tools</SelectItem>
                        <SelectItem value="Gemini">Gemini</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="studyType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Learning Phase</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select phase" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="foundation">Foundation Building</SelectItem>
                        <SelectItem value="training">Training Your Brain</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="quote"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Story</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Share how this AI tool helped you study, learn, or prepare for exams. Be specific about what worked for you..."
                      className="min-h-[120px] resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    {field.value?.length || 0} / 1000 characters (minimum 50)
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="achievement"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Achievement or Result</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="What did you achieve? (e.g., 'Improved exam scores by 15%', 'Passed NCLEX on first attempt', 'Better understanding of pathophysiology')"
                      className="min-h-[80px] resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    {field.value?.length || 0} / 500 characters (minimum 20)
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full"
              disabled={submitTestimonial.isPending}
            >
              {submitTestimonial.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit Testimonial"
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
