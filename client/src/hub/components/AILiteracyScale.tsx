/**
 * AI Literacy Scale Component
 * Design Philosophy: Swiss Rationalism meets Digital Modernism
 * - Hierarchical clarity through systematic typography
 * - Functional color coding (Navy Blue primary, Lime Green accents)
 * - Progressive disclosure (one question at a time)
 */

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, ArrowRight, RotateCcw, Sparkles } from "lucide-react";

interface Question {
  id: number;
  question: string;
  options: {
    value: string;
    label: string;
    points: number;
  }[];
}

const questions: Question[] = [
  {
    id: 1,
    question:
      "How would you describe your current use of AI (like ChatGPT or Copilot)?",
    options: [
      {
        value: "a",
        label: "I haven't used it or only tried it once.",
        points: 1,
      },
      {
        value: "b",
        label: "I use it once or twice a week for minor tasks.",
        points: 2,
      },
      {
        value: "c",
        label: "I use it almost daily for school, work, or personal projects.",
        points: 3,
      },
    ],
  },
  {
    id: 2,
    question: "When AI gives you a fact or a citation, what do you usually do?",
    options: [
      {
        value: "a",
        label: "I assume it's true because it's a computer.",
        points: 1,
      },
      {
        value: "b",
        label: 'I try to Google it if it sounds a bit "off."',
        points: 2,
      },
      {
        value: "c",
        label:
          "I never trust AI facts; I always verify with a primary, reliable source.",
        points: 3,
      },
    ],
  },
  {
    id: 3,
    question: 'How much do you know about how AI actually "thinks"?',
    options: [
      { value: "a", label: "No idea; it's like magic to me.", points: 1 },
      {
        value: "b",
        label: "I know it predicts words based on patterns.",
        points: 2,
      },
      {
        value: "c",
        label:
          "I understand how things like Large Language Models (LLMs) and training data work.",
        points: 3,
      },
    ],
  },
  {
    id: 4,
    question: "Have you ever checked your course syllabus for an AI policy?",
    options: [
      {
        value: "a",
        label: "No, I didn't know professors had specific policies for it.",
        points: 1,
      },
      {
        value: "b",
        label: "I've seen them, but I find the language confusing.",
        points: 2,
      },
      {
        value: "c",
        label: "Yes, I check the policy for every assignment before starting.",
        points: 3,
      },
    ],
  },
  {
    id: 5,
    question:
      "When you use AI to help with an assignment, how much of the work is yours?",
    options: [
      {
        value: "a",
        label: "I don't use it for assignments at all.",
        points: 1,
      },
      {
        value: "b",
        label: "I use it to rewrite my own sentences or give me ideas.",
        points: 2,
      },
      {
        value: "c",
        label:
          "I use it for outlining and structure, but write 100% of the final text myself.",
        points: 3,
      },
    ],
  },
  {
    id: 6,
    question: 'Are you concerned about AI "hallucinations"?',
    options: [
      { value: "a", label: "What is a hallucination?", points: 1 },
      {
        value: "b",
        label: "I've heard of them but don't think they happen to me.",
        points: 2,
      },
      {
        value: "c",
        label: 'I am very aware and check my AI outputs for "made-up" info.',
        points: 3,
      },
    ],
  },
  {
    id: 7,
    question:
      "How do you feel about the privacy of the data you put into an AI?",
    options: [
      { value: "a", label: "I don't really think about it.", points: 1 },
      {
        value: "b",
        label: "I'm a little nervous but use it anyway.",
        points: 2,
      },
      {
        value: "c",
        label: "I never put personal or private info into an AI.",
        points: 3,
      },
    ],
  },
  {
    id: 8,
    question:
      'If a professor asks you to "disclose" AI use, do you know how to do that?',
    options: [
      { value: "a", label: "No, I wouldn't know where to start.", points: 1 },
      {
        value: "b",
        label: "I'd probably just add a small note at the end.",
        points: 2,
      },
      {
        value: "c",
        label:
          "I know how to write an AI usage statement or cite it in MLA/APA.",
        points: 3,
      },
    ],
  },
  {
    id: 9,
    question: "Which AI tool do you think is the best for school-related work?",
    options: [
      { value: "a", label: "I'm not sure.", points: 1 },
      { value: "b", label: "Whichever one is free and fast.", points: 2 },
      { value: "c", label: "Microsoft Copilot or BoodleBox.", points: 3 },
    ],
  },
  {
    id: 10,
    question: "What is your main goal for using AI in college?",
    options: [
      {
        value: "a",
        label: "To save time and get through assignments faster.",
        points: 1,
      },
      {
        value: "b",
        label: "To help me understand difficult concepts I'm stuck on.",
        points: 2,
      },
      {
        value: "c",
        label:
          'To act as a "collaborator" that helps me improve my own critical thinking.',
        points: 3,
      },
    ],
  },
];

interface UserProfile {
  title: string;
  range: string;
  description: string;
  color: string;
}

const getProfile = (score: number): UserProfile => {
  if (score >= 10 && score <= 16) {
    return {
      title: "The AI Skeptic/Novice",
      range: "10-16 Points",
      description:
        'You are cautious and prefer traditional methods. This site will help you find "safe entry points" to experiment with AI tools in a controlled, academic-integrity-focused way.',
      color: "text-red-600",
    };
  } else if (score >= 17 && score <= 24) {
    return {
      title: "The AI Explorer",
      range: "17-24 Points",
      description:
        "You use AI occasionally but aren't always sure about the ethics or the \"how-to.\" You're in the right place to sharpen those skills and learn best practices for academic use!",
      color: "text-yellow-600",
    };
  } else {
    return {
      title: "The AI Architect",
      range: "25-30 Points",
      description:
        'You are a frequent user who understands the tech. Focus on our "Syllabus Decoder" and "Citation Hub" to ensure your high-level use stays within college policy and academic integrity standards.',
      color: "text-lime-600",
    };
  }
};

export default function AILiteracyScale() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: number }>({});
  const [selectedOption, setSelectedOption] = useState<string>("");
  const [showResults, setShowResults] = useState(false);

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const totalScore = Object.values(answers).reduce(
    (sum, points) => sum + points,
    0
  );
  const profile = getProfile(totalScore);

  const handleAnswer = () => {
    const question = questions[currentQuestion];
    const option = question.options.find(opt => opt.value === selectedOption);

    if (option) {
      setAnswers({ ...answers, [question.id]: option.points });
      setSelectedOption("");

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setShowResults(true);
      }
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setSelectedOption("");
    setShowResults(false);
  };

  if (showResults) {
    return (
      <Card className="w-full max-w-3xl mx-auto border-2 border-navy-700 shadow-xl">
        <CardHeader className="bg-gradient-to-r from-navy-700 to-navy-600 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-8 h-8 text-lime-400" />
            <CardTitle className="text-3xl font-bold">
              Your AI Literacy Profile
            </CardTitle>
          </div>
          <CardDescription className="text-gray-200">
            Based on your responses, here's your personalized profile
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-lime-100 border-4 border-lime-500 mb-4">
              <span className="text-4xl font-bold text-navy-700">
                {totalScore}
              </span>
            </div>
            <p className="text-sm text-gray-600">Total Score out of 30</p>
          </div>

          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-6 border-l-4 border-lime-500 mb-6">
            <h3 className={`text-2xl font-bold mb-2 ${profile.color}`}>
              {profile.title}
            </h3>
            <p className="text-sm text-gray-600 mb-3 font-semibold">
              {profile.range}
            </p>
            <p className="text-gray-700 leading-relaxed">
              {profile.description}
            </p>
          </div>

          <div className="bg-navy-50 rounded-lg p-6 mb-6">
            <h4 className="font-bold text-navy-700 mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-lime-600" />
              Recommended Next Steps
            </h4>
            <ul className="space-y-2 text-sm text-gray-700">
              {totalScore <= 16 && (
                <>
                  <li className="flex items-start gap-2">
                    <span className="text-lime-600 mt-1">•</span>
                    <span>
                      Start with the <strong>AI Foundations</strong> page to
                      understand how LLMs work
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lime-600 mt-1">•</span>
                    <span>
                      Explore the <strong>Student Toolkit</strong> to find
                      secure, campus-approved AI tools
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lime-600 mt-1">•</span>
                    <span>
                      Review the <strong>Syllabus Decoder</strong> to understand
                      what's allowed in your courses
                    </span>
                  </li>
                </>
              )}
              {totalScore >= 17 && totalScore <= 24 && (
                <>
                  <li className="flex items-start gap-2">
                    <span className="text-lime-600 mt-1">•</span>
                    <span>
                      Master the <strong>S.P.E.C. Prompting Method</strong> for
                      more effective AI interactions
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lime-600 mt-1">•</span>
                    <span>
                      Learn the <strong>AI Fact-Checking Workflow</strong> to
                      verify information reliability
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lime-600 mt-1">•</span>
                    <span>
                      Study the <strong>Citation Cheat Sheet</strong> to
                      properly cite AI-generated content
                    </span>
                  </li>
                </>
              )}
              {totalScore >= 25 && (
                <>
                  <li className="flex items-start gap-2">
                    <span className="text-lime-600 mt-1">•</span>
                    <span>
                      Use the <strong>Syllabus Decoder</strong> for every
                      assignment to stay policy-compliant
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lime-600 mt-1">•</span>
                    <span>
                      Review <strong>MLA/APA citation formats</strong> for
                      AI-generated content
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lime-600 mt-1">•</span>
                    <span>
                      Explore <strong>Career Pathways</strong> to see how AI
                      applies to your field
                    </span>
                  </li>
                </>
              )}
            </ul>
          </div>

          <div className="flex gap-4">
            <Button
              onClick={handleRestart}
              variant="outline"
              className="flex-1 border-navy-600 text-navy-700 hover:bg-navy-50"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Retake Quiz
            </Button>
            <Button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex-1 bg-lime-500 hover:bg-lime-600 text-navy-900"
            >
              Explore Resources
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  const question = questions[currentQuestion];

  return (
    <Card className="w-full max-w-3xl mx-auto border-2 border-blue-200 shadow-xl">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-slate-50">
        <div className="flex items-center justify-between mb-2">
          <CardTitle className="text-2xl font-bold text-blue-900">
            AI Literacy Scale
          </CardTitle>
          <span className="text-sm font-medium bg-lime-500 text-slate-900 px-3 py-1 rounded-full">
            Question {currentQuestion + 1} of {questions.length}
          </span>
        </div>
        <CardDescription className="text-slate-700">
          Self-reflection quiz to assess your AI literacy level
        </CardDescription>
        <div className="mt-4">
          <Progress value={progress} className="h-2 bg-slate-200" />
        </div>
      </CardHeader>
      <CardContent className="p-8 bg-white">
        <h3 className="text-xl font-semibold text-gray-900 mb-6 leading-relaxed">
          {question.question}
        </h3>

        <RadioGroup value={selectedOption} onValueChange={setSelectedOption}>
          <div className="space-y-4">
            {question.options.map(option => (
              <div
                key={option.value}
                className={`flex items-start space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer ${
                  selectedOption === option.value
                    ? "border-lime-500 bg-lime-50"
                    : "border-gray-200 hover:border-navy-300 hover:bg-gray-50"
                }`}
                onClick={() => setSelectedOption(option.value)}
              >
                <RadioGroupItem
                  value={option.value}
                  id={`q${question.id}-${option.value}`}
                  className="mt-1"
                />
                <Label
                  htmlFor={`q${question.id}-${option.value}`}
                  className="flex-1 cursor-pointer text-gray-900 leading-relaxed font-medium"
                >
                  {option.label}
                </Label>
              </div>
            ))}
          </div>
        </RadioGroup>

        <div className="mt-8 flex justify-between items-center">
          <Button
            onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
            variant="outline"
            disabled={currentQuestion === 0}
            className="border-navy-600 text-navy-700 hover:bg-navy-50"
          >
            Previous
          </Button>
          <Button
            onClick={handleAnswer}
            disabled={!selectedOption}
            className="bg-lime-500 hover:bg-lime-600 text-navy-900 font-semibold"
          >
            {currentQuestion === questions.length - 1
              ? "See Results"
              : "Next Question"}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
