import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import routes from "../static-routes.json";

const root = path.resolve(import.meta.dirname, "..");
const read = (name: string) => fs.readFileSync(path.join(root, name), "utf8");

describe("College AI Literacy Hub static deployment", () => {
  it("includes all original hub sections and the nursing study pages", () => {
    const paths = routes.map(route => route.path);
    expect(new Set(paths).size).toBe(paths.length);
    for (const route of ["/", "/foundations", "/toolkit", "/policy", "/careers", "/nursing", "/nursing/study-path", "/nursing/resources"]) {
      expect(paths).toContain(route);
    }
    expect(paths.some(route => /testimonial|admin/i.test(route))).toBe(false);
  });

  it("starts without a backend client, login redirect, or testimonial route", () => {
    const main = read("client/src/main.tsx");
    expect(main).not.toMatch(/trpc|QueryClient|httpBatchLink|getLoginUrl/);
    const app = read("client/src/App.tsx");
    expect(app).not.toMatch(/Testimonials|AdminTestimonials/);
    expect(read("server/routers.ts")).not.toMatch(/testimonials\s*:/);
    for (const name of ["client/src/components/Navigation.tsx", "client/src/components/MobileNav.tsx"]) {
      expect(read(name)).not.toMatch(/testimonial/i);
    }
  });

  it("uses a static-only build and safe static-only CI tests", () => {
    const pkg = JSON.parse(read("package.json"));
    expect(pkg.scripts["build:pages"]).toContain("vite.static.config.ts");
    expect(pkg.scripts["build:pages"]).not.toMatch(/esbuild|server\/|db:/);
    const workflow = read(".github/workflows/pages.yml");
    expect(workflow).toContain("pnpm test:static");
    expect(workflow).not.toMatch(/DATABASE_URL|JWT_SECRET|pnpm db:|pnpm test\s*$/m);
    expect(read("vitest.static.config.ts")).not.toMatch(/server\//);
  });

  it("preserves all nursing PDFs and recovered hub PDF resources", () => {
    const publicDir = path.join(root, "client/public");
    for (const pdf of ["guiding-conversations.pdf", "study-progression.pdf", "ai-ethics.pdf", "prompt-templates.pdf", "tool-selection-workflow.pdf", "nclex-generator.pdf", "downloads/AI-Citation-Cheat-Sheet.pdf", "downloads/AI-Acknowledgement-Examples.pdf", "downloads/RTF-C-Method-Template.pdf"]) {
      const bytes = fs.readFileSync(path.join(publicDir, pdf));
      expect(bytes.subarray(0, 5).toString()).toBe("%PDF-");
      expect(bytes.length).toBeGreaterThan(1000);
    }
  });

  it("retains the original hub quiz and syllabus decoder", () => {
    expect(read("client/src/hub/pages/Home.tsx")).toContain("AILiteracyScale");
    expect(read("client/src/hub/pages/Policy.tsx")).toContain("SyllabusDecoder");
    for (const page of ["Home", "Foundations", "Toolkit", "Policy", "Careers"]) {
      expect(read(`client/src/hub/pages/${page}.tsx`).length).toBeGreaterThan(5000);
    }
  });
});
