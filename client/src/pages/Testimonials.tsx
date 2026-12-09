import { useState } from "react";
import Navigation from "@/components/Navigation";
import TestimonialForm from "@/components/TestimonialForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Quote, GraduationCap, Award, Filter, Loader2, MessageSquarePlus } from "lucide-react";
import { trpc } from "@/lib/trpc";

type StudyTypeFilter = "all" | "foundation" | "training";
type ToolFilter = "all" | "BoodleBox" | "NotebookLM" | "Quizlet" | "Goblin Tools" | "Gemini";

export default function Testimonials() {
  const [studyTypeFilter, setStudyTypeFilter] = useState<StudyTypeFilter>("all");
  const [toolFilter, setToolFilter] = useState<ToolFilter>("all");

  const { data: testimonials, isLoading } = trpc.testimonials.list.useQuery();

  const filteredTestimonials = testimonials?.filter((testimonial) => {
    const matchesStudyType = studyTypeFilter === "all" || testimonial.studyType === studyTypeFilter;
    const matchesTool = toolFilter === "all" || testimonial.tool === toolFilter;
    return matchesStudyType && matchesTool;
  }) || [];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-cyan-50 via-blue-50 to-green-50">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <GraduationCap className="h-4 w-4" />
              Real Stories from Nursing Students
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Student Success Stories
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover how nursing students are using AI tools to build knowledge, develop critical thinking, and excel in their programs
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <Tabs defaultValue="stories" className="space-y-8">
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
                <TabsTrigger value="stories" className="gap-2">
                  <Quote className="h-4 w-4" />
                  Read Stories
                </TabsTrigger>
                <TabsTrigger value="submit" className="gap-2">
                  <MessageSquarePlus className="h-4 w-4" />
                  Share Your Story
                </TabsTrigger>
              </TabsList>

              <TabsContent value="stories" className="space-y-8">
                {/* Filter Section */}
                <div className="space-y-6">
                  <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    <Filter className="h-4 w-4" />
                    Filter Stories
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    {/* Study Type Filter */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Learning Phase</label>
                      <div className="flex flex-wrap gap-2">
                        <Button
                          variant={studyTypeFilter === "all" ? "default" : "outline"}
                          size="sm"
                          onClick={() => setStudyTypeFilter("all")}
                        >
                          All
                        </Button>
                        <Button
                          variant={studyTypeFilter === "foundation" ? "default" : "outline"}
                          size="sm"
                          onClick={() => setStudyTypeFilter("foundation")}
                        >
                          Foundation Building
                        </Button>
                        <Button
                          variant={studyTypeFilter === "training" ? "default" : "outline"}
                          size="sm"
                          onClick={() => setStudyTypeFilter("training")}
                        >
                          Training Your Brain
                        </Button>
                      </div>
                    </div>

                    {/* Tool Filter */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium">AI Tool</label>
                      <div className="flex flex-wrap gap-2">
                        <Button
                          variant={toolFilter === "all" ? "default" : "outline"}
                          size="sm"
                          onClick={() => setToolFilter("all")}
                        >
                          All Tools
                        </Button>
                        <Button
                          variant={toolFilter === "BoodleBox" ? "default" : "outline"}
                          size="sm"
                          onClick={() => setToolFilter("BoodleBox")}
                        >
                          BoodleBox
                        </Button>
                        <Button
                          variant={toolFilter === "NotebookLM" ? "default" : "outline"}
                          size="sm"
                          onClick={() => setToolFilter("NotebookLM")}
                        >
                          NotebookLM
                        </Button>
                        <Button
                          variant={toolFilter === "Quizlet" ? "default" : "outline"}
                          size="sm"
                          onClick={() => setToolFilter("Quizlet")}
                        >
                          Quizlet
                        </Button>
                        <Button
                          variant={toolFilter === "Goblin Tools" ? "default" : "outline"}
                          size="sm"
                          onClick={() => setToolFilter("Goblin Tools")}
                        >
                          Goblin Tools
                        </Button>
                        <Button
                          variant={toolFilter === "Gemini" ? "default" : "outline"}
                          size="sm"
                          onClick={() => setToolFilter("Gemini")}
                        >
                          Gemini
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Testimonials Grid */}
                {isLoading ? (
                  <div className="flex items-center justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  </div>
                ) : filteredTestimonials.length === 0 ? (
                  <Card className="border-dashed">
                    <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                      <MessageSquarePlus className="h-12 w-12 text-muted-foreground mb-4" />
                      <h3 className="text-lg font-semibold mb-2">No testimonials yet</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Be the first to share your success story!
                      </p>
                      <Button onClick={() => document.querySelector<HTMLButtonElement>('[value="submit"]')?.click()}>
                        Share Your Story
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="grid md:grid-cols-2 gap-6">
                    {filteredTestimonials.map((testimonial) => (
                      <Card key={testimonial.id} className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                          <div className="flex items-start justify-between gap-4">
                            <div className="space-y-1">
                              <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                              <CardDescription>{testimonial.program}</CardDescription>
                            </div>
                            <Quote className="h-6 w-6 text-primary/40 flex-shrink-0" />
                          </div>
                          <div className="flex flex-wrap gap-2 pt-2">
                            <Badge variant="secondary" className="gap-1">
                              <Award className="h-3 w-3" />
                              {testimonial.tool}
                            </Badge>
                            <Badge variant="outline">
                              {testimonial.studyType === "foundation" ? "Foundation Building" : "Training Your Brain"}
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <blockquote className="text-sm italic text-muted-foreground border-l-2 border-primary/40 pl-4">
                            "{testimonial.quote}"
                          </blockquote>
                          <div className="pt-2 border-t">
                            <p className="text-sm font-medium text-primary">Achievement:</p>
                            <p className="text-sm text-muted-foreground">{testimonial.achievement}</p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="submit">
                <div className="max-w-3xl mx-auto">
                  <TestimonialForm />
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t bg-muted/30">
        <div className="container">
          <div className="max-w-6xl mx-auto text-center text-sm text-muted-foreground">
            <p>© 2024 AI Study Guide for Nursing Students. All testimonials are submitted by students and reviewed for authenticity.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
