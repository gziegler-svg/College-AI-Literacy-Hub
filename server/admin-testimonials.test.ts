import { describe, it, expect, beforeEach } from "vitest";
import { appRouter } from "./routers";
import { getDb } from "./db";
import { testimonials } from "../drizzle/schema";

describe("admin testimonials", () => {
  beforeEach(async () => {
    const db = await getDb();
    if (db) {
      await db.delete(testimonials);
    }
  });

  it("should allow owner to list all testimonials", async () => {
    const caller = appRouter.createCaller({
      user: {
        id: 1,
        openId: process.env.OWNER_OPEN_ID || "",
        name: "Test Owner",
        email: "owner@test.com",
        role: "admin",
        createdAt: new Date(),
        updatedAt: new Date(),
        lastSignedIn: new Date(),
        loginMethod: null,
      },
      req: {} as any,
      res: {} as any,
    });

    // Create a test testimonial
    await caller.testimonials.submit({
      name: "Test Student",
      program: "BSN Program",
      tool: "BoodleBox",
      studyType: "foundation",
      quote: "This is a test testimonial for the admin list functionality test.",
      achievement: "Successfully tested admin functionality",
    });

    const result = await caller.testimonials.listAll();
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe("Test Student");
  });

  it("should prevent non-owner from listing all testimonials", async () => {
    const caller = appRouter.createCaller({
      user: {
        id: 2,
        openId: "non-owner-id",
        name: "Regular User",
        email: "user@test.com",
        role: "user",
        createdAt: new Date(),
        updatedAt: new Date(),
        lastSignedIn: new Date(),
        loginMethod: null,
      },
      req: {} as any,
      res: {} as any,
    });

    await expect(caller.testimonials.listAll()).rejects.toThrow("Unauthorized");
  });

  it("should allow owner to delete testimonials", async () => {
    const caller = appRouter.createCaller({
      user: {
        id: 1,
        openId: process.env.OWNER_OPEN_ID || "",
        name: "Test Owner",
        email: "owner@test.com",
        role: "admin",
        createdAt: new Date(),
        updatedAt: new Date(),
        lastSignedIn: new Date(),
        loginMethod: null,
      },
      req: {} as any,
      res: {} as any,
    });

    // Create a test testimonial
    await caller.testimonials.submit({
      name: "Test Student",
      program: "BSN Program",
      tool: "NotebookLM",
      studyType: "training",
      quote: "This testimonial should be deleted by the admin delete test.",
      achievement: "Successfully tested delete functionality",
    });

    const beforeDelete = await caller.testimonials.listAll();
    expect(beforeDelete).toHaveLength(1);

    const testimonialId = beforeDelete[0].id;
    await caller.testimonials.delete({ id: testimonialId });

    const afterDelete = await caller.testimonials.listAll();
    expect(afterDelete).toHaveLength(0);
  });

  it("should prevent non-owner from deleting testimonials", async () => {
    const ownerCaller = appRouter.createCaller({
      user: {
        id: 1,
        openId: process.env.OWNER_OPEN_ID || "",
        name: "Test Owner",
        email: "owner@test.com",
        role: "admin",
        createdAt: new Date(),
        updatedAt: new Date(),
        lastSignedIn: new Date(),
        loginMethod: null,
      },
      req: {} as any,
      res: {} as any,
    });

    // Create a testimonial as owner
    await ownerCaller.testimonials.submit({
      name: "Test Student",
      program: "BSN Program",
      tool: "Quizlet",
      studyType: "foundation",
      quote: "This testimonial should not be deletable by non-owner users.",
      achievement: "Testing authorization",
    });

    const testimonials = await ownerCaller.testimonials.listAll();
    const testimonialId = testimonials[0].id;

    // Try to delete as non-owner
    const userCaller = appRouter.createCaller({
      user: {
        id: 2,
        openId: "non-owner-id",
        name: "Regular User",
        email: "user@test.com",
        role: "user",
        createdAt: new Date(),
        updatedAt: new Date(),
        lastSignedIn: new Date(),
        loginMethod: null,
      },
      req: {} as any,
      res: {} as any,
    });

    await expect(userCaller.testimonials.delete({ id: testimonialId })).rejects.toThrow("Unauthorized");
  });
});
