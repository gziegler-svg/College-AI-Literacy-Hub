import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, BookOpen, Brain, GraduationCap, Lightbulb, Sparkles, Target } from "lucide-react";
import { Link } from "wouter";
import contentData from "../../../content-data.json";

export default function Training() {
  const trainingData = contentData.studyTypes.training;

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />

      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-cyan-50 via-blue-50 to-green-50">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent-foreground text-sm font-medium">
              <Target className="h-4 w-4" />
              {trainingData.icon} {trainingData.title}
            </div>
            <h1 className="text-5xl font-bold">{trainingData.title}</h1>
            <p className="text-xl text-muted-foreground">
              {trainingData.description}
            </p>
          </div>
        </div>
      </section>

      {/* Study Types */}
      <section className="py-16">
        <div className="container max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8">
            {trainingData.types.map((type) => (
              <Card key={type.id} className="border-2 hover:border-accent/30 transition-all">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="text-4xl">{type.icon}</div>
                    <CardTitle className="text-2xl">{type.title}</CardTitle>
                  </div>
                  <CardDescription className="text-base">{type.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3">What You'll Practice:</h4>
                    <ul className="space-y-2">
                      {type.examples.map((example, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-accent mt-1">•</span>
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
                    <h4 className="font-semibold mb-3">Training Techniques:</h4>
                    <ul className="space-y-2">
                      {type.techniques.map((technique, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-accent mt-1">✓</span>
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

      {/* Why Training Matters */}
      <section className="py-16 bg-muted/30">
        <div className="container max-w-4xl">
          <Card className="border-2 border-accent/20">
            <CardHeader>
              <CardTitle className="text-3xl">Why Training Your Brain Matters</CardTitle>
              <CardDescription className="text-base">
                Memorization and understanding are essential, but they're not enough. Training develops the clinical reasoning skills that separate good nurses from great ones.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-4 bg-background rounded-lg border">
                  <Sparkles className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Real-World Application</h4>
                    <p className="text-sm text-muted-foreground">
                      Clinical practice requires you to apply knowledge to unique patient situations, not just recall facts from a textbook.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-background rounded-lg border">
                  <Brain className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Pattern Recognition</h4>
                    <p className="text-sm text-muted-foreground">
                      Expert nurses recognize patterns quickly. Training helps you develop this intuition through repeated exposure to varied scenarios.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-background rounded-lg border">
                  <Target className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">NCLEX & Clinical Success</h4>
                    <p className="text-sm text-muted-foreground">
                      The Next Generation NCLEX tests clinical judgment, not just knowledge. Training prepares you for both the exam and real practice.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Training Strategies */}
      <section className="py-16">
        <div className="container max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-12">Effective Training Strategies with AI</h2>
          
          <div className="space-y-6">
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <span className="text-2xl">1️⃣</span>
                  Start with Simple, Then Add Complexity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Begin with straightforward scenarios, then progressively add complications, comorbidities, and time pressure. This mirrors how expert nurses develop their skills.
                </p>
                <div className="p-3 bg-muted/50 rounded-lg text-sm">
                  <strong>Example:</strong> Start with "Create a care plan for uncomplicated pneumonia" → Progress to "Patient with pneumonia, COPD, and diabetes on multiple medications"
                </div>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <span className="text-2xl">2️⃣</span>
                  Use the Socratic Method
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Instead of asking AI for answers, have it ask YOU questions. This forces you to think through your reasoning and identify gaps in your logic.
                </p>
                <div className="p-3 bg-muted/50 rounded-lg text-sm">
                  <strong>Prompt:</strong> "I'll describe a patient scenario. Instead of telling me what to do, ask me Socratic questions to guide my clinical reasoning."
                </div>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <span className="text-2xl">3️⃣</span>
                  Practice Prioritization Daily
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Prioritization is one of the hardest skills to develop. Use AI to generate multi-patient scenarios and practice deciding who to see first and why.
                </p>
                <div className="p-3 bg-muted/50 rounded-lg text-sm">
                  <strong>Prompt:</strong> "Give me 4 patients with competing needs. After I prioritize them, explain the correct order using ABC and Maslow's hierarchy."
                </div>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <span className="text-2xl">4️⃣</span>
                  Explain Your Reasoning Out Loud
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Tell the AI your thought process, then ask it to identify any flaws in your reasoning. This metacognitive practice strengthens clinical judgment.
                </p>
                <div className="p-3 bg-muted/50 rounded-lg text-sm">
                  <strong>Prompt:</strong> "I think the priority is X because Y. Evaluate my reasoning and point out any gaps or errors in my clinical judgment."
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-16 bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/10">
        <div className="container max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-8">Start Training Today</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/prompt-library">
              <Card className="hover:shadow-lg transition-all cursor-pointer h-full border-2 hover:border-accent/50">
                <CardHeader>
                  <BookOpen className="h-10 w-10 text-accent mb-2" />
                  <CardTitle className="text-lg">Training Prompts</CardTitle>
                  <CardDescription>
                    Browse prompts for application and critical thinking
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
            <Link href="/examples">
              <Card className="hover:shadow-lg transition-all cursor-pointer h-full border-2 hover:border-accent/50">
                <CardHeader>
                  <Lightbulb className="h-10 w-10 text-accent mb-2" />
                  <CardTitle className="text-lg">Example Conversations</CardTitle>
                  <CardDescription>
                    See how to use AI for clinical reasoning
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
            <Link href="/context-guide">
              <Card className="hover:shadow-lg transition-all cursor-pointer h-full border-2 hover:border-accent/50">
                <CardHeader>
                  <Brain className="h-10 w-10 text-accent mb-2" />
                  <CardTitle className="text-lg">Guiding AI Conversations</CardTitle>
                  <CardDescription>
                    Master iterative AI conversations
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
          </div>
          <div className="mt-8 text-center">
            <p className="text-muted-foreground mb-4">
              Need to build your foundation first?
            </p>
            <Link href="/foundation">
              <Button variant="outline" size="lg">
                <ArrowRight className="mr-2 h-5 w-5 rotate-180" />
                Back to Foundation Building
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
