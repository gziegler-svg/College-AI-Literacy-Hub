import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import { ArrowRight, BookOpen, CheckCircle2, GraduationCap, Lightbulb } from "lucide-react";
import { Link } from "wouter";
import contentData from "../../../content-data.json";

export default function ContextGuide() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />

      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-cyan-50 via-blue-50 to-green-50">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Lightbulb className="h-4 w-4" />
              Interactive Tutorial
            </div>
            <h1 className="text-5xl font-bold">Guiding AI Conversations</h1>
            <p className="text-xl text-muted-foreground">
              Master the art of guiding AI conversations through context building and iterative refinement—not just writing perfect prompts.
            </p>
          </div>
        </div>
      </section>

      {/* What is Guiding AI Conversations */}
      <section className="py-16">
        <div className="container max-w-4xl">
          <Card className="border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="text-3xl">What is Guiding AI Conversations?</CardTitle>
              <CardDescription className="text-base">
                Guiding AI conversations is the practice of providing the right information, constraints, and guidance to an AI to get optimal results. It's more than just writing a good prompt—it's about having a conversation and iteratively refining your requests.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg border-2 border-green-200 dark:border-green-800">
                  <h4 className="font-semibold text-green-900 dark:text-green-100 mb-2 flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5" />
                    Guiding AI Conversations IS:
                  </h4>
                  <ul className="space-y-1 text-sm text-green-800 dark:text-green-200">
                    <li>• Having a conversation with AI</li>
                    <li>• Building context over multiple exchanges</li>
                    <li>• Iterating and refining responses</li>
                    <li>• Specifying your level and goals</li>
                    <li>• Asking follow-up questions</li>
                  </ul>
                </div>
                <div className="p-4 bg-red-50 dark:bg-red-950 rounded-lg border-2 border-red-200 dark:border-red-800">
                  <h4 className="font-semibold text-red-900 dark:text-red-100 mb-2 flex items-center gap-2">
                    <span className="text-xl">✗</span>
                    Guiding AI Conversations is NOT:
                  </h4>
                  <ul className="space-y-1 text-sm text-red-800 dark:text-red-200">
                    <li>• Writing one perfect prompt</li>
                    <li>• Accepting the first response</li>
                    <li>• Using generic questions</li>
                    <li>• Expecting AI to read your mind</li>
                    <li>• Treating AI like a search engine</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Six Principles */}
      <section className="py-16 bg-muted/30">
        <div className="container max-w-5xl">
          <h2 className="text-4xl font-bold text-center mb-12">Six Principles of Guiding AI Conversations</h2>
          
          <div className="space-y-6">
            {contentData.contextEngineeringPrinciples.map((principle, index) => (
              <Card key={principle.id} className="border-2 hover:border-primary/30 transition-all">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-2xl mb-2">{principle.title}</CardTitle>
                      <CardDescription className="text-base">{principle.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="ml-14">
                    <h4 className="font-semibold text-sm mb-3">Examples:</h4>
                    <div className="space-y-2">
                      {principle.examples.map((example, idx) => (
                        <div key={idx} className="p-3 bg-muted/50 rounded-lg border">
                          <p className="text-sm">{example}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 p-4 bg-primary/5 rounded-lg border border-primary/20">
                      <p className="text-sm">
                        <strong className="text-primary">Why this matters:</strong> {principle.why}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>



      {/* Next Steps */}
      <section className="py-16 bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/10">
        <div className="container max-w-4xl">
          <div className="text-center space-y-6">
            <h2 className="text-4xl font-bold">Ready to Practice?</h2>
            <p className="text-xl text-muted-foreground">
              Now that you understand context engineering, put it into practice with our prompt library and AI tools.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/prompt-library">
                <Button size="lg">
                  <BookOpen className="mr-2 h-5 w-5" />
                  Browse Prompt Library
                </Button>
              </Link>
              <Link href="/tools">
                <Button size="lg" variant="outline">
                  Explore AI Tools
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
