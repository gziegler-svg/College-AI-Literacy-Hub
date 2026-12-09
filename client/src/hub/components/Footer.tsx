/**
 * Design Philosophy: Swiss Rationalism meets Digital Modernism
 * - Structured footer with clear sections
 * - Navy Blue background maintaining visual consistency
 * - Functional organization of links and disclaimers
 */

import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-24">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-display font-bold text-lg mb-4 text-accent">
              About the Hub
            </h3>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Resources for navigating the future of AI in higher education.
            </p>
          </div>

          <div>
            <h3 className="font-display font-bold text-lg mb-4 text-accent">
              Student Resources
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/#literacy-scale"
                  className="hover:text-accent transition-colors"
                >
                  AI Literacy Scale
                </Link>
              </li>
              <li>
                <Link
                  href="/toolkit"
                  className="hover:text-accent transition-colors"
                >
                  Student Toolkit
                </Link>
              </li>
              <li>
                <Link
                  href="/policy"
                  className="hover:text-accent transition-colors"
                >
                  Policy Decoder
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-lg mb-4 text-accent">
              Explore the Hub
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/foundations"
                  className="hover:text-accent transition-colors"
                >
                  AI Foundations
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="hover:text-accent transition-colors"
                >
                  Career Pathways
                </Link>
              </li>
              <li>
                <Link
                  href="/nursing"
                  className="hover:text-accent transition-colors"
                >
                  Nursing Study Guide
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 mb-8">
          <h3 className="font-display font-bold text-lg mb-3 text-accent">
            Coursework Guidance
          </h3>
          <p className="text-sm text-primary-foreground/80 leading-relaxed">
            For assignment questions, unclear AI policies, or concerns about an
            AI tool, contact your course instructor through your usual course
            communication channel. Review the{" "}
            <Link
              href="/policy"
              className="hover:text-accent transition-colors underline"
            >
              Policy & Citations guide
            </Link>{" "}
            before using AI in coursework.
          </p>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 space-y-4">
          <div className="bg-primary-foreground/5 p-4 rounded-lg border-l-4 border-accent">
            <p className="text-sm text-primary-foreground/90 leading-relaxed">
              <strong className="text-accent">Disclaimer:</strong> This website
              is a resource guide and does not replace official instructor
              guidance or your institution's Student Code of Conduct. This
              independently created guide does not imply institutional
              endorsement.
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/70">
            <p>© 2024 AI Literacy Hub. Created by Galen Ziegler.</p>
            <p className="text-xs">Built for community college students</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
