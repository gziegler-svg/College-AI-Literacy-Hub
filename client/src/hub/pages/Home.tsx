import { siteAsset } from "@/lib/sitePaths";
import { Link } from "wouter";
/**
 * Design Philosophy: Swiss Rationalism meets Digital Modernism
 * - Hero section with diagonal composition and Navy/Lime color scheme
 * - Asymmetric layout with intentional visual hierarchy
 * - Interactive CTA buttons with hover states
 */

import { Button } from "@/components/ui/button";

import { ArrowRight, BookOpen, FileSearch } from "lucide-react";
import AILiteracyScale from "@/hub/components/AILiteracyScale";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with background image */}
      <section
        className="relative min-h-[600px] flex items-center justify-center text-white diagonal-bottom"
        style={{
          backgroundImage: `url("${siteAsset("/images/hero-ai-network-clean.webp")}")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay for text readability - stronger opacity for better contrast */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/98 via-blue-900/95 to-slate-900/98"></div>

        <div className="container relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6 leading-tight">
              Become a Master: AI Literacy for the College Student
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 leading-relaxed max-w-3xl">
              Learn how AI works, find the right tools, and uphold academic
              honesty with confidence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-display font-semibold text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                <Link href="/foundations">
                  Start Learning
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-white text-primary hover:bg-white/90 border-2 border-white font-display font-semibold text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                <Link href="/policy">
                  Check My Syllabus
                  <FileSearch className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights Section */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-primary mb-4">
              Everything You Need to Navigate AI in College
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From understanding how AI works to using it responsibly in your
              coursework
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature Card 1 */}
            <Link href="/foundations" className="block">
              <div className="bg-card border-2 border-border rounded-xl p-8 card-lift cursor-pointer">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
                  <BookOpen className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-2xl font-display font-bold text-primary mb-3">
                  AI Foundations
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Understand what LLMs are, how they work, and why they
                  sometimes "hallucinate." Learn the AI fact-checking workflow.
                </p>
                <span className="text-accent font-semibold inline-flex items-center">
                  Explore Foundations
                  <ArrowRight className="ml-2 h-4 w-4" />
                </span>
              </div>
            </Link>

            {/* Feature Card 2 */}
            <Link href="/toolkit" className="block">
              <div className="bg-card border-2 border-border rounded-xl p-8 card-lift cursor-pointer">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
                  <svg
                    className="h-6 w-6 text-accent"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-display font-bold text-primary mb-3">
                  Toolkit & Prompting
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Discover secure AI tools like Copilot and BoodleBox. Master
                  the S.P.E.C. prompting method with before & after examples.
                </p>
                <span className="text-accent font-semibold inline-flex items-center">
                  View Tools
                  <ArrowRight className="ml-2 h-4 w-4" />
                </span>
              </div>
            </Link>

            {/* Feature Card 3 */}
            <Link href="/policy" className="block">
              <div className="bg-card border-2 border-border rounded-xl p-8 card-lift cursor-pointer">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
                  <FileSearch className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-2xl font-display font-bold text-primary mb-3">
                  Policy & Citations
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Use the Syllabus Decoder to understand Red/Yellow/Green zones.
                  Learn proper MLA/APA citation for AI-generated content.
                </p>
                <span className="text-accent font-semibold inline-flex items-center">
                  Decode Your Syllabus
                  <ArrowRight className="ml-2 h-4 w-4" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Nursing section within the College AI Literacy Hub */}
      <section className="py-12 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto rounded-xl border-2 border-accent/50 bg-accent/5 p-8">
            <h2 className="text-2xl font-display font-bold text-primary mb-3">
              Nursing Study Guide
            </h2>
            <p className="text-muted-foreground mb-4">
              Explore nursing-specific AI study resources, prompting examples,
              and responsible-use guidance.
            </p>
            <Link
              href="/nursing"
              className="inline-flex items-center font-semibold text-primary hover:underline"
            >
              Open the Nursing Study Guide
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* AI Literacy Scale Section */}
      <section id="literacy-scale" className="py-20 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-blue-900 mb-4">
              Assess Your AI Literacy
            </h2>
            <p className="text-xl text-slate-700 max-w-2xl mx-auto">
              Take this 10-question self-reflection quiz to discover your
              current AI literacy level and get personalized recommendations.
            </p>
          </div>

          <AILiteracyScale />
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-4xl font-display font-bold mb-6">
            Ready to Build Your AI Skills?
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Start with the foundations, explore the toolkit, or decode your
            syllabus to understand how AI fits into your academic journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-display font-semibold text-lg px-8 py-6"
            >
              <Link href="/foundations">Explore AI Foundations</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-transparent text-primary-foreground border-2 border-primary-foreground hover:bg-primary-foreground/10 font-display font-semibold text-lg px-8 py-6"
            >
              <Link href="/careers">View Career Pathways</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
