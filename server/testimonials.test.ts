import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function createTestContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("testimonials", () => {
  it("should submit a testimonial successfully", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const testimonialData = {
      name: "Test Student",
      program: "BSN Program, Test University",
      tool: "BoodleBox" as const,
      studyType: "foundation" as const,
      quote: "This is a test testimonial with more than fifty characters to meet the minimum requirement for the quote field.",
      achievement: "Improved test scores significantly",
    };

    const result = await caller.testimonials.submit(testimonialData);

    expect(result).toEqual({ success: true });
  });

  it("should retrieve only approved testimonials", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const testimonials = await caller.testimonials.list();

    // All returned testimonials should be approved
    expect(Array.isArray(testimonials)).toBe(true);
    testimonials.forEach((testimonial) => {
      expect(testimonial.approved).toBe(1);
    });
  });

  it("should reject testimonials with invalid data", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const invalidTestimonial = {
      name: "A", // Too short
      program: "BSN",
      tool: "BoodleBox" as const,
      studyType: "foundation" as const,
      quote: "Too short", // Less than 50 characters
      achievement: "Pass", // Too short
    };

    await expect(
      caller.testimonials.submit(invalidTestimonial)
    ).rejects.toThrow();
  });
});
