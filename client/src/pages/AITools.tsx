import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import { ExternalLink, GraduationCap, Star, Leaf } from "lucide-react";
import { Link } from "wouter";
import contentData from "../../../content-data.json";

const categoryColors: Record<string, string> = {
  "memorization": "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  "deep-learning": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  "application": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  "critical-thinking": "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  "collaboration": "bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200",
};

const categoryLabels: Record<string, string> = {
  "memorization": "Memorization",
  "deep-learning": "Deep Learning",
  "application": "Application",
  "critical-thinking": "Critical Thinking",
  "collaboration": "Collaboration",
};

export default function AITools() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />

      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-cyan-50 via-blue-50 to-green-50">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-5xl font-bold">AI Tools Directory</h1>
            <p className="text-xl text-muted-foreground">
              Discover free, reputable AI tools designed to enhance your nursing education. Each tool is carefully selected for its effectiveness in different study types.
            </p>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-16">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {contentData.aiTools.map((tool) => (
              <Card key={tool.id} className={`flex flex-col hover:shadow-xl transition-all border-2 hover:border-primary/30 ${(tool as any).featured ? 'ring-2 ring-primary/50' : ''}`}>
                <CardHeader>
                  {(tool as any).featured && (
                    <div className="mb-3 flex items-center gap-2 text-primary font-semibold text-sm">
                      <Star className="h-4 w-4 fill-primary" />
                      Featured Tool
                    </div>
                  )}
                  <div className="flex items-start justify-between mb-2">
                    <div className="text-5xl">{tool.icon}</div>
                    <div className="flex flex-wrap gap-2">
                      {tool.category.map((cat) => (
                        <Badge key={cat} variant="secondary" className={categoryColors[cat]}>
                          {categoryLabels[cat]}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <CardTitle className="text-2xl">{tool.name}</CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">
                    by {tool.provider} • {tool.cost}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 space-y-4">
                  <p className="text-base">{tool.description}</p>
                  
                  <div>
                    <h4 className="font-semibold mb-2 text-sm">Key Features:</h4>
                    <ul className="space-y-1">
                      {tool.features.map((feature, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <p className="text-sm">
                      <span className="font-semibold">Best for:</span>{" "}
                      <span className="text-muted-foreground">{tool.bestFor}</span>
                    </p>
                  </div>

                  {(tool as any).environmentalImpact && (
                    <div className="mt-3 p-3 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg">
                      <div className="flex items-start gap-2">
                        <Leaf className="h-4 w-4 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                        <p className="text-xs text-green-800 dark:text-green-200">
                          <strong>Environmental Impact:</strong> {(tool as any).environmentalImpact}
                        </p>
                      </div>
                    </div>
                  )}
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full" size="lg">
                    <a href={tool.url} target="_blank" rel="noopener noreferrer">
                      Visit {tool.name}
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* BoodleBox vs Gemini Comparison */}
      <section className="py-16 bg-gradient-to-br from-cyan-50 via-blue-50 to-green-50">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">BoodleBox vs Gemini: Which Should You Use?</h2>
              <p className="text-muted-foreground">Both are excellent free options. Choose based on your current study needs.</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-2 border-primary/50 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="h-5 w-5 text-primary fill-primary" />
                    <CardTitle className="text-2xl">BoodleBox</CardTitle>
                  </div>
                  <CardDescription>Multi-model collaborative platform</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-sm mb-2 text-primary">Key Advantages:</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <span className="text-green-600 mt-0.5">✓</span>
                        <span>Access multiple AI models (ChatGPT, Claude, Gemini, Perplexity) in one place</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-600 mt-0.5">✓</span>
                        <span>FERPA compliant, SOC 2 certified - your data is never used for training</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-600 mt-0.5">✓</span>
                        <span>96% token reduction for environmental sustainability</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-600 mt-0.5">✓</span>
                        <span>Collaboration features - share chats with study groups and professors</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-600 mt-0.5">✓</span>
                        <span>Lifelong access after graduation</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Free Tier:</h4>
                    <p className="text-sm text-muted-foreground">5 premium prompts/day + unlimited basic model usage</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Best For:</h4>
                    <p className="text-sm text-muted-foreground">Comparing multiple AI perspectives on complex clinical scenarios, collaborative study sessions, deep learning with document uploads</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl">Gemini</CardTitle>
                  <CardDescription>Google's conversational AI</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-sm mb-2 text-primary">Key Advantages:</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <span className="text-green-600 mt-0.5">✓</span>
                        <span>Unlimited free usage - no daily limits</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-600 mt-0.5">✓</span>
                        <span>Excellent for iterative learning conversations</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-600 mt-0.5">✓</span>
                        <span>Strong at generating practice questions and case studies</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-600 mt-0.5">✓</span>
                        <span>No account creation barriers</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Free Tier:</h4>
                    <p className="text-sm text-muted-foreground">Unlimited prompts with Gemini model</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Best For:</h4>
                    <p className="text-sm text-muted-foreground">High-volume practice sessions, memorization support with unlimited question generation, quick access without platform switching</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="mt-8 text-center">
              <Card className="bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
                <CardContent className="pt-6">
                  <p className="text-sm text-muted-foreground">
                    <strong>Our Recommendation:</strong> Try both! Use BoodleBox when you want to compare different AI perspectives or collaborate with peers. Use Gemini when you need unlimited practice questions or extended study sessions.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* How to Choose Section */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">How to Choose the Right Tool</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">For Foundation Building</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-sm mb-1">Memorization:</h4>
                    <p className="text-sm text-muted-foreground">
                      Use <strong>Quizlet</strong> for flashcards and spaced repetition. Use <strong>BoodleBox or Gemini</strong> to generate mnemonics and practice questions.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm mb-1">Deep Learning:</h4>
                    <p className="text-sm text-muted-foreground">
                      Use <strong>NotebookLM</strong> to convert textbooks into audio podcasts. Use <strong>Goblin Tools</strong> to break down complex topics. Use <strong>BoodleBox or Gemini</strong> for detailed explanations.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">For Training Your Brain</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-sm mb-1">Application:</h4>
                    <p className="text-sm text-muted-foreground">
                      Use <strong>BoodleBox or Gemini</strong> to create care plans, generate case studies, and practice clinical scenarios. BoodleBox allows comparison across multiple AI models.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm mb-1">Critical Thinking:</h4>
                    <p className="text-sm text-muted-foreground">
                      Use <strong>BoodleBox or Gemini</strong> for Socratic questioning, prioritization practice, and NGN-style case studies. BoodleBox excels at showing different reasoning approaches.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="mt-8 text-center">
              <p className="text-muted-foreground mb-4">
                Not sure where to start? Take our interactive assessment.
              </p>
              <Link href="/study-path">
                <Button size="lg">
                  Take the Study Path Navigator
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Safety Note */}
      <section className="py-16">
        <div className="container">
          <Card className="max-w-4xl mx-auto border-2 border-orange-200 bg-orange-50/50">
            <CardHeader>
              <CardTitle className="text-2xl">⚠️ Important Safety & Ethics Guidelines</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p>
                <strong>Never Input Patient Information (HIPAA):</strong> Always de-identify scenarios. Use fictional patient examples with no real names, dates, or locations.
              </p>
              <p>
                <strong>Verify All Medical Information:</strong> AI can provide outdated or incorrect information. Always cross-reference with textbooks and current clinical guidelines.
              </p>
              <p>
                <strong>Academic Integrity:</strong> Use AI as a study tool to enhance learning, not to complete assignments. Understand everything you submit.
              </p>
              <p>
                <strong>Critical Thinking Still Required:</strong> AI is a tool to support your learning, not replace your clinical judgment. Question AI responses and develop your own reasoning skills.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
