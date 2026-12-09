/**
 * Design Philosophy: Swiss Rationalism meets Digital Modernism
 * - Interactive decision tool with Red/Yellow/Green color coding
 * - Progressive disclosure: permission level → task type → guidance
 * - Clear visual hierarchy using functional color system
 */

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  AlertCircle,
  CheckCircle2,
  XCircle,
  AlertTriangle,
} from "lucide-react";

type PermissionLevel = "red" | "yellow" | "green" | null;
type TaskType = "writing" | "research" | "math" | "creative" | "other" | null;

interface Guidance {
  allowed: string[];
  notAllowed: string[];
}

const guidanceMatrix: Record<string, Record<string, Guidance>> = {
  red: {
    writing: {
      allowed: [
        "Traditional brainstorming (pen/paper)",
        "Talking to a tutor",
        "Using the Library",
      ],
      notAllowed: [
        "Any prompt that generates text, outlines, or 'polishing' of your grammar via AI",
      ],
    },
    research: {
      allowed: ["Using Library databases", "Google Scholar", "Physical books"],
      notAllowed: [
        "Using AI to summarize articles or find sources (AI often fakes citations)",
      ],
    },
    math: {
      allowed: [
        "Using a standard calculator",
        "Textbook examples",
        "Office hours",
      ],
      notAllowed: [
        "Pasting code or equations into an AI to get the solution or 'fix' an error",
      ],
    },
    creative: {
      allowed: ["Using your own sketches", "Photos", "Licensed stock assets"],
      notAllowed: [
        "Generating 'inspiration' images or using AI to create color palettes/textures",
      ],
    },
    other: {
      allowed: ["Traditional study methods", "Campus resources"],
      notAllowed: ["Any use of AI tools for any part of the process"],
    },
  },
  yellow: {
    writing: {
      allowed: [
        "Generating a list of topics",
        "Creating a skeleton outline",
        "Finding synonyms",
      ],
      notAllowed: [
        "Generating full sentences",
        "'Fixing' your entire essay's flow",
        "Paraphrasing",
      ],
    },
    research: {
      allowed: [
        "Asking for 'General overviews' of a topic to help you start your search",
      ],
      notAllowed: [
        "Copying AI summaries into your paper",
        "Using AI-generated bibliographies",
      ],
    },
    math: {
      allowed: [
        "Asking for a 'Step-by-step' explanation of a similar (but different) problem",
      ],
      notAllowed: [
        "Solving the exact assignment problem",
        "Generating the final code script",
      ],
    },
    creative: {
      allowed: [
        "Generating 'Mood boards'",
        "Experimenting with AI for initial concept ideas",
      ],
      notAllowed: [
        "Using AI-generated elements in the final submission without heavy modification",
      ],
    },
    other: {
      allowed: [
        "Using AI for time management",
        "Scheduling",
        "Explaining a confusing concept",
      ],
      notAllowed: [
        "Using AI to produce any part of the final 'deliverable' you turn in",
      ],
    },
  },
  green: {
    writing: {
      allowed: [
        "Full drafting and editing",
        "Must include an 'AI Usage Statement'",
      ],
      notAllowed: [
        "Passing off 100% AI work as your own without a citation or disclosure",
      ],
    },
    research: {
      allowed: [
        "Using AI for deep summaries",
        "Source synthesis",
        "Data organization",
      ],
      notAllowed: [
        "Using AI facts without verifying them against a real, human-authored source",
      ],
    },
    math: {
      allowed: ["Generating code", "Debugging scripts", "Optimizing logic"],
      notAllowed: [
        "Blindly trusting AI code without testing if it actually works or is secure",
      ],
    },
    creative: {
      allowed: [
        "Full AI generation",
        "Prompt-crafting",
        "AI-assisted final renders",
      ],
      notAllowed: [
        "Claiming 'Copyright' over the work (AI art is currently not copyrightable)",
      ],
    },
    other: {
      allowed: ["Utilizing AI as a full-scale project collaborator"],
      notAllowed: [
        "Skipping the 'Verification' step; you are still responsible for the accuracy of the output",
      ],
    },
  },
};

const taskTypeLabels: Record<string, string> = {
  writing: "Writing & Essays",
  research: "Research",
  math: "Math & Coding",
  creative: "Creative Arts",
  other: "General / Other",
};

export default function SyllabusDecoder() {
  const [permissionLevel, setPermissionLevel] = useState<PermissionLevel>(null);
  const [taskType, setTaskType] = useState<TaskType>(null);
  const [showResults, setShowResults] = useState(false);

  const handlePermissionChange = (value: string) => {
    setPermissionLevel(value as PermissionLevel);
    setTaskType(null);
    setShowResults(false);
  };

  const handleTaskChange = (value: string) => {
    setTaskType(value as TaskType);
  };

  const handleSubmit = () => {
    if (permissionLevel && taskType) {
      setShowResults(true);
    }
  };

  const handleReset = () => {
    setPermissionLevel(null);
    setTaskType(null);
    setShowResults(false);
  };

  const getZoneColor = (level: PermissionLevel) => {
    switch (level) {
      case "red":
        return {
          bg: "bg-red-50",
          border: "border-red-500",
          text: "text-red-700",
          icon: <XCircle className="h-6 w-6 text-red-600" />,
          label: "Red Zone: AI Prohibited",
        };
      case "yellow":
        return {
          bg: "bg-yellow-50",
          border: "border-yellow-500",
          text: "text-yellow-700",
          icon: <AlertTriangle className="h-6 w-6 text-yellow-600" />,
          label: "Yellow Zone: Partial / Assisted Use",
        };
      case "green":
        return {
          bg: "bg-green-50",
          border: "border-green-500",
          text: "text-green-700",
          icon: <CheckCircle2 className="h-6 w-6 text-green-600" />,
          label: "Green Zone: Open / Full Use",
        };
      default:
        return null;
    }
  };

  const guidance =
    permissionLevel && taskType
      ? guidanceMatrix[permissionLevel]?.[taskType]
      : null;
  const zoneColor = permissionLevel ? getZoneColor(permissionLevel) : null;

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="border-2 shadow-lg">
        <CardHeader className="bg-primary/5">
          <CardTitle className="text-3xl font-display">
            Syllabus Decoder
          </CardTitle>
          <CardDescription className="text-base">
            Select your syllabus permission level and task type to see specific
            guidance
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-8 space-y-8">
          {/* Step 1: Permission Level */}
          <div>
            <h3 className="text-xl font-display font-bold text-primary mb-4">
              Step 1: What does your syllabus say about AI?
            </h3>
            <RadioGroup
              value={permissionLevel || ""}
              onValueChange={handlePermissionChange}
            >
              <div className="space-y-3">
                <div
                  className={`flex items-start space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:border-red-500 hover:bg-red-50/50 ${
                    permissionLevel === "red"
                      ? "border-red-500 bg-red-50"
                      : "border-border"
                  }`}
                  onClick={() => handlePermissionChange("red")}
                >
                  <RadioGroupItem value="red" id="red" className="mt-1" />
                  <Label htmlFor="red" className="flex-1 cursor-pointer">
                    <div className="font-semibold text-foreground mb-1 flex items-center gap-2">
                      <XCircle className="h-5 w-5 text-red-600" />
                      Red Zone: AI Prohibited
                    </div>
                    <p className="text-sm text-muted-foreground">
                      "No generative AI," "Human-authored only," or
                      "Zero-tolerance for AI tools"
                    </p>
                  </Label>
                </div>

                <div
                  className={`flex items-start space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:border-yellow-500 hover:bg-yellow-50/50 ${
                    permissionLevel === "yellow"
                      ? "border-yellow-500 bg-yellow-50"
                      : "border-border"
                  }`}
                  onClick={() => handlePermissionChange("yellow")}
                >
                  <RadioGroupItem value="yellow" id="yellow" className="mt-1" />
                  <Label htmlFor="yellow" className="flex-1 cursor-pointer">
                    <div className="font-semibold text-foreground mb-1 flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-yellow-600" />
                      Yellow Zone: Partial / Assisted Use
                    </div>
                    <p className="text-sm text-muted-foreground">
                      "AI may be used for brainstorming," "Assisted use only,"
                      or "Check with instructor"
                    </p>
                  </Label>
                </div>

                <div
                  className={`flex items-start space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:border-green-500 hover:bg-green-50/50 ${
                    permissionLevel === "green"
                      ? "border-green-500 bg-green-50"
                      : "border-border"
                  }`}
                  onClick={() => handlePermissionChange("green")}
                >
                  <RadioGroupItem value="green" id="green" className="mt-1" />
                  <Label htmlFor="green" className="flex-1 cursor-pointer">
                    <div className="font-semibold text-foreground mb-1 flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-green-600" />
                      Green Zone: Open / Full Use
                    </div>
                    <p className="text-sm text-muted-foreground">
                      "AI-forward course," "Full use encouraged," or
                      "Collaborative AI"
                    </p>
                  </Label>
                </div>
              </div>
            </RadioGroup>
          </div>

          {/* Step 2: Task Type (only show if permission level selected) */}
          {permissionLevel && (
            <div className="animate-in slide-in-from-top-2 duration-300">
              <h3 className="text-xl font-display font-bold text-primary mb-4">
                Step 2: What type of task are you working on?
              </h3>
              <RadioGroup
                value={taskType || ""}
                onValueChange={handleTaskChange}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {Object.entries(taskTypeLabels).map(([key, label]) => (
                    <div
                      key={key}
                      className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:border-accent hover:bg-accent/5 ${
                        taskType === key
                          ? "border-accent bg-accent/10"
                          : "border-border"
                      }`}
                      onClick={() => handleTaskChange(key)}
                    >
                      <RadioGroupItem value={key} id={key} />
                      <Label
                        htmlFor={key}
                        className="flex-1 cursor-pointer font-medium"
                      >
                        {label}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </div>
          )}

          {/* Submit Button */}
          {permissionLevel && taskType && !showResults && (
            <div className="flex justify-center pt-4">
              <Button
                onClick={handleSubmit}
                size="lg"
                className="font-display font-semibold text-lg px-8"
              >
                Show Guidance
              </Button>
            </div>
          )}

          {/* Results */}
          {showResults && guidance && zoneColor && (
            <div className="animate-in slide-in-from-right-2 duration-300 space-y-6">
              <div
                className={`p-6 rounded-lg border-2 ${zoneColor.border} ${zoneColor.bg}`}
              >
                <div className="flex items-center gap-3 mb-4">
                  {zoneColor.icon}
                  <h3
                    className={`text-2xl font-display font-bold ${zoneColor.text}`}
                  >
                    {zoneColor.label}
                  </h3>
                </div>
                <p className="text-lg font-semibold text-foreground mb-2">
                  Task: {taskType ? taskTypeLabels[taskType] : ""}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Allowed Actions */}
                <Card className="border-2 border-green-500/50 bg-green-50/50">
                  <CardHeader className="bg-green-100/50">
                    <CardTitle className="font-display text-xl flex items-center gap-2 text-green-700">
                      <CheckCircle2 className="h-5 w-5" />
                      Allowed Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <ul className="space-y-2">
                      {guidance.allowed.map((item, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2 text-sm"
                        >
                          <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Not Allowed Actions */}
                <Card className="border-2 border-red-500/50 bg-red-50/50">
                  <CardHeader className="bg-red-100/50">
                    <CardTitle className="font-display text-xl flex items-center gap-2 text-red-700">
                      <XCircle className="h-5 w-5" />
                      NOT Allowed
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <ul className="space-y-2">
                      {guidance.notAllowed.map((item, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2 text-sm"
                        >
                          <XCircle className="h-4 w-4 text-red-600 flex-shrink-0 mt-0.5" />
                          <span className="text-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>

              {/* Yellow Zone Special Advice */}
              {permissionLevel === "yellow" && (
                <Alert className="border-2 border-yellow-500 bg-yellow-50">
                  <AlertTriangle className="h-5 w-5 text-yellow-600" />
                  <AlertTitle className="font-display font-bold text-yellow-700">
                    The S.P.E.A.K. Method for Yellow Zone
                  </AlertTitle>
                  <AlertDescription className="text-yellow-900">
                    <p className="mb-2">
                      When in doubt, use the S.P.E.A.K. method:
                    </p>
                    <ol className="list-decimal list-inside space-y-1 text-sm">
                      <li>
                        <strong>Stop</strong> and check the specific assignment
                        prompt
                      </li>
                      <li>
                        <strong>Plan</strong> your own ideas first
                      </li>
                      <li>
                        <strong>Explain</strong> your AI use to your professor
                        via email if you aren't sure
                      </li>
                      <li>
                        <strong>Always</strong> verify facts
                      </li>
                      <li>
                        <strong>Keep</strong> your chat logs to prove your
                        process
                      </li>
                    </ol>
                  </AlertDescription>
                </Alert>
              )}

              {/* Universal Warning */}
              <Alert className="border-2 border-primary bg-primary/5">
                <AlertCircle className="h-5 w-5 text-primary" />
                <AlertTitle className="font-display font-bold">
                  Important Reminder
                </AlertTitle>
                <AlertDescription>
                  This is a general guide.{" "}
                  <strong>
                    If your assignment instructions contradict this matrix, the
                    instructor's instructions always take priority.
                  </strong>{" "}
                  When in doubt, ask your professor directly.
                </AlertDescription>
              </Alert>

              <div className="flex justify-center pt-4">
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="font-display font-semibold"
                >
                  Check Another Assignment
                </Button>
              </div>
            </div>
          )}

          {/* No Selection Message */}
          {!permissionLevel && (
            <Alert>
              <AlertCircle className="h-5 w-5" />
              <AlertDescription>
                Please select a permission level from your syllabus to see
                specific guidance.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
