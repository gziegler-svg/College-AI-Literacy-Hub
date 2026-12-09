import { siteAsset } from "@/lib/sitePaths";
import { Link } from "wouter";
/**
 * Toolkit & Prompting Page
 * Design: Swiss Rationalism meets Digital Modernism
 * - Hierarchical clarity through systematic typography
 * - Functional color coding for tool categories and tags
 * - Comprehensive tool directory with enhanced tagging system
 */

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import {
  Wrench,
  CheckCircle2,
  XCircle,
  Lightbulb,
  GraduationCap,
  Brain,
  Search,
  FileText,
  Calendar,
  Accessibility,
  Zap,
  Info,
} from "lucide-react";

// Tool interface with tagging system
interface Tool {
  name: string;
  description: string;
  url?: string;
  tags: {
    cost: string[];
    privacy: string[];
    mode?: string[];
    skill?: string[];
    interface: string[];
    use: string[];
  };
  category: string;
  icon: React.ReactNode;
}

export default function Toolkit() {
  // State for active filters
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  // Toggle filter function
  const toggleFilter = (tag: string) => {
    setActiveFilters(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  // Clear all filters
  const clearFilters = () => setActiveFilters([]);

  const tools: Tool[] = [
    // Socratic & Learning-First Tools
    {
      name: "Khanmigo",
      description:
        "A Socratic tutor that guides you through problems in math, science, and humanities without giving away the answer.",
      url: "https://www.khanacademy.org/khan-labs",
      tags: {
        cost: ["Freemium"],
        privacy: ["Privacy Guarded"],
        mode: ["Socratic"],
        interface: ["Chat"],
        use: ["Study Aid"],
      },
      category: "Socratic & Learning-First",
      icon: <GraduationCap className="w-6 h-6" />,
    },
    {
      name: "Wolfram|Alpha",
      description:
        "A computational knowledge engine that provides step-by-step logic for mathematical and scientific queries.",
      url: "https://www.wolframalpha.com/",
      tags: {
        cost: ["Freemium"],
        privacy: ["Privacy Guarded"],
        mode: ["Socratic"],
        skill: ["Advanced"],
        interface: ["Dashboard"],
        use: ["Study Aid"],
      },
      category: "Socratic & Learning-First",
      icon: <GraduationCap className="w-6 h-6" />,
    },
    {
      name: "Socratic by Google",
      description:
        "A mobile-first app that breaks down homework problems into conceptual videos and explanations.",
      url: "https://socratic.org/",
      tags: {
        cost: ["Free"],
        privacy: ["Training Contributor"],
        mode: ["Socratic"],
        interface: ["Mobile"],
        use: ["Study Aid"],
      },
      category: "Socratic & Learning-First",
      icon: <GraduationCap className="w-6 h-6" />,
    },
    // Executive Functioning & Focus
    {
      name: "goblin.tools",
      description:
        "Specifically for neurodivergent students; breaks down overwhelming tasks and adjusts the tone of communications.",
      url: "https://goblin.tools/",
      tags: {
        cost: ["Free"],
        privacy: ["Privacy Guarded"],
        interface: ["Dashboard"],
        use: ["Executive Function", "Organization"],
      },
      category: "Executive Functioning & Focus",
      icon: <Brain className="w-6 h-6" />,
    },
    {
      name: "Tiimo",
      description:
        "A visual daily planner that helps manage 'time blindness' and transitions between classes.",
      url: "https://www.tiimoapp.com/",
      tags: {
        cost: ["Freemium"],
        privacy: ["Privacy Guarded"],
        interface: ["Mobile"],
        use: ["Executive Function", "Organization"],
      },
      category: "Executive Functioning & Focus",
      icon: <Calendar className="w-6 h-6" />,
    },
    {
      name: "Reclaim.ai",
      description:
        "Intelligently schedules your study blocks around your existing classes and habits. Requires some setup with your personal calendar.",
      url: "https://reclaim.ai/",
      tags: {
        cost: ["Freemium"],
        privacy: ["Privacy Guarded"],
        skill: ["Advanced"],
        interface: ["Dashboard"],
        use: ["Executive Function", "Organization"],
      },
      category: "Executive Functioning & Focus",
      icon: <Calendar className="w-6 h-6" />,
    },
    // Research & Organization
    {
      name: "NotebookLM (Google)",
      description:
        "A personal research assistant that only uses your uploaded PDFs/notes to generate answers.",
      url: "https://notebooklm.google.com/",
      tags: {
        cost: ["Free"],
        privacy: ["Training Contributor"],
        interface: ["Chat"],
        use: ["Research", "Study Aid"],
      },
      category: "Research & Organization",
      icon: <Search className="w-6 h-6" />,
    },
    {
      name: "Perplexity AI",
      description:
        "An AI-powered search engine that cites its sources in real-time.",
      url: "https://www.perplexity.ai/",
      tags: {
        cost: ["Freemium"],
        privacy: ["Training Contributor"],
        interface: ["Chat"],
        use: ["Research"],
      },
      category: "Research & Organization",
      icon: <Search className="w-6 h-6" />,
    },
    {
      name: "Consensus",
      description:
        "Searches millions of peer-reviewed papers to find what the scientific community actually agrees on.",
      url: "https://consensus.app/",
      tags: {
        cost: ["Freemium"],
        privacy: ["Privacy Guarded"],
        skill: ["Advanced"],
        interface: ["Dashboard"],
        use: ["Research"],
      },
      category: "Research & Organization",
      icon: <FileText className="w-6 h-6" />,
    },
    {
      name: "ResearchRabbit",
      description:
        "Creates visual 'maps' of academic papers, helping you find related research based on one good source.",
      url: "https://www.researchrabbit.ai/",
      tags: {
        cost: ["Free"],
        privacy: ["Privacy Guarded"],
        skill: ["Advanced"],
        interface: ["Visual Map"],
        use: ["Research"],
      },
      category: "Research & Organization",
      icon: <FileText className="w-6 h-6" />,
    },
    // Accessibility & Support
    {
      name: "Speechify",
      description:
        "High-quality text-to-speech that turns any textbook or PDF into a natural-sounding audiobook.",
      url: "https://speechify.com/",
      tags: {
        cost: ["Freemium"],
        privacy: ["Training Contributor"],
        interface: ["Mobile"],
        use: ["Accessibility"],
      },
      category: "Accessibility & Support",
      icon: <Accessibility className="w-6 h-6" />,
    },
    {
      name: "MagicSchool (Student Room)",
      description:
        "Provides 'Study Buddy' bots that critique your writing and help you practice concepts safely.",
      url: "https://www.magicschool.ai/",
      tags: {
        cost: ["Freemium"],
        privacy: ["Privacy Guarded"],
        mode: ["Socratic"],
        interface: ["Chat"],
        use: ["Study Aid"],
      },
      category: "Accessibility & Support",
      icon: <Lightbulb className="w-6 h-6" />,
    },
    {
      name: "Otter.ai",
      description:
        "Live transcription for lectures that automatically highlights key terms and summaries.",
      url: "https://otter.ai/",
      tags: {
        cost: ["Freemium"],
        privacy: ["Training Contributor"],
        interface: ["Dashboard"],
        use: ["Accessibility", "Organization"],
      },
      category: "Accessibility & Support",
      icon: <Accessibility className="w-6 h-6" />,
    },
    // LLM Tools
    {
      name: "BoodleBox",
      description:
        "Secure campus collaboration platform with AI features. Use different models and learn about prompting within the tool.",
      url: "https://boodlebox.com/",
      tags: {
        cost: ["Student Login"],
        privacy: ["Privacy Guarded"],
        mode: ["Generative"],
        interface: ["Chat"],
        use: ["Writing", "Research", "Study Aid", "Organization"],
      },
      category: "LLM Tools",
      icon: <Zap className="w-6 h-6" />,
    },
    {
      name: "ChatGPT",
      description:
        "OpenAI's conversational AI model for general-purpose text generation and problem-solving.",
      url: "https://chat.openai.com/",
      tags: {
        cost: ["Freemium"],
        privacy: ["Training Contributor"],
        mode: ["Generative"],
        interface: ["Chat"],
        use: ["Writing", "Research", "Study Aid"],
      },
      category: "LLM Tools",
      icon: <Zap className="w-6 h-6" />,
    },
    {
      name: "Claude",
      description:
        "Anthropic's AI assistant known for nuanced understanding and longer context windows.",
      url: "https://claude.ai/",
      tags: {
        cost: ["Freemium"],
        privacy: ["Privacy Guarded"],
        mode: ["Generative"],
        interface: ["Chat"],
        use: ["Writing", "Research", "Study Aid"],
      },
      category: "LLM Tools",
      icon: <Zap className="w-6 h-6" />,
    },
    {
      name: "Gemini",
      description:
        "Google's multimodal AI that can process text, images, and code.",
      url: "https://gemini.google.com/",
      tags: {
        cost: ["Freemium"],
        privacy: ["Training Contributor"],
        mode: ["Generative"],
        interface: ["Chat"],
        use: ["Writing", "Research", "Study Aid"],
      },
      category: "LLM Tools",
      icon: <Zap className="w-6 h-6" />,
    },
    {
      name: "Microsoft Copilot",
      description:
        "Microsoft's AI assistant with enhanced privacy when using your school account.",
      url: "https://copilot.microsoft.com/",
      tags: {
        cost: ["Student Login"],
        privacy: ["Privacy Guarded"],
        mode: ["Generative"],
        interface: ["Chat"],
        use: ["Writing", "Research", "Study Aid"],
      },
      category: "LLM Tools",
      icon: <Zap className="w-6 h-6" />,
    },
  ];

  // Group tools by category
  const categories = [
    "Socratic & Learning-First",
    "Executive Functioning & Focus",
    "Research & Organization",
    "Accessibility & Support",
    "LLM Tools",
  ];

  // Tag color mapping
  const getTagColor = (tag: string): string => {
    // Cost & Access
    if (tag === "Free") return "bg-green-100 text-green-800 border-green-300";
    if (tag === "Freemium") return "bg-blue-100 text-blue-800 border-blue-300";
    if (tag === "Paid")
      return "bg-orange-100 text-orange-800 border-orange-300";
    if (tag === "Student Login")
      return "bg-purple-100 text-purple-800 border-purple-300";

    // Privacy
    if (tag === "Privacy Guarded")
      return "bg-lime-100 text-lime-800 border-lime-400";
    if (tag === "Training Contributor")
      return "bg-yellow-100 text-yellow-800 border-yellow-400";
    if (tag === "Unknown/Varies")
      return "bg-gray-100 text-gray-800 border-gray-300";

    // Learning Mode
    if (tag === "Socratic") return "bg-teal-100 text-teal-800 border-teal-300";
    if (tag === "Generative") return "bg-red-100 text-red-800 border-red-300";

    // Skill Level
    if (tag === "Advanced")
      return "bg-indigo-100 text-indigo-800 border-indigo-300";

    // Default
    return "bg-gray-100 text-gray-700 border-gray-300";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-20">
      {/* Header Section */}
      <section className="relative py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-navy-800 text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: `url("${siteAsset("/images/toolkit-interface.webp")}")`,
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-blue-900/90 to-transparent"></div>

        <div className="container relative z-10">
          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-lime-500 flex items-center justify-center">
                <Wrench className="w-8 h-8 text-navy-900" />
              </div>
              <h1 className="text-5xl font-bold">
                Student Toolkit & Prompting
              </h1>
            </div>
            <p className="text-xl text-gray-200 leading-relaxed">
              Discover AI tools designed for learning, research, and
              accessibility. Learn the RTF+C method for effective prompting.
            </p>
          </div>
        </div>

        {/* Diagonal bottom edge */}
        <div
          className="absolute bottom-0 left-0 right-0 h-16 bg-white"
          style={{ clipPath: "polygon(0 100%, 100% 0, 100% 100%, 0 100%)" }}
        ></div>
      </section>

      <Separator className="my-8" />

      {/* RTF+C Method Section */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-lime-100 mb-4">
                <Lightbulb className="w-8 h-8 text-lime-600" />
              </div>
              <h2 className="text-4xl font-bold text-navy-700 mb-4">
                The RTF+C Method
              </h2>
              <p className="text-xl text-gray-600">
                Transform vague prompts into precise, effective instructions
              </p>
              <div className="mt-6">
                <Button
                  asChild
                  size="lg"
                  className="bg-lime-500 hover:bg-lime-600 text-navy-900"
                >
                  <a
                    href={siteAsset("/downloads/RTF-C-Method-Template.pdf")}
                    download
                  >
                    <FileText className="mr-2 h-5 w-5" />
                    Download PDF Template
                  </a>
                </Button>
              </div>
            </div>

            <div className="grid gap-6 mb-12">
              {/* R - Role */}
              <Card className="border-2 border-lime-300 bg-lime-50/30">
                <CardHeader>
                  <CardTitle className="text-2xl text-navy-700 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-lime-500 text-white flex items-center justify-center font-bold">
                      R
                    </span>
                    Role
                  </CardTitle>
                  <CardDescription className="text-base text-gray-700">
                    Define who you are in this interaction
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-3">
                    Tell the AI who you are and what you're working on. This
                    helps it tailor the response to your level and needs.
                  </p>
                  <div className="bg-white p-4 rounded-lg border-2 border-lime-200">
                    <p className="text-sm text-gray-600 font-semibold mb-1">
                      Example:
                    </p>
                    <p className="text-gray-800">
                      "I'm a community college student in Biology 101 working on
                      a lab report about photosynthesis."
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* T - Task */}
              <Card className="border-2 border-blue-300 bg-blue-50/30">
                <CardHeader>
                  <CardTitle className="text-2xl text-navy-700 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">
                      T
                    </span>
                    Task
                  </CardTitle>
                  <CardDescription className="text-base text-gray-700">
                    State what you need the AI to do
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-3">
                    Be clear about what you want to achieve. Are you
                    brainstorming, understanding a concept, or checking your
                    work?
                  </p>
                  <div className="bg-white p-4 rounded-lg border-2 border-blue-200">
                    <p className="text-sm text-gray-600 font-semibold mb-1">
                      Example:
                    </p>
                    <p className="text-gray-800">
                      "I need help understanding the difference between the
                      light-dependent and light-independent reactions."
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* F - Format */}
              <Card className="border-2 border-purple-300 bg-purple-50/30">
                <CardHeader>
                  <CardTitle className="text-2xl text-navy-700 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-purple-500 text-white flex items-center justify-center font-bold">
                      F
                    </span>
                    Format
                  </CardTitle>
                  <CardDescription className="text-base text-gray-700">
                    Specify how you want the output structured
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-3">
                    Specify how you want the information presented: bullet
                    points, a table, step-by-step explanation, or an analogy.
                  </p>
                  <div className="bg-white p-4 rounded-lg border-2 border-purple-200">
                    <p className="text-sm text-gray-600 font-semibold mb-1">
                      Example:
                    </p>
                    <p className="text-gray-800">
                      "Explain it using a simple analogy, then give me 3 key
                      differences in a table format."
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* C - Context */}
              <Card className="border-2 border-orange-300 bg-orange-50/30">
                <CardHeader>
                  <CardTitle className="text-2xl text-navy-700 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold">
                      C
                    </span>
                    Context
                  </CardTitle>
                  <CardDescription className="text-base text-gray-700">
                    Provide relevant background and constraints
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <p className="text-gray-700 mb-3">
                    Provide background information that helps frame the task.
                    Also include any constraints like length limits, reading
                    level, or what NOT to do.
                  </p>
                  <div className="bg-white p-4 rounded-lg border-2 border-orange-200">
                    <p className="text-sm text-gray-600 font-semibold mb-1">
                      Example:
                    </p>
                    <p className="text-gray-800">
                      "Keep it under 200 words and use language a high school
                      student would understand. Don't write my conclusion for
                      me."
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Before & After Example */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-2 border-red-300 bg-red-50">
                <CardHeader className="bg-red-100">
                  <CardTitle className="text-navy-700 flex items-center gap-2">
                    <XCircle className="w-6 h-6 text-red-600" />
                    Before RTF+C
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <p className="text-gray-800 italic mb-4">
                    "Explain photosynthesis."
                  </p>
                  <p className="text-sm text-gray-600">
                    This vague prompt will likely result in a generic,
                    textbook-style explanation that may be too basic or too
                    advanced for your needs.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-lime-400 bg-lime-50">
                <CardHeader className="bg-lime-100">
                  <CardTitle className="text-navy-700 flex items-center gap-2">
                    <CheckCircle2 className="w-6 h-6 text-lime-600" />
                    After RTF+C
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <p className="text-gray-800 italic mb-4">
                    "I'm a community college student in Biology 101 working on a
                    lab report about photosynthesis. I need help understanding
                    the difference between the light-dependent and
                    light-independent reactions. Explain it using a simple
                    analogy, then give me 3 key differences in a table format.
                    Keep it under 200 words and use language a high school
                    student would understand. Don't write my conclusion for me."
                  </p>
                  <p className="text-sm text-gray-600">
                    This detailed prompt provides context, purpose, format
                    expectations, and clear boundaries—resulting in a much more
                    useful response.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Separator className="my-8" />

      {/* AI Tool Directory */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-navy-700 mb-4">
                AI Tool Directory
              </h2>
              <p className="text-xl text-gray-600">
                Tools organized by purpose with transparent tagging for cost,
                privacy, and learning mode
              </p>
            </div>

            {/* Active Filters Display */}
            {activeFilters.length > 0 && (
              <div className="mb-8 p-6 bg-lime-50 border-2 border-lime-300 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-navy-700 flex items-center gap-2">
                    <Info className="w-5 h-5" />
                    Active Filters ({activeFilters.length})
                  </h3>
                  <Button
                    onClick={clearFilters}
                    variant="outline"
                    size="sm"
                    className="text-navy-700 border-navy-300 hover:bg-navy-100"
                  >
                    Clear All
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeFilters.map(filter => (
                    <Badge
                      key={filter}
                      className={`${getTagColor(filter)} border cursor-pointer hover:opacity-80`}
                      onClick={() => toggleFilter(filter)}
                    >
                      {filter} ×
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {categories.map(category => {
              // Filter tools by category and active filters
              const filteredTools = tools.filter(tool => {
                if (tool.category !== category) return false;
                if (activeFilters.length === 0) return true;

                // Check if tool has any of the active filter tags
                const allTags = [
                  ...tool.tags.cost,
                  ...tool.tags.privacy,
                  ...(tool.tags.mode || []),
                  ...(tool.tags.skill || []),
                  ...tool.tags.interface,
                  ...tool.tags.use,
                ];

                return activeFilters.every(filter => allTags.includes(filter));
              });

              // Don't render category if no tools match
              if (filteredTools.length === 0) return null;

              return (
                <div key={category} className="mb-12">
                  <h3 className="text-2xl font-bold text-navy-700 mb-6 flex items-center gap-3">
                    {category === "Socratic & Learning-First" && (
                      <GraduationCap className="w-7 h-7 text-lime-600" />
                    )}
                    {category === "Executive Functioning & Focus" && (
                      <Brain className="w-7 h-7 text-purple-600" />
                    )}
                    {category === "Research & Organization" && (
                      <Search className="w-7 h-7 text-blue-600" />
                    )}
                    {category === "Accessibility & Support" && (
                      <Accessibility className="w-7 h-7 text-teal-600" />
                    )}
                    {category === "LLM Tools" && (
                      <Zap className="w-7 h-7 text-orange-600" />
                    )}
                    {category}
                  </h3>

                  <div className="grid md:grid-cols-2 gap-6">
                    {filteredTools.map(tool => (
                      <Card
                        key={tool.name}
                        className="border-2 border-gray-200 hover:border-lime-400 transition-all hover:shadow-lg"
                      >
                        <CardHeader>
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-lg bg-navy-100 flex items-center justify-center text-navy-600">
                                {tool.icon}
                              </div>
                              <div>
                                <CardTitle className="text-xl text-navy-700">
                                  {tool.url ? (
                                    <a
                                      href={tool.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="hover:text-lime-600 transition-colors"
                                    >
                                      {tool.name}
                                    </a>
                                  ) : (
                                    tool.name
                                  )}
                                </CardTitle>
                              </div>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-gray-700 mb-4">
                            {tool.description}
                          </p>

                          {/* Tags */}
                          <div className="flex flex-wrap gap-2">
                            {tool.tags.cost.map(tag => (
                              <Badge
                                key={tag}
                                variant="outline"
                                className={`${getTagColor(tag)} border cursor-pointer hover:opacity-70 transition-opacity ${activeFilters.includes(tag) ? "ring-2 ring-navy-500" : ""}`}
                                onClick={() => toggleFilter(tag)}
                              >
                                {tag}
                              </Badge>
                            ))}
                            {tool.tags.privacy.map(tag => (
                              <Badge
                                key={tag}
                                variant="outline"
                                className={`${getTagColor(tag)} border cursor-pointer hover:opacity-70 transition-opacity ${activeFilters.includes(tag) ? "ring-2 ring-navy-500" : ""}`}
                                onClick={() => toggleFilter(tag)}
                              >
                                {tag}
                              </Badge>
                            ))}
                            {tool.tags.mode?.map(tag => (
                              <Badge
                                key={tag}
                                variant="outline"
                                className={`${getTagColor(tag)} border cursor-pointer hover:opacity-70 transition-opacity ${activeFilters.includes(tag) ? "ring-2 ring-navy-500" : ""}`}
                                onClick={() => toggleFilter(tag)}
                              >
                                {tag}
                              </Badge>
                            ))}
                            {tool.tags.skill?.map(tag => (
                              <Badge
                                key={tag}
                                variant="outline"
                                className={`${getTagColor(tag)} border cursor-pointer hover:opacity-70 transition-opacity ${activeFilters.includes(tag) ? "ring-2 ring-navy-500" : ""}`}
                                onClick={() => toggleFilter(tag)}
                              >
                                {tag}
                              </Badge>
                            ))}
                            {tool.tags.interface.map(tag => (
                              <Badge
                                key={tag}
                                variant="outline"
                                className={`${getTagColor(tag)} border cursor-pointer hover:opacity-70 transition-opacity ${activeFilters.includes(tag) ? "ring-2 ring-navy-500" : ""}`}
                                onClick={() => toggleFilter(tag)}
                              >
                                {tag}
                              </Badge>
                            ))}
                            {tool.tags.use.map(tag => (
                              <Badge
                                key={tag}
                                variant="outline"
                                className={`${getTagColor(tag)} border cursor-pointer hover:opacity-70 transition-opacity ${activeFilters.includes(tag) ? "ring-2 ring-navy-500" : ""}`}
                                onClick={() => toggleFilter(tag)}
                              >
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Separator className="my-8" />

      {/* Tagging Legend Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <Info className="w-10 h-10 text-navy-600" />
              <h2 className="text-3xl font-bold text-navy-700">
                Understanding the Tags
              </h2>
            </div>
            <p className="text-lg text-gray-600 mb-8">
              Each tool is labeled with tags to help you make informed decisions
              about cost, privacy, and learning approach.
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Cost & Access */}
              <Card className="border-2 border-gray-200">
                <CardHeader className="bg-gray-50">
                  <CardTitle className="text-navy-700">Cost & Access</CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-3">
                  <div className="flex items-start gap-3">
                    <Badge className="bg-green-100 text-green-800 border-green-300 border">
                      Free
                    </Badge>
                    <p className="text-sm text-gray-700">
                      100% free to use with no hidden costs.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Badge className="bg-blue-100 text-blue-800 border-blue-300 border">
                      Freemium
                    </Badge>
                    <p className="text-sm text-gray-700">
                      Free tier available, but advanced features require a
                      subscription.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Badge className="bg-orange-100 text-orange-800 border-orange-300 border">
                      Paid
                    </Badge>
                    <p className="text-sm text-gray-700">
                      Requires a purchase or subscription to use.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Badge className="bg-purple-100 text-purple-800 border-purple-300 border">
                      Student Login
                    </Badge>
                    <p className="text-sm text-gray-700">
                      Specifically available or enhanced via your institutional
                      credentials.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Data Privacy */}
              <Card className="border-2 border-gray-200">
                <CardHeader className="bg-gray-50">
                  <CardTitle className="text-navy-700">Data Privacy</CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-3">
                  <div className="flex items-start gap-3">
                    <Badge className="bg-lime-100 text-lime-800 border-lime-400 border">
                      Privacy Guarded
                    </Badge>
                    <p className="text-sm text-gray-700">
                      The tool has a clear policy stating it does NOT use your
                      inputs to train its future models.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Badge className="bg-yellow-100 text-yellow-800 border-yellow-400 border">
                      Training Contributor
                    </Badge>
                    <p className="text-sm text-gray-700">
                      By default, your prompts and data are used to "teach" the
                      AI. Avoid putting private info here.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Badge className="bg-gray-100 text-gray-800 border-gray-300 border">
                      Unknown/Varies
                    </Badge>
                    <p className="text-sm text-gray-700">
                      Privacy policy is unclear or changes based on account
                      type.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Learning Mode */}
              <Card className="border-2 border-gray-200">
                <CardHeader className="bg-gray-50">
                  <CardTitle className="text-navy-700">Learning Mode</CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-3">
                  <div className="flex items-start gap-3">
                    <Badge className="bg-teal-100 text-teal-800 border-teal-300 border">
                      Socratic
                    </Badge>
                    <p className="text-sm text-gray-700">
                      Designed to help you learn. It asks questions and explains
                      concepts rather than giving final answers.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Badge className="bg-red-100 text-red-800 border-red-300 border">
                      Generative
                    </Badge>
                    <p className="text-sm text-gray-700">
                      Designed to create content. High utility but requires high
                      academic integrity oversight.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Skill Level & Interface */}
              <Card className="border-2 border-gray-200">
                <CardHeader className="bg-gray-50">
                  <CardTitle className="text-navy-700">
                    Skill Level & Interface
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-3">
                  <div className="flex items-start gap-3">
                    <Badge className="bg-indigo-100 text-indigo-800 border-indigo-300 border">
                      Advanced
                    </Badge>
                    <p className="text-sm text-gray-700">
                      This tool has a steeper learning curve or requires
                      specialized knowledge to use effectively.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Badge className="bg-gray-100 text-gray-700 border-gray-300 border">
                      Chat
                    </Badge>
                    <p className="text-sm text-gray-700">
                      Standard conversation-style interface.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Badge className="bg-gray-100 text-gray-700 border-gray-300 border">
                      Visual Map
                    </Badge>
                    <p className="text-sm text-gray-700">
                      Shows connections between ideas graphically.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Badge className="bg-gray-100 text-gray-700 border-gray-300 border">
                      Dashboard
                    </Badge>
                    <p className="text-sm text-gray-700">
                      Focused on project management and to-do lists.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Badge className="bg-gray-100 text-gray-700 border-gray-300 border">
                      Mobile
                    </Badge>
                    <p className="text-sm text-gray-700">
                      Optimized for mobile devices.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Primary Use */}
              <Card className="border-2 border-gray-200 md:col-span-2">
                <CardHeader className="bg-gray-50">
                  <CardTitle className="text-navy-700">Primary Use</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="flex items-start gap-3">
                      <Badge className="bg-gray-100 text-gray-700 border-gray-300 border">
                        Research
                      </Badge>
                      <p className="text-sm text-gray-700">
                        Finding sources and summarizing data.
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Badge className="bg-gray-100 text-gray-700 border-gray-300 border">
                        Writing
                      </Badge>
                      <p className="text-sm text-gray-700">
                        Drafting, editing, and grammar.
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Badge className="bg-gray-100 text-gray-700 border-gray-300 border">
                        Organization
                      </Badge>
                      <p className="text-sm text-gray-700">
                        Time management and task breakdown.
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Badge className="bg-gray-100 text-gray-700 border-gray-300 border">
                        Study Aid
                      </Badge>
                      <p className="text-sm text-gray-700">
                        Practice quizzes and concept mastery.
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Badge className="bg-gray-100 text-gray-700 border-gray-300 border">
                        Accessibility
                      </Badge>
                      <p className="text-sm text-gray-700">
                        Assistive tech (text-to-speech, simplification).
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Badge className="bg-gray-100 text-gray-700 border-gray-300 border">
                        Executive Function
                      </Badge>
                      <p className="text-sm text-gray-700">
                        Focus, prioritization, and overcoming "stuckness."
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Separator className="my-8" />

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-navy-700 to-navy-600">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <Card className="bg-white border-2 border-navy-700">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4 text-navy-700">
                  Ready to Navigate Academic Integrity?
                </h3>
                <p className="text-gray-700 mb-6">
                  Now that you know which tools to use and how to prompt
                  effectively, learn how to use AI responsibly within your
                  syllabus guidelines.
                </p>
                <Link
                  href="/policy"
                  className="inline-flex items-center gap-2 bg-lime-500 hover:bg-lime-600 text-navy-900 font-semibold px-6 py-3 rounded-lg transition-colors"
                >
                  Explore Policy & Citations
                  <CheckCircle2 className="w-5 h-5" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
