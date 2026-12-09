import { siteAsset } from "@/lib/sitePaths";
import { Link } from "wouter";
/**
 * AI Foundations Page
 * Design Philosophy: Swiss Rationalism meets Digital Modernism
 * - Hierarchical clarity through systematic typography
 * - Functional color coding (Navy Blue primary, Lime Green accents)
 * - Educational content with interactive examples
 */

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import {
  Brain,
  AlertTriangle,
  Search,
  TestTube,
  Eye,
  BookOpen,
  CheckCircle2,
  XCircle,
  Globe,
  Zap,
  Droplets,
  Users,
  Shield,
  Leaf,
} from "lucide-react";

export default function Foundations() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-navy-700 to-navy-600 text-white py-16 overflow-hidden">
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `url("${siteAsset("/images/foundations-brain-chip.webp")}")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/97 via-blue-900/94 to-slate-900/97"></div>
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <Brain className="w-12 h-12 text-lime-400" />
              <h1 className="text-4xl md:text-5xl font-bold">AI Foundations</h1>
            </div>
            <p className="text-xl text-gray-200">
              Understand what LLMs are, how they work, and why they sometimes
              "hallucinate." Learn the AI fact-checking workflow to verify
              information reliability.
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

      {/* What is an LLM Section */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-navy-700 mb-6">
              What is a Large Language Model (LLM)?
            </h2>

            <Card className="mb-8 border-2 border-navy-200">
              <CardContent className="p-8">
                <div className="prose prose-lg max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    A <strong>Large Language Model (LLM)</strong> is an
                    artificial intelligence system trained on massive amounts of
                    text data from books, websites, and other written sources.
                    Think of it as a sophisticated pattern-matching engine that
                    predicts the most likely next word based on the patterns it
                    learned during training.
                  </p>

                  <div className="bg-lime-50 border-l-4 border-lime-500 p-6 my-6">
                    <h3 className="text-xl font-bold text-navy-700 mb-3">
                      Key Concepts
                    </h3>
                    <ul className="space-y-3 text-gray-700">
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-lime-600 mt-1 flex-shrink-0" />
                        <span>
                          <strong>Prediction, Not Understanding:</strong> LLMs
                          don't "know" facts—they predict statistically likely
                          responses based on training data patterns.
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-lime-600 mt-1 flex-shrink-0" />
                        <span>
                          <strong>Training Data Matters:</strong> The quality
                          and recency of training data directly affects output
                          accuracy and potential biases.
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-lime-600 mt-1 flex-shrink-0" />
                        <span>
                          <strong>Probabilistic Output:</strong> AI generates
                          responses based on probability, not truth—it can sound
                          confident even when wrong.
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-lime-600 mt-1 flex-shrink-0" />
                        <span>
                          <strong>Context Window:</strong> LLMs can only
                          "remember" a limited amount of conversation history
                          within a single chat session.
                        </span>
                      </li>
                    </ul>
                  </div>

                  <Alert className="bg-yellow-50 border-yellow-500">
                    <AlertTriangle className="h-5 w-5 text-yellow-600" />
                    <AlertDescription className="text-gray-700">
                      <strong>Critical Insight:</strong> AI is a "probabilistic
                      engine," not a "truth engine." It generates
                      plausible-sounding text, but plausibility does not equal
                      accuracy. Always verify important information.
                    </AlertDescription>
                  </Alert>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Separator className="my-8" />

      {/* Hallucination Showcase Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mb-4">
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
              <h2 className="text-3xl font-bold text-navy-700 mb-4">
                The Hallucination Showcase: When AI Makes It Up
              </h2>
              <p className="text-xl text-gray-600">
                Learn healthy skepticism through real examples of AI errors
              </p>
            </div>

            <Card className="mb-8 border-2 border-navy-200">
              <CardHeader className="bg-navy-50">
                <CardTitle className="text-2xl text-navy-700">
                  What is a Hallucination?
                </CardTitle>
                <CardDescription className="text-gray-700 text-base">
                  In AI, a "hallucination" occurs when the model provides
                  information that is{" "}
                  <strong>
                    factually incorrect but presented with total confidence
                  </strong>
                  . The AI doesn't "know" it's wrong—it simply generated a
                  plausible-sounding response based on patterns.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Example 1: Ghost Citation */}
            <Card className="mb-6 border-l-4 border-red-500">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <CardTitle className="text-xl text-navy-700">
                      Example 1: The "Ghost" Scholarly Citation
                    </CardTitle>
                    <CardDescription>
                      Asking an AI to find a specific academic source
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                    <div className="flex items-start gap-2 mb-2">
                      <XCircle className="w-5 h-5 text-red-600 mt-0.5" />
                      <strong className="text-red-900">The AI Output:</strong>
                    </div>
                    <p className="text-gray-700 ml-7 italic">
                      "Smith, J. (2022). The Impact of Micro-plastics on
                      Freshwater Algae.{" "}
                      <em>Journal of Environmental Science</em>, 14(3),
                      201-215."
                    </p>
                  </div>

                  <div className="bg-gray-100 p-4 rounded-lg">
                    <strong className="text-navy-700">The Reality:</strong>
                    <p className="text-gray-700 mt-2">
                      This article <strong>does not exist</strong>. The AI
                      "hallucinated" a plausible title, author name, journal,
                      volume, and page numbers—all completely fabricated.
                    </p>
                  </div>

                  <Alert className="bg-lime-50 border-lime-500">
                    <CheckCircle2 className="h-5 w-5 text-lime-600" />
                    <AlertDescription className="text-gray-700">
                      <strong>The Lesson:</strong> Always verify citations in
                      your college library database or Google Scholar. If you
                      can't find it in two minutes, it's likely fake.
                    </AlertDescription>
                  </Alert>
                </div>
              </CardContent>
            </Card>

            {/* Example 2: Math Error */}
            <Card className="mb-6 border-l-4 border-red-500">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                    <TestTube className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <CardTitle className="text-xl text-navy-700">
                      Example 2: The "Confident" Math Error
                    </CardTitle>
                    <CardDescription>
                      Solving a multi-step word problem
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                    <div className="flex items-start gap-2 mb-2">
                      <XCircle className="w-5 h-5 text-red-600 mt-0.5" />
                      <strong className="text-red-900">The AI Output:</strong>
                    </div>
                    <p className="text-gray-700 ml-7">
                      A perfectly formatted solution with clear steps ending in:{" "}
                      <em>"The volume is 450 cubic centimeters."</em>
                    </p>
                  </div>

                  <div className="bg-gray-100 p-4 rounded-lg">
                    <strong className="text-navy-700">The Reality:</strong>
                    <p className="text-gray-700 mt-2">
                      The AI missed a <strong>unit conversion in Step 2</strong>
                      , making the final answer completely wrong despite the
                      professional formatting.
                    </p>
                  </div>

                  <Alert className="bg-lime-50 border-lime-500">
                    <CheckCircle2 className="h-5 w-5 text-lime-600" />
                    <AlertDescription className="text-gray-700">
                      <strong>The Lesson:</strong> AI can't "see" logic errors.
                      Always do a "sanity check"—does the answer make sense
                      given the problem? Work through the steps yourself.
                    </AlertDescription>
                  </Alert>
                </div>
              </CardContent>
            </Card>

            {/* Example 3: Historical Revision */}
            <Card className="mb-6 border-l-4 border-red-500">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                    <Eye className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <CardTitle className="text-xl text-navy-700">
                      Example 3: The "Historical Revision"
                    </CardTitle>
                    <CardDescription>
                      Asking about a specific local historical event
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                    <div className="flex items-start gap-2 mb-2">
                      <XCircle className="w-5 h-5 text-red-600 mt-0.5" />
                      <strong className="text-red-900">The AI Output:</strong>
                    </div>
                    <p className="text-gray-700 ml-7 italic">
                      "Your college library was founded in 1954 by Dr. Sarah
                      Jenkins."
                    </p>
                  </div>

                  <div className="bg-gray-100 p-4 rounded-lg">
                    <strong className="text-navy-700">The Reality:</strong>
                    <p className="text-gray-700 mt-2">
                      The library was founded in <strong>1968</strong>, and{" "}
                      <strong>Dr. Sarah Jenkins never existed</strong>. The AI
                      fabricated both the date and the person.
                    </p>
                  </div>

                  <Alert className="bg-lime-50 border-lime-500">
                    <CheckCircle2 className="h-5 w-5 text-lime-600" />
                    <AlertDescription className="text-gray-700">
                      <strong>The Lesson:</strong> AI training data is weakest
                      on local, niche, or recent topics. Always verify local
                      history, campus-specific information, and current events
                      with authoritative sources.
                    </AlertDescription>
                  </Alert>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Separator className="my-8" />

      {/* AI Fact-Checking Workflow Section */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-lime-100 mb-4">
                <Search className="w-8 h-8 text-lime-600" />
              </div>
              <h2 className="text-3xl font-bold text-navy-700 mb-4">
                The AI Fact-Checking Workflow
              </h2>
              <p className="text-xl text-gray-600">
                Follow these 3 steps before using any AI output in your work
              </p>
            </div>

            <Alert className="mb-8 bg-yellow-50 border-yellow-500">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
              <AlertDescription className="text-gray-700 text-base">
                <strong>The Golden Rule of Verification:</strong> If you can't
                find it in a real book or a verified website, you cannot use it
                in your paper. You are 100% responsible for every "fact" you
                turn in, regardless of whether an AI suggested it.
              </AlertDescription>
            </Alert>

            {/* Step 1 */}
            <Card className="mb-6 border-2 border-lime-500">
              <CardHeader className="bg-lime-50">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-lime-500 text-white flex items-center justify-center flex-shrink-0 text-xl font-bold">
                    1
                  </div>
                  <div>
                    <CardTitle className="text-2xl text-navy-700">
                      Step 1: The "Source Search"
                    </CardTitle>
                    <CardDescription className="text-gray-700 text-base mt-2">
                      Verify facts, statistics, and citations in authoritative
                      databases
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-gray-700 mb-4">
                  If the AI provides a fact, statistic, or citation, search for
                  it directly in your <strong>college library database</strong>{" "}
                  or a reputable search engine (Google Scholar, .gov, .edu
                  sites).
                </p>
                <Alert className="bg-red-50 border-red-500">
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                  <AlertDescription className="text-gray-700">
                    <strong>Red Flag:</strong> If you can't find the specific
                    title or author after two minutes of searching, the AI
                    likely made it up.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>

            {/* Step 2 */}
            <Card className="mb-6 border-2 border-lime-500">
              <CardHeader className="bg-lime-50">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-lime-500 text-white flex items-center justify-center flex-shrink-0 text-xl font-bold">
                    2
                  </div>
                  <div>
                    <CardTitle className="text-2xl text-navy-700">
                      Step 2: The "Logic Stress Test"
                    </CardTitle>
                    <CardDescription className="text-gray-700 text-base mt-2">
                      Read the AI's output critically and check for logical
                      consistency
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-gray-700 mb-4">
                  Read the AI's output critically and ask yourself:
                </p>
                <ul className="space-y-3 mb-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-lime-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">
                      Does the math add up? Check calculations manually.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-lime-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">
                      Does the conclusion follow the evidence provided?
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-lime-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">
                      If you ask: "Wait, can you double-check that third step?
                      It seems off," does it immediately apologize and change
                      its answer?
                    </span>
                  </li>
                </ul>
                <Alert className="bg-navy-50 border-navy-500">
                  <AlertDescription className="text-gray-700">
                    <strong>Pro Tip:</strong> If the AI quickly "apologizes" and
                    changes its answer when challenged, that's a sign the
                    original response was unreliable.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>

            {/* Step 3 */}
            <Card className="mb-6 border-2 border-lime-500">
              <CardHeader className="bg-lime-50">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-lime-500 text-white flex items-center justify-center flex-shrink-0 text-xl font-bold">
                    3
                  </div>
                  <div>
                    <CardTitle className="text-2xl text-navy-700">
                      Step 3: The "Lateral Verification"
                    </CardTitle>
                    <CardDescription className="text-gray-700 text-base mt-2">
                      Cross-check information using multiple AI tools or sources
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-gray-700 mb-4">
                  Open a new, separate chat window or use a{" "}
                  <strong>different tool</strong> (like Perplexity or Copilot)
                  and ask the same question.
                </p>
                <Alert className="bg-red-50 border-red-500">
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                  <AlertDescription className="text-gray-700">
                    <strong>Critical Rule:</strong> If two different AI models
                    give you conflicting "facts," you must assume{" "}
                    <strong>both are wrong</strong> until you verify with a
                    human-authored source.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Separator className="my-8" />

      {/* AI is NOT a Search Engine Section */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <Globe className="w-10 h-10 text-navy-600" />
              <h2 className="text-3xl font-bold text-navy-700">
                AI is NOT a Search Engine
              </h2>
            </div>
            <p className="text-xl text-gray-600 mb-8">
              Many students treat AI like "Super Google," but they function very
              differently.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full border-2 border-navy-200 rounded-lg overflow-hidden">
                <thead className="bg-navy-700 text-white">
                  <tr>
                    <th className="p-4 text-left font-bold">Feature</th>
                    <th className="p-4 text-left font-bold">
                      Search Engine (Google)
                    </th>
                    <th className="p-4 text-left font-bold">
                      Generative AI (ChatGPT/Claude)
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  <tr className="border-b border-gray-200">
                    <td className="p-4 font-semibold text-navy-700">Goal</td>
                    <td className="p-4 text-gray-700">
                      Finds existing information on the web.
                    </td>
                    <td className="p-4 text-gray-700">
                      Generates new text based on patterns.
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="p-4 font-semibold text-navy-700">
                      Accuracy
                    </td>
                    <td className="p-4 text-gray-700">
                      Directs you to a source; you judge the source.
                    </td>
                    <td className="p-4 text-gray-700">
                      Creates an answer; it may invent facts (hallucinations).
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-4 font-semibold text-navy-700">Context</td>
                    <td className="p-4 text-gray-700">
                      Single-search queries.
                    </td>
                    <td className="p-4 text-gray-700">
                      "Remembers" the conversation flow.
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="p-4 font-semibold text-navy-700">
                      Best For
                    </td>
                    <td className="p-4 text-gray-700">
                      Fact-checking, finding URLs, current events.
                    </td>
                    <td className="p-4 text-gray-700">
                      Brainstorming, summarizing, explaining concepts.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <Separator className="my-8" />

      {/* The Anatomy of an LLM Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <Brain className="w-10 h-10 text-navy-600" />
              <h2 className="text-3xl font-bold text-navy-700">
                The Anatomy of an LLM: How it "Thinks"
              </h2>
            </div>
            <p className="text-xl text-gray-600 mb-8">
              AI doesn't have a "brain"; it has a Neural Network.
            </p>

            <div className="grid gap-6">
              <Card className="border-2 border-lime-200 bg-lime-50/50">
                <CardHeader>
                  <CardTitle className="text-navy-700 flex items-center gap-2">
                    <BookOpen className="w-6 h-6 text-lime-600" />
                    Training Data
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    AI has "read" billions of pages of internet text, books, and
                    code. It learns the relationship between words.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-blue-200 bg-blue-50/50">
                <CardHeader>
                  <CardTitle className="text-navy-700 flex items-center gap-2">
                    <TestTube className="w-6 h-6 text-blue-600" />
                    Probability
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    When you ask a question, the AI is essentially playing a
                    high-speed game of "Predict the Next Word."
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-purple-200 bg-purple-50/50">
                <CardHeader>
                  <CardTitle className="text-navy-700 flex items-center gap-2">
                    <Zap className="w-6 h-6 text-purple-600" />
                    The Token
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    AI breaks words into chunks called "tokens." It doesn't see
                    "Apple"; it sees a mathematical representation of that
                    concept.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Separator className="my-8" />

      {/* Ethics & Bias Section */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <Users className="w-10 h-10 text-navy-600" />
              <h2 className="text-3xl font-bold text-navy-700">
                Ethics & Bias: The Mirror Effect
              </h2>
            </div>
            <p className="text-xl text-gray-600 mb-8">
              AI models are mirrors of the data they were fed. Because much of
              the internet is Western-centric and contains human prejudices, AI
              can:
            </p>

            <div className="space-y-6">
              <Alert className="bg-red-50 border-red-300">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                <AlertDescription className="text-gray-700">
                  <strong className="text-red-700">Stereotype:</strong> It may
                  default to certain gender or racial roles in its stories or
                  code.
                </AlertDescription>
              </Alert>

              <Alert className="bg-orange-50 border-orange-300">
                <AlertTriangle className="h-5 w-5 text-orange-600" />
                <AlertDescription className="text-gray-700">
                  <strong className="text-orange-700">Exclude:</strong> It may
                  not have enough data on non-Western cultures, languages, or
                  local institutional history.
                </AlertDescription>
              </Alert>

              <Card className="border-2 border-lime-300 bg-lime-50">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-navy-700 mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-6 h-6 text-lime-600" />
                    Your Role
                  </h3>
                  <p className="text-gray-700">
                    As a student, your job is to be the{" "}
                    <strong>Critical Editor</strong>. Never take an AI's
                    perspective as the "neutral" truth.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Separator className="my-8" />

      {/* Digital Footprint Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-10 h-10 text-navy-600" />
              <h2 className="text-3xl font-bold text-navy-700">
                Digital Footprint: Privacy & Your Data
              </h2>
            </div>
            <p className="text-xl text-gray-600 mb-8">
              When you use a "Free" AI tool, your data is often the payment.
            </p>

            <div className="space-y-6">
              <Card className="border-2 border-yellow-300 bg-yellow-50">
                <CardHeader>
                  <CardTitle className="text-navy-700 flex items-center gap-2">
                    <AlertTriangle className="w-6 h-6 text-yellow-600" />
                    The Training Loop
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    In most free versions, the prompts you type (and the essays
                    you paste) can be used to train the next version of the
                    model.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-red-300 bg-red-50">
                <CardHeader>
                  <CardTitle className="text-navy-700 flex items-center gap-2">
                    <XCircle className="w-6 h-6 text-red-600" />
                    Confidentiality
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    Never paste personal ID numbers, unpublished research, or
                    private emails into a public AI.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-lime-300 bg-lime-50">
                <CardHeader>
                  <CardTitle className="text-navy-700 flex items-center gap-2">
                    <CheckCircle2 className="w-6 h-6 text-lime-600" />
                    Pro Tip
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    Use{" "}
                    <strong>Microsoft Copilot with your school account</strong>{" "}
                    whenever possible; it typically offers higher data
                    protection than personal accounts.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Separator className="my-8" />

      {/* AI Jargon Buster Section */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <BookOpen className="w-10 h-10 text-navy-600" />
              <h2 className="text-3xl font-bold text-navy-700">
                AI Jargon Buster (The Mini-Glossary)
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-2 border-navy-200">
                <CardHeader>
                  <CardTitle className="text-navy-700">Generative AI</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    AI that can create new content (text, images, audio).
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-navy-200">
                <CardHeader>
                  <CardTitle className="text-navy-700">Prompt</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    The instruction or question you give the AI.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-navy-200">
                <CardHeader>
                  <CardTitle className="text-navy-700">Hallucination</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    When AI confidently provides false information.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-navy-200">
                <CardHeader>
                  <CardTitle className="text-navy-700">Parameter</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    The "adjustable knobs" in an AI model that determine its
                    complexity.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-navy-200">
                <CardHeader>
                  <CardTitle className="text-navy-700">Multimodal</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    AI that can process more than one type of data (e.g., text
                    AND images).
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Separator className="my-8" />

      {/* Environmental Cost Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <Leaf className="w-10 h-10 text-green-600" />
              <h2 className="text-3xl font-bold text-navy-700">
                The Environmental Cost of AI
              </h2>
            </div>
            <p className="text-xl text-gray-600 mb-8">
              AI is "virtual," but its physical footprint is massive.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <Card className="border-2 border-yellow-300 bg-yellow-50">
                <CardHeader>
                  <CardTitle className="text-navy-700 flex items-center gap-2">
                    <Zap className="w-6 h-6 text-yellow-600" />
                    Energy Consumption
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    Running a single AI query can use{" "}
                    <strong>10x more electricity</strong> than a standard Google
                    search.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-blue-300 bg-blue-50">
                <CardHeader>
                  <CardTitle className="text-navy-700 flex items-center gap-2">
                    <Droplets className="w-6 h-6 text-blue-600" />
                    Water Usage
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    Data centers require{" "}
                    <strong>millions of gallons of water</strong> to cool the
                    servers that process AI requests.
                  </p>
                </CardContent>
              </Card>
            </div>

            <Alert className="bg-green-50 border-green-400">
              <Leaf className="h-5 w-5 text-green-600" />
              <AlertDescription className="text-gray-700">
                <strong className="text-green-700">The Takeaway:</strong> Being
                AI-literate also means being an intentional user. Only use AI
                when it adds real value to your learning process.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </section>

      <Separator className="my-8" />

      {/* AI for Accessibility Section */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <Users className="w-10 h-10 text-navy-600" />
              <h2 className="text-3xl font-bold text-navy-700">
                AI for Accessibility: Leveling the Playing Field
              </h2>
            </div>
            <p className="text-xl text-gray-600 mb-8">
              For many students, AI is a life-changing assistive technology.
            </p>

            <div className="space-y-6">
              <Card className="border-2 border-blue-300 bg-blue-50">
                <CardHeader>
                  <CardTitle className="text-navy-700 flex items-center gap-2">
                    <Brain className="w-6 h-6 text-blue-600" />
                    Learning Differences
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    AI can summarize complex academic texts into "Plain English"
                    for students with dyslexia or cognitive processing
                    differences.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-purple-300 bg-purple-50">
                <CardHeader>
                  <CardTitle className="text-navy-700 flex items-center gap-2">
                    <Eye className="w-6 h-6 text-purple-600" />
                    Visual/Hearing Aids
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    Multimodal AI can describe images for the visually impaired
                    or provide high-accuracy live transcription for the hearing
                    impaired.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-lime-300 bg-lime-50">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-navy-700 mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-6 h-6 text-lime-600" />
                    The Goal
                  </h3>
                  <p className="text-gray-700">
                    AI should be used to{" "}
                    <strong>remove barriers to learning</strong>, not to bypass
                    the learning itself.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Separator className="my-8" />

      {/* Call to Action Section */}
      <section className="py-16 bg-gradient-to-r from-navy-700 to-navy-600">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <Card className="bg-white border-2 border-navy-700">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4 text-navy-700">
                  Ready to Put This Into Practice?
                </h3>
                <p className="text-gray-700 mb-6">
                  Now that you understand how AI works and its limitations,
                  explore our toolkit to find secure AI tools and learn
                  effective prompting techniques.
                </p>
                <Link
                  href="/toolkit"
                  className="inline-flex items-center gap-2 bg-lime-500 hover:bg-lime-600 text-navy-900 font-semibold px-6 py-3 rounded-lg transition-colors"
                >
                  Explore the Toolkit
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
