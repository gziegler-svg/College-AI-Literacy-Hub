import { siteAsset } from "@/lib/sitePaths";
/**
 * Design Philosophy: Swiss Rationalism meets Digital Modernism
 * - Interactive Syllabus Decoder as centerpiece
 * - Citation examples with clear visual organization
 * - Red/Yellow/Green color system for policy guidance
 */

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ExternalLink, FileText, BookOpen } from "lucide-react";
import SyllabusDecoder from "@/hub/components/SyllabusDecoder";

export default function Policy() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-navy-700 to-navy-600 text-white py-16 overflow-hidden">
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `url("${siteAsset("/images/policy-document.webp")}")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/97 via-blue-900/94 to-slate-900/97"></div>
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <FileText className="w-12 h-12 text-lime-400" />
              <h1 className="text-4xl md:text-5xl font-bold">
                Policy & Citation Hub
              </h1>
            </div>
            <p className="text-xl text-gray-200">
              Navigate academic integrity with confidence using the Syllabus
              Decoder and citation guides
            </p>
          </div>
        </div>
        <div
          className="absolute bottom-0 left-0 right-0 h-16 bg-white"
          style={{
            clipPath: "polygon(0 60%, 100% 0, 100% 100%, 0 100%)",
          }}
        />
      </section>

      {/* Key Principles Section */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-primary mb-4">
              Key Principles for AI Use in Academics
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Universal guidelines that apply across all courses and assignments
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="border-2 border-accent/50 card-lift">
              <CardHeader className="bg-accent/5">
                <CardTitle className="font-display text-xl">
                  1. Transparency
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-muted-foreground leading-relaxed">
                  Always disclose when you've used AI tools. Include an AI usage
                  statement in your work and document your prompts. Transparency
                  builds trust and demonstrates academic integrity.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-accent/50 card-lift">
              <CardHeader className="bg-accent/5">
                <CardTitle className="font-display text-xl">
                  2. Verification
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-muted-foreground leading-relaxed">
                  Never trust AI output blindly. Verify all facts, check
                  citations, and cross-reference with authoritative sources. You
                  are responsible for the accuracy of everything you submit.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-accent/50 card-lift">
              <CardHeader className="bg-accent/5">
                <CardTitle className="font-display text-xl">
                  3. Learning First
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-muted-foreground leading-relaxed">
                  Use AI as a learning tool, not a replacement for learning. The
                  goal is to develop your own skills and understanding. AI
                  should enhance your education, not bypass it.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Syllabus Decoder Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-primary mb-4">
              The Syllabus Decoder
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Use this interactive tool to understand what AI usage is allowed
              for your specific assignment
            </p>
          </div>

          <SyllabusDecoder />
        </div>
      </section>

      {/* Citation Cheat Sheet Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-primary mb-4">
              Citation Cheat Sheet
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              How to properly cite AI-generated content in your academic work
            </p>
            <div className="mt-6">
              <Button
                asChild
                size="lg"
                className="bg-lime-500 hover:bg-lime-600 text-navy-900"
              >
                <a
                  href={siteAsset("/downloads/AI-Citation-Cheat-Sheet.pdf")}
                  download
                >
                  <FileText className="mr-2 h-5 w-5" />
                  Download PDF Cheat Sheet
                </a>
              </Button>
            </div>
          </div>

          <Tabs defaultValue="mla" className="max-w-5xl mx-auto">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger
                value="mla"
                className="font-display font-semibold text-lg"
              >
                MLA Style
              </TabsTrigger>
              <TabsTrigger
                value="apa"
                className="font-display font-semibold text-lg"
              >
                APA Style
              </TabsTrigger>
            </TabsList>

            <TabsContent value="mla" className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* Example 1: ChatGPT Text */}
                <Card className="border-2 border-navy-200">
                  <CardHeader className="bg-navy-50">
                    <CardTitle className="text-lg text-navy-700">
                      ChatGPT (Text Generation)
                    </CardTitle>
                    <CardDescription>
                      Citing AI-generated text responses
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-4 space-y-3">
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-2">
                        In-Text Citation:
                      </p>
                      <code className="text-xs bg-gray-100 p-3 block rounded border">
                        ("ChatGPT response to prompt")
                      </code>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-2">
                        Works Cited:
                      </p>
                      <code className="text-xs bg-gray-100 p-3 block rounded border leading-relaxed">
                        "Describe the water cycle in 50 words." prompt. ChatGPT,
                        13 Feb. 2024, OpenAI, chat.openai.com/chat.
                      </code>
                    </div>
                  </CardContent>
                </Card>

                {/* Example 2: Microsoft Copilot */}
                <Card className="border-2 border-navy-200">
                  <CardHeader className="bg-navy-50">
                    <CardTitle className="text-lg text-navy-700">
                      Microsoft Copilot
                    </CardTitle>
                    <CardDescription>
                      Citing Copilot-generated content
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-4 space-y-3">
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-2">
                        In-Text Citation:
                      </p>
                      <code className="text-xs bg-gray-100 p-3 block rounded border">
                        (Microsoft Copilot)
                      </code>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-2">
                        Works Cited:
                      </p>
                      <code className="text-xs bg-gray-100 p-3 block rounded border leading-relaxed">
                        Microsoft Copilot. "Explain the causes of the French
                        Revolution." 14 Feb. 2024, copilot.microsoft.com.
                      </code>
                    </div>
                  </CardContent>
                </Card>

                {/* Example 3: Claude */}
                <Card className="border-2 border-navy-200">
                  <CardHeader className="bg-navy-50">
                    <CardTitle className="text-lg text-navy-700">
                      Claude (Anthropic)
                    </CardTitle>
                    <CardDescription>
                      Citing Claude AI responses
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-4 space-y-3">
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-2">
                        In-Text Citation:
                      </p>
                      <code className="text-xs bg-gray-100 p-3 block rounded border">
                        (Claude)
                      </code>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-2">
                        Works Cited:
                      </p>
                      <code className="text-xs bg-gray-100 p-3 block rounded border leading-relaxed">
                        Claude. "What are the ethical implications of AI in
                        healthcare?" 15 Feb. 2024, Anthropic, claude.ai.
                      </code>
                    </div>
                  </CardContent>
                </Card>

                {/* Example 4: Image Generation */}
                <Card className="border-2 border-navy-200">
                  <CardHeader className="bg-navy-50">
                    <CardTitle className="text-lg text-navy-700">
                      DALL-E (Image Generation)
                    </CardTitle>
                    <CardDescription>
                      Citing AI-generated images
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-4 space-y-3">
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-2">
                        In-Text Citation:
                      </p>
                      <code className="text-xs bg-gray-100 p-3 block rounded border">
                        (DALL-E, OpenAI)
                      </code>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-2">
                        Works Cited:
                      </p>
                      <code className="text-xs bg-gray-100 p-3 block rounded border leading-relaxed">
                        OpenAI. DALL-E. "A futuristic classroom with holographic
                        displays." 16 Feb. 2024, openai.com/dall-e.
                      </code>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-lime-500">
                <CardHeader className="bg-lime-50">
                  <CardTitle className="text-xl text-navy-700">
                    MLA Best Practice: Transparency
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <p className="text-gray-700 leading-relaxed">
                    MLA emphasizes <strong>transparency</strong>. Always include
                    the exact prompt you used and the date of the interaction.
                    If the AI output was edited or paraphrased, note that in
                    your citation or in a footnote.
                  </p>
                </CardContent>
              </Card>

              {/* MLA Resources */}
              <Card className="border-2 card-lift">
                <CardHeader>
                  <CardTitle className="font-display">
                    Official MLA Resources
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    For the most up-to-date guidance on citing AI-generated
                    content
                  </p>
                  <Button
                    variant="outline"
                    className="w-full font-display font-semibold"
                    asChild
                  >
                    <a
                      href="https://style.mla.org/citing-generative-ai/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2"
                    >
                      Visit MLA Style Center
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="apa" className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* Example 1: ChatGPT */}
                <Card className="border-2 border-navy-200">
                  <CardHeader className="bg-navy-50">
                    <CardTitle className="text-lg text-navy-700">
                      ChatGPT (OpenAI)
                    </CardTitle>
                    <CardDescription>
                      Standard text generation citation
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-4 space-y-3">
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-2">
                        In-Text Citation:
                      </p>
                      <code className="text-xs bg-gray-100 p-3 block rounded border">
                        (OpenAI, 2024)
                      </code>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-2">
                        Reference List:
                      </p>
                      <code className="text-xs bg-gray-100 p-3 block rounded border leading-relaxed">
                        OpenAI. (2024). ChatGPT (Mar 14 version) [Large language
                        model]. https://chat.openai.com/chat
                      </code>
                    </div>
                  </CardContent>
                </Card>

                {/* Example 2: Microsoft Copilot */}
                <Card className="border-2 border-navy-200">
                  <CardHeader className="bg-navy-50">
                    <CardTitle className="text-lg text-navy-700">
                      Microsoft Copilot
                    </CardTitle>
                    <CardDescription>
                      Enterprise AI assistant citation
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-4 space-y-3">
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-2">
                        In-Text Citation:
                      </p>
                      <code className="text-xs bg-gray-100 p-3 block rounded border">
                        (Microsoft, 2024)
                      </code>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-2">
                        Reference List:
                      </p>
                      <code className="text-xs bg-gray-100 p-3 block rounded border leading-relaxed">
                        Microsoft. (2024). Microsoft Copilot (Feb 14 version)
                        [AI assistant]. https://copilot.microsoft.com
                      </code>
                    </div>
                  </CardContent>
                </Card>

                {/* Example 3: Perplexity AI */}
                <Card className="border-2 border-navy-200">
                  <CardHeader className="bg-navy-50">
                    <CardTitle className="text-lg text-navy-700">
                      Perplexity AI
                    </CardTitle>
                    <CardDescription>
                      AI search engine with citations
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-4 space-y-3">
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-2">
                        In-Text Citation:
                      </p>
                      <code className="text-xs bg-gray-100 p-3 block rounded border">
                        (Perplexity AI, 2024)
                      </code>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-2">
                        Reference List:
                      </p>
                      <code className="text-xs bg-gray-100 p-3 block rounded border leading-relaxed">
                        Perplexity AI. (2024). Perplexity (Feb 15 version) [AI
                        search engine]. https://www.perplexity.ai
                      </code>
                    </div>
                  </CardContent>
                </Card>

                {/* Example 4: Image Generation */}
                <Card className="border-2 border-navy-200">
                  <CardHeader className="bg-navy-50">
                    <CardTitle className="text-lg text-navy-700">
                      Midjourney (Image)
                    </CardTitle>
                    <CardDescription>
                      AI-generated visual content
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-4 space-y-3">
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-2">
                        In-Text Citation:
                      </p>
                      <code className="text-xs bg-gray-100 p-3 block rounded border">
                        (Midjourney, 2024)
                      </code>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-2">
                        Reference List:
                      </p>
                      <code className="text-xs bg-gray-100 p-3 block rounded border leading-relaxed">
                        Midjourney. (2024). Midjourney (Version 5.2) [AI image
                        generator]. https://www.midjourney.com
                      </code>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-lime-500">
                <CardHeader className="bg-lime-50">
                  <CardTitle className="text-xl text-navy-700">
                    APA Best Practice: Appendix Requirement
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <p className="text-gray-700 leading-relaxed mb-3">
                    APA style <strong>requires</strong> you to include the full
                    text of your prompts and the AI's complete responses in an
                    appendix or supplementary materials. This ensures
                    reproducibility and transparency in research.
                  </p>
                  <div className="bg-gray-100 p-3 rounded border">
                    <p className="text-sm font-semibold text-gray-700 mb-1">
                      Example Appendix Note:
                    </p>
                    <code className="text-xs">
                      See Appendix A for the complete ChatGPT conversation
                      transcript.
                    </code>
                  </div>
                </CardContent>
              </Card>

              {/* APA Resources */}
              <Card className="border-2 card-lift">
                <CardHeader>
                  <CardTitle className="font-display">
                    Official APA Resources
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    For the most up-to-date guidance on citing AI-generated
                    content
                  </p>
                  <Button
                    variant="outline"
                    className="w-full font-display font-semibold"
                    asChild
                  >
                    <a
                      href="https://apastyle.apa.org/blog/how-to-cite-chatgpt"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2"
                    >
                      Visit APA Style Blog
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Purdue OWL Resource */}
          <div className="mt-12 max-w-5xl mx-auto">
            <Card className="border-2 border-accent shadow-lg">
              <CardHeader className="bg-accent/5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                    <BookOpen className="h-6 w-6 text-accent-foreground" />
                  </div>
                  <div>
                    <CardTitle className="font-display text-2xl">
                      Purdue OWL
                    </CardTitle>
                    <CardDescription>
                      The gold standard for academic writing resources
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  The Purdue Online Writing Lab (OWL) is the most trusted
                  resource for citation guidelines, grammar help, and academic
                  integrity guidance. Visit their site for comprehensive
                  examples and tutorials.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button
                    variant="outline"
                    className="font-display font-semibold"
                    asChild
                  >
                    <a
                      href="https://owl.purdue.edu/owl/research_and_citation/mla_style/mla_formatting_and_style_guide/mla_formatting_and_style_guide.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2"
                    >
                      MLA Guide
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    className="font-display font-semibold"
                    asChild
                  >
                    <a
                      href="https://owl.purdue.edu/owl/research_and_citation/apa_style/apa_formatting_and_style_guide/general_format.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2"
                    >
                      APA Guide
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* AI Usage Acknowledgement Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-slate-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-primary mb-4">
              How to Acknowledge AI Usage
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Be transparent about your AI usage to maintain academic integrity
              and build trust with instructors
            </p>
            <div className="mt-6">
              <Button
                asChild
                size="lg"
                className="bg-lime-500 hover:bg-lime-600 text-navy-900"
              >
                <a
                  href={siteAsset("/downloads/AI-Acknowledgement-Examples.pdf")}
                  download
                >
                  <FileText className="mr-2 h-5 w-5" />
                  Download PDF Examples
                </a>
              </Button>
            </div>
          </div>

          <div className="max-w-5xl mx-auto space-y-8">
            {/* Acknowledgement vs Citation */}
            <Card className="border-l-4 border-l-blue-500">
              <CardHeader>
                <CardTitle className="text-2xl">
                  Acknowledgement vs. Citation
                </CardTitle>
                <CardDescription>
                  Understanding the difference between these two methods of
                  disclosure
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-navy-700 mb-2">Citation</h4>
                  <p className="text-gray-700">
                    Used when you quote, paraphrase, or use specific content
                    (like a unique idea or image) generated by an AI. You
                    attribute the "work" to the model, similar to how you cite a
                    book or an article.
                  </p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-navy-700 mb-2">
                    Acknowledgement
                  </h4>
                  <p className="text-gray-700">
                    A broader statement describing how you used the tool as a
                    collaborator. This is necessary even if you didn't directly
                    quote the AI, but used it to shape your work (e.g.,
                    brainstorming, structuring, or debugging code).
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* AI Usage & Academic Integrity */}
            <Card className="border-l-4 border-l-amber-500">
              <CardHeader>
                <CardTitle className="text-2xl">
                  AI Usage & Academic Integrity
                </CardTitle>
                <CardDescription>
                  Why transparency matters in academic work
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-700">
                  In academia, there is an expectation that you disclose when AI
                  tools contribute meaningfully to your project. Using AI
                  without disclosure—even for "help"—can be seen as a violation
                  of academic integrity.
                </p>
                <div className="bg-amber-50 p-4 rounded-lg space-y-3">
                  <div>
                    <h4 className="font-semibold text-navy-700 mb-2">
                      The "Human in the Loop"
                    </h4>
                    <p className="text-gray-700">
                      You are ultimately responsible for the accuracy and
                      quality of your work. AI can "hallucinate" (make things
                      up), so you must verify all facts and take full ownership
                      of the final output.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-700 mb-2">
                      Standard Tools vs. Generative Tools
                    </h4>
                    <p className="text-gray-700">
                      You generally do not need to acknowledge basic tools like
                      spellcheckers or standard calculators. However, because
                      generative AI produces original ideas and structured
                      content, it requires transparency.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Best Practices */}
            <Card className="border-l-4 border-l-lime-500">
              <CardHeader>
                <CardTitle className="text-2xl">
                  Best Practices for Drafting Your Statement
                </CardTitle>
                <CardDescription>
                  Follow this workflow to set yourself up for success
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-lg border-2 border-lime-200">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-8 h-8 bg-lime-500 text-white rounded-full flex items-center justify-center font-bold">
                        1
                      </div>
                      <div>
                        <h4 className="font-semibold text-navy-700 mb-1">
                          Know Expectations
                        </h4>
                        <p className="text-sm text-gray-600">
                          Always check your instructor's specific policy (try
                          the Syllabus Decoder) before using AI.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-lg border-2 border-lime-200">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-8 h-8 bg-lime-500 text-white rounded-full flex items-center justify-center font-bold">
                        2
                      </div>
                      <div>
                        <h4 className="font-semibold text-navy-700 mb-1">
                          Keep a Log
                        </h4>
                        <p className="text-sm text-gray-600">
                          Track the names of the tools you use and the exact
                          prompts you entered.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-lg border-2 border-lime-200">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-8 h-8 bg-lime-500 text-white rounded-full flex items-center justify-center font-bold">
                        3
                      </div>
                      <div>
                        <h4 className="font-semibold text-navy-700 mb-1">
                          Be Specific (Tool & Process)
                        </h4>
                        <p className="text-sm text-gray-600">
                          Avoid vague phrases like "AI was used." Explain
                          exactly what the tool did.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-lg border-2 border-lime-200">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-8 h-8 bg-lime-500 text-white rounded-full flex items-center justify-center font-bold">
                        4
                      </div>
                      <div>
                        <h4 className="font-semibold text-navy-700 mb-1">
                          Affirm Responsibility (Verification)
                        </h4>
                        <p className="text-sm text-gray-600">
                          Explicitly state what you reviewed, edited, and how
                          you verified the AI-generated content.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Acknowledgement Examples */}
            <Card className="border-l-4 border-l-purple-500">
              <CardHeader>
                <CardTitle className="text-2xl">
                  Acknowledgement Examples
                </CardTitle>
                <CardDescription>
                  Real-world examples showing tool name, specific use case, and
                  confirmation of review
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-purple-50 p-5 rounded-lg border border-purple-200">
                  <h4 className="font-semibold text-navy-700 mb-3">
                    Example: Brainstorming & Structure
                  </h4>
                  <div className="bg-white p-4 rounded border-l-4 border-l-purple-400 italic text-gray-700">
                    "I used ChatGPT (OpenAI) to brainstorm initial themes for
                    this essay and to suggest a potential outline. I reviewed
                    the suggestions, chose the most relevant themes, and wrote
                    the full text myself, ensuring all arguments align with my
                    own research and voice."
                  </div>
                </div>

                <div className="bg-blue-50 p-5 rounded-lg border border-blue-200">
                  <h4 className="font-semibold text-navy-700 mb-3">
                    Example: Technical Troubleshooting
                  </h4>
                  <div className="bg-white p-4 rounded border-l-4 border-l-blue-400 italic text-gray-700">
                    "I used Claude (Anthropic) to help debug the Python script
                    used for data analysis in this project. I verified all
                    corrected code to ensure it functioned accurately and
                    produced the intended results according to the lab
                    requirements."
                  </div>
                </div>

                <div className="bg-green-50 p-5 rounded-lg border border-green-200">
                  <h4 className="font-semibold text-navy-700 mb-3">
                    Example: Visual Content
                  </h4>
                  <div className="bg-white p-4 rounded border-l-4 border-l-green-400 italic text-gray-700">
                    "The image on page 3 was generated using DALL-E 3 (OpenAI)
                    based on prompts I developed. I modified the final image to
                    better fit the presentation's color scheme and verified that
                    it accurately represents the concept of [Topic]."
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Summary Checklist */}
            <Card className="border-l-4 border-l-red-500 bg-gradient-to-br from-red-50 to-orange-50">
              <CardHeader>
                <CardTitle className="text-2xl">Summary Checklist</CardTitle>
                <CardDescription>
                  Verify your acknowledgement statement before submission
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 border-2 border-red-500 rounded"></div>
                    <p className="text-gray-700">
                      Did I name the specific tool and version?
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 border-2 border-red-500 rounded"></div>
                    <p className="text-gray-700">
                      Did I describe the specific task the AI performed?
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 border-2 border-red-500 rounded"></div>
                    <p className="text-gray-700">
                      Did I confirm that I reviewed and edited the output?
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 border-2 border-red-500 rounded"></div>
                    <p className="text-gray-700">
                      Does my level of use align with my syllabus policy?
                    </p>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-red-200">
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold">Source:</span> Adapted from
                    ASU's Lib Guide on Artificial Intelligence (AI)
                  </p>
                  <Button
                    variant="link"
                    className="p-0 h-auto text-blue-600"
                    asChild
                  >
                    <a
                      href="https://libguides.asu.edu/generativeai/acknowledgement"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1"
                    >
                      View ASU Guide
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
