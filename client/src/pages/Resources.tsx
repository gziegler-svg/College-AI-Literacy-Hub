import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText, GraduationCap } from "lucide-react";
import { Link } from "wouter";
import { toast } from "sonner";
import { siteAsset } from "@/lib/sitePaths";
// PDF files are now generated using Python/ReportLab and stored in /public

const resources = [
  {
    id: "guiding-ai-conversations",
    title: "Guiding AI Conversations for Nursing Students",
    description: "Complete guide to effective AI interaction with six core principles, examples, and ethical considerations grounded in ANA standards.",
    pages: "8-10 pages",
    type: "PDF Guide",
    icon: "📘",
    pdfPath: "/guiding-conversations.pdf",
  },
  {
    id: "study-progression-checklist",
    title: "Study Progression Checklist",
    description: "Self-assessment tool to determine when you're ready to move from Foundation Building to Training Your Brain.",
    pages: "4-5 pages",
    type: "Checklist",
    icon: "✅",
    pdfPath: "/study-progression.pdf",
  },
  {
    id: "ai-ethics",
    title: "AI Ethics in Nursing Practice",
    description: "Essential ethical principles for AI use in nursing, covering patient-centered care, justice, privacy, and professional accountability.",
    pages: "6-8 pages",
    type: "Ethics Guide",
    icon: "⚖️",
    pdfPath: "/ai-ethics.pdf",
  },
  {
    id: "prompt-templates",
    title: "Prompt Templates by Study Type",
    description: "Comprehensive collection of customizable prompt templates organized by Foundation Building and Training phases.",
    pages: "8-10 pages",
    type: "Template Collection",
    icon: "📝",
    pdfPath: "/prompt-templates.pdf",
  },
  {
    id: "tool-selection-workflow",
    title: "AI Tool Selection Workflow",
    description: "Decision tree and workflow diagram to help you choose the right AI tool for your current learning need.",
    pages: "5-6 pages",
    type: "Workflow Guide",
    icon: "🔄",
    pdfPath: "/tool-selection-workflow.pdf",
  },
  {
    id: "nclex-practice-guide",
    title: "NCLEX-Style Practice Question Generator Guide",
    description: "Learn to generate high-quality NGN practice questions using AI, aligned with NCSBN Clinical Judgment Model.",
    pages: "10-12 pages",
    type: "NCLEX Prep",
    icon: "📋",
    pdfPath: "/nclex-generator.pdf",
  },
];

export default function Resources() {
  const handleDownload = (pdfPath: string, title: string) => {
    // Create a link element and trigger download
    const link = document.createElement('a');
    link.href = siteAsset(pdfPath);
    link.download = pdfPath.split('/').pop() || 'download.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success(`Downloaded: ${title}`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />

      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-cyan-50 via-blue-50 to-green-50">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Download className="h-4 w-4" />
              Downloadable Resources
            </div>
            <h1 className="text-5xl font-bold">Study Resources</h1>
            <p className="text-xl text-muted-foreground">
              Download comprehensive guides, checklists, and templates to support your AI-assisted learning journey throughout nursing school.
            </p>
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-16">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {resources.map((resource) => (
              <Card key={resource.id} className="border-2 hover:border-primary/30 transition-all hover:shadow-lg flex flex-col">
                <CardHeader>
                  <div className="flex items-start justify-between mb-3">
                    <div className="text-5xl">{resource.icon}</div>
                    <div className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                      {resource.type}
                    </div>
                  </div>
                  <CardTitle className="text-xl">{resource.title}</CardTitle>
                  <CardDescription className="text-sm">{resource.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-end">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <FileText className="h-3 w-3" />
                      {resource.pages}
                    </span>
                    <Button
                      size="sm"
                      onClick={() => handleDownload(resource.pdfPath, resource.title)}
                    >
                      <Download className="h-4 w-4 mr-1" />
                      Download PDF
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How to Use Section */}
      <section className="py-16 bg-muted/30">
        <div className="container max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">How to Use These Resources</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">📘 Start with the Guide</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Begin with the Guiding AI Conversations to understand the fundamentals of effective AI interaction before diving into specific prompts.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">✅ Check Your Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Use the Study Progression Checklist weekly to assess whether you're ready to advance from Foundation Building to Training.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">📝 Keep Templates Handy</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Print the Prompt Templates collection and keep it near your study space for quick reference when working with AI tools.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">🎴 Quick Reference Card</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Print the Quick Reference Card and tape it to your desk or laptop for instant access to tool links and best practices.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Additional Support */}
      <section className="py-16">
        <div className="container max-w-4xl">
          <Card className="border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl">Need More Help?</CardTitle>
              <CardDescription className="text-base">
                These resources are designed to be comprehensive, but learning is an ongoing process
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <Link href="/study-path">
                  <Button variant="outline" className="w-full h-full">
                    Take Study Path Assessment
                  </Button>
                </Link>
                <Link href="/examples">
                  <Button variant="outline" className="w-full h-full">
                    View Example Conversations
                  </Button>
                </Link>
                <Link href="/context-guide">
                  <Button variant="outline" className="w-full h-full">
                    Learn Guiding AI Conversations
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Safety Reminder */}
      <section className="py-16 bg-orange-50/50 dark:bg-orange-950/20">
        <div className="container max-w-4xl">
          <Card className="border-2 border-orange-200 dark:border-orange-800">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <span>⚠️</span>
                Important Reminder
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p>
                <strong>These resources are study aids, not replacements for clinical judgment.</strong> Always verify AI-generated information with textbooks, current clinical guidelines, and your instructors.
              </p>
              <p>
                <strong>Never input real patient information.</strong> All scenarios must be de-identified and fictional to maintain HIPAA compliance.
              </p>
              <p>
                <strong>Use AI to enhance learning, not to complete assignments.</strong> Academic integrity requires that you understand and can explain everything you submit.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
