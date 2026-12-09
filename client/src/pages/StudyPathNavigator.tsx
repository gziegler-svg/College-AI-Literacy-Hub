import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { ArrowRight, BookOpen, Brain, GraduationCap, Lightbulb, RefreshCw, Sparkles, Target } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import contentData from "../../../content-data.json";

type Answer = "foundation" | "training" | null;

export default function StudyPathNavigator() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>(Array(contentData.studyPathQuestions.length).fill(null));
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (answer: Answer) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answer;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < contentData.studyPathQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleReset = () => {
    setAnswers(Array(contentData.studyPathQuestions.length).fill(null));
    setCurrentQuestion(0);
    setShowResults(false);
  };

  const calculateResult = () => {
    const foundationCount = answers.filter((a) => a === "foundation").length;
    const trainingCount = answers.filter((a) => a === "training").length;
    return foundationCount > trainingCount ? "foundation" : "training";
  };

  const result = calculateResult();

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />

      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-cyan-50 via-blue-50 to-green-50">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Target className="h-4 w-4" />
              Interactive Assessment
            </div>
            <h1 className="text-5xl font-bold">Study Path Navigator</h1>
            <p className="text-xl text-muted-foreground">
              Answer a few questions to discover whether you need Foundation Building or Training, and get personalized tool and prompt recommendations.
            </p>
          </div>
        </div>
      </section>

      {/* Assessment */}
      {!showResults ? (
        <section className="py-16">
          <div className="container max-w-3xl">
            <Card className="border-2">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline">
                    Question {currentQuestion + 1} of {contentData.studyPathQuestions.length}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {Math.round(((currentQuestion + 1) / contentData.studyPathQuestions.length) * 100)}% Complete
                  </span>
                </div>
                <CardTitle className="text-2xl">
                  {contentData.studyPathQuestions[currentQuestion].question}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <RadioGroup
                  value={answers[currentQuestion] || ""}
                  onValueChange={(value) => handleAnswer(value as Answer)}
                >
                  <div className="flex items-start space-x-3 p-4 rounded-lg border-2 hover:border-primary/50 transition-colors cursor-pointer">
                    <RadioGroupItem value="foundation" id="foundation" />
                    <Label htmlFor="foundation" className="flex-1 cursor-pointer">
                      <div className="font-medium">
                        {contentData.studyPathQuestions[currentQuestion].foundationAnswer}
                      </div>
                    </Label>
                  </div>
                  <div className="flex items-start space-x-3 p-4 rounded-lg border-2 hover:border-accent/50 transition-colors cursor-pointer">
                    <RadioGroupItem value="training" id="training" />
                    <Label htmlFor="training" className="flex-1 cursor-pointer">
                      <div className="font-medium">
                        {contentData.studyPathQuestions[currentQuestion].trainingAnswer}
                      </div>
                    </Label>
                  </div>
                </RadioGroup>

                <div className="flex items-center justify-between pt-4">
                  <Button
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={currentQuestion === 0}
                  >
                    Previous
                  </Button>
                  <Button
                    onClick={handleNext}
                    disabled={answers[currentQuestion] === null}
                  >
                    {currentQuestion === contentData.studyPathQuestions.length - 1 ? "See Results" : "Next"}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      ) : (
        <section className="py-16">
          <div className="container max-w-5xl space-y-8">
            {/* Results Header */}
            <Card className="border-2 border-primary">
              <CardHeader className="text-center">
                <CardTitle className="text-3xl mb-2">Your Recommended Study Path</CardTitle>
                <CardDescription className="text-lg">
                  Based on your responses, here's what you should focus on right now
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Foundation Building Result */}
            {result === "foundation" && (
              <>
                <Card className="border-2 border-secondary">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-3 rounded-lg bg-secondary/20">
                        <BookOpen className="h-8 w-8 text-secondary-foreground" />
                      </div>
                      <CardTitle className="text-2xl">Foundation Building</CardTitle>
                    </div>
                    <CardDescription className="text-base">
                      You're in the foundation-building phase. Focus on memorization and deep learning before moving to application and critical thinking.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                        <Brain className="h-5 w-5 text-primary" />
                        Memorization
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        Build your knowledge base by memorizing essential facts, values, and terminology.
                      </p>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Recommended Tools:</h4>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="secondary">Quizlet - Flashcards</Badge>
                          <Badge variant="secondary">Gemini - Mnemonic Generation</Badge>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                        <Lightbulb className="h-5 w-5 text-primary" />
                        Deep Learning
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        Develop comprehensive understanding of complex concepts and mechanisms.
                      </p>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Recommended Tools:</h4>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="secondary">NotebookLM - Audio Learning</Badge>
                          <Badge variant="secondary">Goblin Tools - Task Breakdown</Badge>
                          <Badge variant="secondary">Gemini - Detailed Explanations</Badge>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t">
                      <h4 className="font-semibold mb-3">Next Steps:</h4>
                      <div className="space-y-2">
                        <Link href="/foundation">
                          <Button variant="outline" className="w-full justify-start">
                            <BookOpen className="mr-2 h-4 w-4" />
                            Explore Foundation Building Strategies
                          </Button>
                        </Link>
                        <Link href="/prompt-library">
                          <Button variant="outline" className="w-full justify-start">
                            <Sparkles className="mr-2 h-4 w-4" />
                            Browse Foundation Prompts
                          </Button>
                        </Link>
                        <Link href="/tools">
                          <Button variant="outline" className="w-full justify-start">
                            <Target className="mr-2 h-4 w-4" />
                            View All AI Tools
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}

            {/* Training Result */}
            {result === "training" && (
              <>
                <Card className="border-2 border-accent">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-3 rounded-lg bg-accent/20">
                        <Target className="h-8 w-8 text-accent-foreground" />
                      </div>
                      <CardTitle className="text-2xl">Training Your Brain</CardTitle>
                    </div>
                    <CardDescription className="text-base">
                      You're ready to train your brain! Focus on application and critical thinking to develop expert-level clinical reasoning.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-accent" />
                        Application
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        Apply your knowledge to real clinical scenarios and develop practical skills.
                      </p>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Recommended Tools:</h4>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="secondary">BoodleBox - Multi-Model Scenarios</Badge>
                          <Badge variant="secondary">NotebookLM - Case Analysis</Badge>
                          <Badge variant="secondary">Gemini - Care Plans & Case Studies</Badge>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                        <Brain className="h-5 w-5 text-accent" />
                        Critical Thinking
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        Master prioritization, clinical judgment, and NGN-style reasoning.
                      </p>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Recommended Tools:</h4>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="secondary">BoodleBox - Compare AI Reasoning</Badge>
                          <Badge variant="secondary">NotebookLM - Deep Analysis</Badge>
                          <Badge variant="secondary">Gemini - Socratic Questioning & NGN Practice</Badge>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t">
                      <h4 className="font-semibold mb-3">Next Steps:</h4>
                      <div className="space-y-2">
                        <Link href="/training">
                          <Button variant="outline" className="w-full justify-start">
                            <Target className="mr-2 h-4 w-4" />
                            Explore Training Strategies
                          </Button>
                        </Link>
                        <Link href="/prompt-library">
                          <Button variant="outline" className="w-full justify-start">
                            <Sparkles className="mr-2 h-4 w-4" />
                            Browse Training Prompts
                          </Button>
                        </Link>
                        <Link href="/examples">
                          <Button variant="outline" className="w-full justify-start">
                            <Lightbulb className="mr-2 h-4 w-4" />
                            See Example Conversations
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}

            {/* Reset Button */}
            <div className="text-center">
              <Button variant="outline" onClick={handleReset}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Retake Assessment
              </Button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
