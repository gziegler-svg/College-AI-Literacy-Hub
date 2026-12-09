import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Check, Copy, GraduationCap, Search } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { toast } from "sonner";
import contentData from "../../../content-data.json";

const categoryColors: Record<string, string> = {
  "memorization": "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  "deep-learning": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  "application": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  "critical-thinking": "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
};

const categoryLabels: Record<string, string> = {
  "memorization": "Memorization",
  "deep-learning": "Deep Learning",
  "application": "Application",
  "critical-thinking": "Critical Thinking",
};

const tierLabels: Record<string, string> = {
  "foundation": "Foundation Building",
  "training": "Training Your Brain",
};

export default function PromptLibrary() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedTier, setSelectedTier] = useState<string>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredPrompts = contentData.promptTemplates.filter((prompt) => {
    const matchesSearch =
      searchQuery === "" ||
      prompt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prompt.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || prompt.category === selectedCategory;
    const matchesTier = selectedTier === "all" || prompt.tier === selectedTier;
    return matchesSearch && matchesCategory && matchesTier;
  });

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    toast.success("Prompt copied to clipboard!");
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />

      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-cyan-50 via-blue-50 to-green-50">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-5xl font-bold">Prompt Library</h1>
            <p className="text-xl text-muted-foreground">
              Browse our collection of proven prompt templates for every study type. Copy, customize, and use them with your favorite AI tools.
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 border-b bg-card/50">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search prompts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedTier} onValueChange={setSelectedTier}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by tier" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Tiers</SelectItem>
                  <SelectItem value="foundation">Foundation Building</SelectItem>
                  <SelectItem value="training">Training Your Brain</SelectItem>
                </SelectContent>
              </Select>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="memorization">Memorization</SelectItem>
                  <SelectItem value="deep-learning">Deep Learning</SelectItem>
                  <SelectItem value="application">Application</SelectItem>
                  <SelectItem value="critical-thinking">Critical Thinking</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="mt-4 text-sm text-muted-foreground">
              Showing {filteredPrompts.length} of {contentData.promptTemplates.length} prompts
            </div>
          </div>
        </div>
      </section>

      {/* Prompts Grid */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-5xl mx-auto space-y-6">
            {filteredPrompts.map((prompt) => (
              <Card key={prompt.id} className="border-2 hover:border-primary/30 transition-all">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">{prompt.title}</CardTitle>
                      <CardDescription>{prompt.description}</CardDescription>
                    </div>
                    <div className="flex flex-col gap-2 items-end">
                      <Badge variant="outline" className={categoryColors[prompt.category]}>
                        {categoryLabels[prompt.category]}
                      </Badge>
                      <Badge variant="secondary">{tierLabels[prompt.tier]}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold mb-2">Template:</h4>
                    <div className="relative">
                      <pre className="text-sm bg-muted p-4 rounded-lg overflow-x-auto whitespace-pre-wrap">
                        {prompt.template}
                      </pre>
                      <Button
                        size="sm"
                        variant="outline"
                        className="absolute top-2 right-2"
                        onClick={() => handleCopy(prompt.id, prompt.template)}
                      >
                        {copiedId === prompt.id ? (
                          <>
                            <Check className="h-4 w-4 mr-1" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4 mr-1" />
                            Copy
                          </>
                        )}
                      </Button>
                    </div>
                  </div>

                  {prompt.variables && prompt.variables.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold mb-2">Variables to customize:</h4>
                      <div className="flex flex-wrap gap-2">
                        {prompt.variables.map((variable) => (
                          <Badge key={variable} variant="outline">
                            {variable}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {prompt.exampleFilled && (
                    <details className="group">
                      <summary className="text-sm font-semibold cursor-pointer hover:text-primary">
                        View example with filled variables
                      </summary>
                      <div className="mt-2">
                        <pre className="text-sm bg-muted/50 p-4 rounded-lg overflow-x-auto whitespace-pre-wrap border">
                          {prompt.exampleFilled}
                        </pre>
                      </div>
                    </details>
                  )}
                </CardContent>
              </Card>
            ))}

            {filteredPrompts.length === 0 && (
              <Card className="border-2 border-dashed">
                <CardContent className="py-16 text-center">
                  <p className="text-muted-foreground">
                    No prompts found matching your filters. Try adjusting your search criteria.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8">How to Use These Prompts</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">1. Copy the Template</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Click the "Copy" button to copy the prompt template to your clipboard.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">2. Customize Variables</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Replace the bracketed variables [LIKE THIS] with your specific topic, condition, or context.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">3. Paste into AI Tool</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Use the customized prompt with Gemini, ChatGPT, Claude, or your preferred AI tool.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">4. Iterate and Refine</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Don't stop at the first response! Ask follow-up questions and refine the output to meet your needs.
                  </p>
                </CardContent>
              </Card>
            </div>
            <div className="mt-8 text-center">
              <p className="text-muted-foreground mb-4">
                Want to learn more about effective prompting?
              </p>
              <Link href="/context-guide">
                <Button size="lg">
                  Learn Guiding AI Conversations
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
