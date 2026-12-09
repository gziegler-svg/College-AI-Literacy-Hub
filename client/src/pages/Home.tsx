import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import { ArrowRight, BookOpen, Brain, GraduationCap, Lightbulb, Sparkles, Target } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-cyan-50 via-blue-50 to-green-50">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Sparkles className="h-4 w-4" />
              Master AI-Assisted Studying for Nursing School
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              Study Smarter,
              <br />
              <span className="text-primary">Think Like a Nurse</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Learn how to use AI tools to build your knowledge foundation, develop critical thinking skills, and prepare for NCLEX and clinical practice.
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold">Why AI for Nursing Education?</h2>
              <p className="text-lg text-muted-foreground">
                AI tools aren't just for generating answers—they're powerful partners for developing the critical thinking and clinical reasoning skills you need to excel as a nurse. This site teaches you how to use AI ethically and effectively to support your learning journey.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <Brain className="h-8 w-8 text-primary mb-2" />
                  <CardTitle className="text-lg">Build Your Foundation</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Master essential knowledge through AI-powered memorization techniques, explanations, and concept breakdowns tailored to nursing education.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <Target className="h-8 w-8 text-primary mb-2" />
                  <CardTitle className="text-lg">Train Your Brain</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Develop expert-level clinical reasoning by using AI to practice application, prioritization, and NGN-style critical thinking scenarios.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <Lightbulb className="h-8 w-8 text-primary mb-2" />
                  <CardTitle className="text-lg">Learn the Right Way</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Discover how to guide AI conversations through iteration and context-building, not just one-shot prompts, for deeper learning outcomes.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Tier Study Structure */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Your Learning Journey</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Progress from building your knowledge foundation to training your brain to think like an expert nurse.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Foundation Building */}
            <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-3 rounded-lg bg-secondary/20">
                    <BookOpen className="h-8 w-8 text-secondary-foreground" />
                  </div>
                  <CardTitle className="text-2xl">Foundation Building</CardTitle>
                </div>
                <CardDescription className="text-base">
                  Master the fundamentals through memorization and deep understanding
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Brain className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold">Memorization</h4>
                      <p className="text-sm text-muted-foreground">
                        Build your knowledge base with lab values, medications, and terminology
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Lightbulb className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold">Deep Learning</h4>
                      <p className="text-sm text-muted-foreground">
                        Understand complex pathophysiology, mechanisms, and disease processes
                      </p>
                    </div>
                  </div>
                </div>
                <Link href="/foundation">
                  <Button variant="outline" className="w-full">
                    Explore Foundation Building
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Training Your Brain */}
            <Card className="border-2 hover:border-accent/50 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-3 rounded-lg bg-accent/20">
                    <Target className="h-8 w-8 text-accent-foreground" />
                  </div>
                  <CardTitle className="text-2xl">Training Your Brain</CardTitle>
                </div>
                <CardDescription className="text-base">
                  Develop higher-order thinking through application and critical reasoning
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Sparkles className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold">Application</h4>
                      <p className="text-sm text-muted-foreground">
                        Apply knowledge to care plans, interventions, and clinical scenarios
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Brain className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold">Critical Thinking</h4>
                      <p className="text-sm text-muted-foreground">
                        Master prioritization, clinical judgment, and NGN-style reasoning
                      </p>
                    </div>
                  </div>
                </div>
                <Link href="/training">
                  <Button variant="outline" className="w-full">
                    Start Training Your Brain
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Tools */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Free AI Tools for Nursing Students</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Access powerful, free AI tools designed to support every stage of your learning journey
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="hover:shadow-lg transition-all hover:border-primary/50">
              <CardHeader>
                <CardTitle className="text-lg">BoodleBox</CardTitle>
                <CardDescription className="text-sm">
                  Multi-model AI platform with FERPA compliance, collaboration features, and 96% token reduction for sustainability
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="hover:shadow-lg transition-all hover:border-primary/50">
              <CardHeader>
                <CardTitle className="text-lg">NotebookLM</CardTitle>
                <CardDescription className="text-sm">
                  Convert textbooks and notes into audio podcasts and interactive study guides for deeper understanding
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="hover:shadow-lg transition-all hover:border-primary/50">
              <CardHeader>
                <CardTitle className="text-lg">Goblin Tools</CardTitle>
                <CardDescription className="text-sm">
                  Break down complex tasks, manage time, and transform text for better organization and productivity
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="hover:shadow-lg transition-all hover:border-primary/50">
              <CardHeader>
                <CardTitle className="text-lg">Quizlet</CardTitle>
                <CardDescription className="text-sm">
                  Create AI-powered flashcards and practice tests for memorizing lab values, medications, and terminology
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
          
          <div className="text-center mt-8">
            <Link href="/tools">
              <Button variant="outline" size="lg">
                Explore All Tools
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Follow this simple four-step process to transform your study approach
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="text-center space-y-3">
              <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary">1</span>
              </div>
              <h3 className="text-xl font-semibold">Assess</h3>
              <p className="text-sm text-muted-foreground">
                Take the Study Path Navigator to identify whether you need Foundation Building or Training
              </p>
            </div>
            
            <div className="text-center space-y-3">
              <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary">2</span>
              </div>
              <h3 className="text-xl font-semibold">Learn</h3>
              <p className="text-sm text-muted-foreground">
                Explore the recommended tools and learn how to guide effective AI conversations
              </p>
            </div>
            
            <div className="text-center space-y-3">
              <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary">3</span>
              </div>
              <h3 className="text-xl font-semibold">Practice</h3>
              <p className="text-sm text-muted-foreground">
                Use prompt templates and example conversations to develop your AI-assisted study skills
              </p>
            </div>
            
            <div className="text-center space-y-3">
              <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary">4</span>
              </div>
              <h3 className="text-xl font-semibold">Excel</h3>
              <p className="text-sm text-muted-foreground">
                Apply your new skills to ace exams, master NCLEX, and prepare for clinical practice
              </p>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Link href="/study-path">
              <Button size="lg" className="text-lg px-8">
                Start Your Journey
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything You Need to Master AI-Assisted Learning</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Target className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Study Path Navigator</CardTitle>
                <CardDescription>
                  Interactive assessment to determine your current learning needs and recommend the right tools and approaches
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Sparkles className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Prompt Builder</CardTitle>
                <CardDescription>
                  Generate customized prompts for any study type - from memorization to critical thinking scenarios
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <BookOpen className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Prompt Library</CardTitle>
                <CardDescription>
                  Searchable collection of proven prompt templates organized by study type with copy-to-clipboard functionality
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Brain className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Guiding AI Conversations</CardTitle>
                <CardDescription>
                  Learn how to have effective conversations with AI through iteration and context building
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Lightbulb className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Example Conversations</CardTitle>
                <CardDescription>
                  See real examples of well-engineered vs poorly-engineered prompts and iterative refinement
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <GraduationCap className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Downloadable Resources</CardTitle>
                <CardDescription>
                  PDF guides, checklists, and templates you can use throughout your nursing education
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/10">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-4xl font-bold">Ready to Transform Your Study Approach?</h2>
            <p className="text-xl text-muted-foreground">
              Start with the Study Path Navigator to discover which tools and techniques will help you most right now.
            </p>
            <Link href="/study-path">
              <Button size="lg" className="text-lg px-8">
                Begin Your Journey
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 bg-card">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="h-6 w-6 text-primary" />
                <span className="font-bold">AI Study Guide</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Helping nursing students master AI-assisted learning for better outcomes.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Study Types</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/foundation"><span className="hover:text-primary cursor-pointer">Foundation Building</span></Link></li>
                <li><Link href="/training"><span className="hover:text-primary cursor-pointer">Training Your Brain</span></Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Tools & Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/tools"><span className="hover:text-primary cursor-pointer">AI Tools Directory</span></Link></li>
                <li><Link href="/prompt-library"><span className="hover:text-primary cursor-pointer">Prompt Library</span></Link></li>
                <li><Link href="/resources"><span className="hover:text-primary cursor-pointer">Downloads</span></Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Learn</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/context-guide"><span className="hover:text-primary cursor-pointer">Guiding AI Conversations</span></Link></li>
                <li><Link href="/examples"><span className="hover:text-primary cursor-pointer">Example Conversations</span></Link></li>
                <li><Link href="/study-path"><span className="hover:text-primary cursor-pointer">Study Path Navigator</span></Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            <p>© 2024 AI Study Guide for Nursing Students. Built to help you succeed.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
