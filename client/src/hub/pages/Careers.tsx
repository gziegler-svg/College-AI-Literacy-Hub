import { siteAsset } from "@/lib/sitePaths";
import { Link } from "wouter";
/**
 * Career Pathways Page
 * Design Philosophy: Swiss Rationalism meets Digital Modernism
 * - Future content areas organized by discipline
 * - Clear messaging about development status
 * - Actionable next steps for students
 */

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import {
  Briefcase,
  Heart,
  Code,
  Palette,
  Wrench,
  Lightbulb,
  ExternalLink,
} from "lucide-react";

export default function Careers() {
  const pathways = [
    {
      title: "Arts & Humanities",
      description: "English, Art, Music, Theater, and Communication",
      icon: <Palette className="w-6 h-6" />,
      color: "bg-purple-100 text-purple-600",
      borderColor: "border-purple-500",
    },
    {
      title: "Nursing & Allied Health",
      description: "Nursing, Health Sciences, and Medical Programs",
      icon: <Heart className="w-6 h-6" />,
      color: "bg-red-100 text-red-600",
      borderColor: "border-red-500",
    },
    {
      title: "Behavioral & Social Sciences",
      description: "Psychology, Sociology, Criminal Justice, and Education",
      icon: <Lightbulb className="w-6 h-6" />,
      color: "bg-green-100 text-green-600",
      borderColor: "border-green-500",
    },
    {
      title: "STEM",
      description: "Science, Technology, Engineering, and Mathematics",
      icon: <Code className="w-6 h-6" />,
      color: "bg-blue-100 text-blue-600",
      borderColor: "border-blue-500",
    },
    {
      title: "Business & Applied Technology",
      description:
        "Business Administration, Accounting, IT, and Workforce Development",
      icon: <Briefcase className="w-6 h-6" />,
      color: "bg-orange-100 text-orange-600",
      borderColor: "border-orange-500",
    },
    {
      title: "Workforce & Skilled Trades",
      description:
        "Automotive Technology, Welding, HVAC, Electrical, and Technical Trades",
      icon: <Wrench className="w-6 h-6" />,
      color: "bg-gray-100 text-gray-700",
      borderColor: "border-gray-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-navy-700 to-navy-600 text-white py-16 overflow-hidden">
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `url("${siteAsset("/images/career-pathways.webp")}")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/97 via-blue-900/94 to-slate-900/97"></div>
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <Lightbulb className="w-12 h-12 text-lime-400" />
              <h1 className="text-4xl md:text-5xl font-bold">
                Career Pathways
              </h1>
            </div>
            <p className="text-xl text-gray-200">
              Discipline-specific AI literacy resources tailored to your field
              of study
            </p>
            <Badge className="mt-4 bg-yellow-500 text-navy-900 text-sm px-4 py-2">
              🚧 Content Under Development
            </Badge>
          </div>
        </div>
        <div
          className="absolute bottom-0 left-0 right-0 h-16 bg-white"
          style={{
            clipPath: "polygon(0 60%, 100% 0, 100% 100%, 0 100%)",
          }}
        />
      </section>

      {/* Why AI Matters Section */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy-700 mb-4">
                Why AI Matters Across Disciplines
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Artificial Intelligence is rapidly transforming the workforce.
                From predictive analytics in healthcare to automated reporting
                in business and generative tools in the arts, understanding how
                to use these tools ethically is becoming a core professional
                skill regardless of your major.
              </p>
            </div>

            <Alert className="bg-lime-50 border-lime-500">
              <Lightbulb className="h-5 w-5 text-lime-600" />
              <AlertDescription className="text-gray-700">
                <strong>Future-Ready Skills:</strong> Employers across all
                industries are increasingly seeking candidates who can work
                effectively and ethically with AI tools. Building AI literacy
                now gives you a competitive advantage in your chosen field.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </section>

      {/* Content Areas in Development */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy-700 mb-4">
                Content Areas in Development
              </h2>
              <p className="text-xl text-gray-600">
                We are currently curating specialized toolkits and ethical
                guidelines for the following pathways
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pathways.map((pathway, index) => (
                <Card
                  key={index}
                  className={`border-2 ${pathway.borderColor} shadow-lg`}
                >
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-12 h-12 rounded-lg flex items-center justify-center ${pathway.color}`}
                      >
                        {pathway.icon}
                      </div>
                      <div>
                        <CardTitle className="text-xl text-navy-700">
                          {pathway.title}
                        </CardTitle>
                        <CardDescription className="mt-1">
                          {pathway.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {pathway.title === "Nursing & Allied Health" ? (
                      <Link
                        href="/nursing"
                        className="font-semibold text-primary hover:underline"
                      >
                        Explore the Nursing Study Guide
                      </Link>
                    ) : (
                      <Badge variant="outline" className="text-xs">
                        Coming Soon
                      </Badge>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What Can You Do Now Section */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy-700 mb-4">
                What Can You Do Now?
              </h2>
              <p className="text-xl text-gray-600">
                While we build these discipline-specific resources, you can
                still stay ahead of the curve
              </p>
            </div>

            <div className="space-y-6">
              {/* Step 1 */}
              <Card className="border-2 border-lime-500">
                <CardHeader className="bg-lime-50">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-lime-500 text-white flex items-center justify-center font-bold text-lg">
                      1
                    </div>
                    <div>
                      <CardTitle className="text-xl text-navy-700">
                        Explore the General Toolkit
                      </CardTitle>
                      <CardDescription className="mt-2 text-gray-700">
                        Visit our{" "}
                        <Link
                          href="/toolkit"
                          className="text-lime-600 hover:text-lime-700 font-semibold underline"
                        >
                          Student Toolkit
                        </Link>{" "}
                        to learn about secure tools like Microsoft Copilot and
                        BoodleBox.
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              {/* Step 2 */}
              <Card className="border-2 border-lime-500">
                <CardHeader className="bg-lime-50">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-lime-500 text-white flex items-center justify-center font-bold text-lg">
                      2
                    </div>
                    <div>
                      <CardTitle className="text-xl text-navy-700">
                        Consult Your Syllabus
                      </CardTitle>
                      <CardDescription className="mt-2 text-gray-700">
                        AI policies vary by instructor and department. Always
                        check your specific course requirements using our{" "}
                        <Link
                          href="/policy"
                          className="text-lime-600 hover:text-lime-700 font-semibold underline"
                        >
                          Syllabus Decoder
                        </Link>
                        .
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              {/* Step 3 */}
              <Card className="border-2 border-lime-500">
                <CardHeader className="bg-lime-50">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-lime-500 text-white flex items-center justify-center font-bold text-lg">
                      3
                    </div>
                    <div>
                      <CardTitle className="text-xl text-navy-700">
                        Talk to Your Faculty
                      </CardTitle>
                      <CardDescription className="mt-2 text-gray-700">
                        Ask your instructors how AI is being discussed in your
                        field or how it might impact your future clinicals,
                        internships, or job placements.
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Feedback CTA Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-white border-2 border-navy-700">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4 text-navy-700">
                  Have Suggestions for Your Field?
                </h3>
                <p className="text-gray-700 mb-6">
                  Check back soon for updates! For coursework questions in your
                  field, consult your instructor and review the guidance in the
                  footer.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/foundations"
                    className="inline-flex items-center justify-center gap-2 bg-lime-500 hover:bg-lime-600 text-navy-900 font-semibold px-6 py-3 rounded-lg transition-colors"
                  >
                    Start with AI Foundations
                    <ExternalLink className="w-5 h-5" />
                  </Link>
                  <Link
                    href="/toolkit"
                    className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-navy-900 font-semibold px-6 py-3 rounded-lg transition-colors"
                  >
                    Browse the Toolkit
                    <ExternalLink className="w-5 h-5" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
