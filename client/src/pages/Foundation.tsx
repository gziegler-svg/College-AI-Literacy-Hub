import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, BookOpen, Brain, GraduationCap, Lightbulb } from "lucide-react";
import { Link } from "wouter";
import contentData from "../../../content-data.json";

export default function Foundation() {
  const foundationData = contentData.studyTypes.foundation;

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />

      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-cyan-50 via-blue-50 to-green-50">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 text-secondary-foreground text-sm font-medium">
              <BookOpen className="h-4 w-4" />
              {foundationData.icon} {foundationData.title}
            </div>
            <h1 className="text-5xl font-bold">{foundationData.title}</h1>
            <p className="text-xl text-muted-foreground">
              {foundationData.description}
            </p>
          </div>
        </div>
      </section>

      {/* Study Types */}
      <section className="py-16">
        <div className="container max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8">
            {foundationData.types.map((type) => (
              <Card key={type.id} className="border-2 hover:border-primary/30 transition-all">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="text-4xl">{type.icon}</div>
                    <CardTitle className="text-2xl">{type.title}</CardTitle>
                  </div>
                  <CardDescription className="text-base">{type.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3">What You'll Study:</h4>
                    <ul className="space-y-2">
                      {type.examples.map((example, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>{example}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Recommended AI Tools:</h4>
                    <div className="flex flex-wrap gap-2">
                      {type.tools.map((toolId) => {
                        const tool = contentData.aiTools.find((t) => t.id === toolId);
                        return tool ? (
                          <Badge key={toolId} variant="secondary">
                            {tool.icon} {tool.name}
                          </Badge>
                        ) : null;
                      })}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Study Techniques:</h4>
                    <ul className="space-y-2">
                      {type.techniques.map((technique, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-1">✓</span>
                          <span>{technique}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Progression Guide */}
      <section className="py-16 bg-muted/30">
        <div className="container max-w-4xl">
          <Card className="border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="text-3xl">When to Move to Training</CardTitle>
              <CardDescription className="text-base">
                You're ready to progress from Foundation Building to Training Your Brain when you can answer "yes" to these questions:
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-4 bg-background rounded-lg border">
                  <Brain className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Can you recall key facts without looking them up?</h4>
                    <p className="text-sm text-muted-foreground">
                      You should have lab values, medication names, and terminology memorized before moving to application.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-background rounded-lg border">
                  <Lightbulb className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Can you explain concepts in your own words?</h4>
                    <p className="text-sm text-muted-foreground">
                      Deep understanding means you can teach the concept to someone else without reading from notes.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-background rounded-lg border">
                  <ArrowRight className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Do you understand WHY things happen, not just WHAT happens?</h4>
                    <p className="text-sm text-muted-foreground">
                      You should understand mechanisms and pathophysiology, not just symptoms and treatments.
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground mb-4">
                  Ready to start training your clinical reasoning?
                </p>
                <Link href="/training">
                  <Button size="lg">
                    Move to Training Your Brain
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-16">
        <div className="container max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-8">Get Started with Foundation Building</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/prompt-library">
              <Card className="hover:shadow-lg transition-all cursor-pointer h-full">
                <CardHeader>
                  <BookOpen className="h-10 w-10 text-primary mb-2" />
                  <CardTitle className="text-lg">Foundation Prompts</CardTitle>
                  <CardDescription>
                    Browse prompts for memorization and deep learning
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
            <Link href="/tools">
              <Card className="hover:shadow-lg transition-all cursor-pointer h-full">
                <CardHeader>
                  <Brain className="h-10 w-10 text-primary mb-2" />
                  <CardTitle className="text-lg">AI Tools</CardTitle>
                  <CardDescription>
                    Explore tools designed for foundation building
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
            <Link href="/context-guide">
              <Card className="hover:shadow-lg transition-all cursor-pointer h-full">
                <CardHeader>
                  <Lightbulb className="h-10 w-10 text-primary mb-2" />
                  <CardTitle className="text-lg">Learn Guiding AI Conversations</CardTitle>
                  <CardDescription>
                    Master effective AI conversations
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
