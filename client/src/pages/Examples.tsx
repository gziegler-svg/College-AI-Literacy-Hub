import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2, GraduationCap, XCircle } from "lucide-react";
import { Link } from "wouter";
import contentData from "../../../content-data.json";

export default function Examples() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />

      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-cyan-50 via-blue-50 to-green-50">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-5xl font-bold">Example Conversations</h1>
            <p className="text-xl text-muted-foreground">
              Learn from real examples of effective AI interactions. See the difference between poorly-engineered and well-engineered prompts, and how to build context iteratively.
            </p>
          </div>
        </div>
      </section>

      {/* Examples */}
      <section className="py-16">
        <div className="container max-w-5xl">
          <Tabs defaultValue="example-0" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="example-0">Poor vs Good</TabsTrigger>
              <TabsTrigger value="example-1">Iteration/Refinement</TabsTrigger>
              <TabsTrigger value="example-2">Learning Through Questioning</TabsTrigger>
            </TabsList>

            {/* Example 1: Poor vs Good */}
            <TabsContent value="example-0" className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2">{contentData.conversationExamples[0]?.title}</h2>
                <p className="text-muted-foreground">{contentData.conversationExamples[0]?.description}</p>
              </div>

              {/* Poor Example */}
              <Card className="border-2 border-red-200 dark:border-red-800">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <XCircle className="h-6 w-6 text-red-600" />
                    <CardTitle className="text-2xl text-red-700 dark:text-red-300">
                      Poor Prompting Example
                    </CardTitle>
                  </div>
                  <CardDescription>
                    This approach is too vague and doesn't provide enough context for useful results
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-semibold px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">
                        Student
                      </span>
                    </div>
                    <div className="p-4 bg-muted rounded-lg">
                      <p className="text-sm">{contentData.conversationExamples[0]?.poorExample?.prompt}</p>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-semibold px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full">
                        AI Response
                      </span>
                    </div>
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <p className="text-sm">{contentData.conversationExamples[0]?.poorExample?.response}</p>
                    </div>
                  </div>

                  <Card className="bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800">
                    <CardHeader>
                      <CardTitle className="text-base text-red-800 dark:text-red-200">
                        Why This Doesn't Work:
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {contentData.conversationExamples[0]?.poorExample?.issues?.map((issue, idx) => (
                          <li key={idx} className="text-sm flex items-start gap-2">
                            <XCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                            <span>{issue}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>

              {/* Good Example */}
              <Card className="border-2 border-green-200 dark:border-green-800">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="h-6 w-6 text-green-600" />
                    <CardTitle className="text-2xl text-green-700 dark:text-green-300">
                      Good Prompting Example
                    </CardTitle>
                  </div>
                  <CardDescription>
                    This approach provides clear context, specifies the level, and states the desired outcome
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-semibold px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">
                        Student
                      </span>
                    </div>
                    <div className="p-4 bg-muted rounded-lg">
                      <p className="text-sm whitespace-pre-wrap">{contentData.conversationExamples[0]?.goodExample?.prompt}</p>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-semibold px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full">
                        AI Response
                      </span>
                    </div>
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <p className="text-sm">{contentData.conversationExamples[0]?.goodExample?.response}</p>
                    </div>
                  </div>

                  <Card className="bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
                    <CardHeader>
                      <CardTitle className="text-base text-green-800 dark:text-green-200">
                        Why This Works Better:
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {contentData.conversationExamples[0]?.goodExample?.improvements?.map((improvement, idx) => (
                          <li key={idx} className="text-sm flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span>{improvement}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Example 2: Iterative Building */}
            <TabsContent value="example-1" className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2">{contentData.conversationExamples[1]?.title}</h2>
                <p className="text-muted-foreground">{contentData.conversationExamples[1]?.description}</p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">The Conversation</CardTitle>
                  <CardDescription>
                    Notice how each exchange builds on the previous one, adding detail and refinement
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {contentData.conversationExamples[1]?.conversation?.map((exchange, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-lg border-2 ${
                        exchange.role === "student"
                          ? "bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800"
                          : "bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold">
                          {exchange.role === "student" ? "Student" : "AI"}
                        </span>
                        <span className="text-xs text-muted-foreground italic">{exchange.context}</span>
                      </div>
                      <p className="text-sm whitespace-pre-wrap">{exchange.message}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-xl">Key Lessons from This Example</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {contentData.conversationExamples[1]?.keyLessons?.map((lesson, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{lesson}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Example 3: Socratic Method */}
            <TabsContent value="example-2" className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2">{contentData.conversationExamples[2]?.title}</h2>
                <p className="text-muted-foreground">{contentData.conversationExamples[2]?.description}</p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">The Conversation</CardTitle>
                  <CardDescription>
                    The AI asks questions instead of giving answers, forcing the student to think critically
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {contentData.conversationExamples[2]?.conversation?.map((exchange, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-lg border-2 ${
                        exchange.role === "student"
                          ? "bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800"
                          : "bg-purple-50 dark:bg-purple-950 border-purple-200 dark:border-purple-800"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold">
                          {exchange.role === "student" ? "Student" : "AI (Socratic Mode)"}
                        </span>
                        <span className="text-xs text-muted-foreground italic">{exchange.context}</span>
                      </div>
                      <p className="text-sm whitespace-pre-wrap">{exchange.message}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-xl">Key Lessons from This Example</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {contentData.conversationExamples[2]?.keyLessons?.map((lesson, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{lesson}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Next Steps */}
      <section className="py-16 bg-muted/30">
        <div className="container max-w-4xl">
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold">Ready to Try It Yourself?</h2>
            <p className="text-xl text-muted-foreground">
              Use these examples as inspiration for your own AI study sessions
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/prompt-library">
                <Button size="lg">Browse Prompt Templates</Button>
              </Link>
              <Link href="/context-guide">
                <Button size="lg" variant="outline">
                  Learn More About Guiding AI Conversations
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
