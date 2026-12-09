import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { createTestimonial, getApprovedTestimonials, getAllTestimonials, deleteTestimonial } from "./db";
import { notifyOwner } from "./_core/notification";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  testimonials: router({
    submit: publicProcedure
      .input(z.object({
        name: z.string().min(2).max(255),
        program: z.string().min(5).max(255),
        tool: z.enum(["BoodleBox", "NotebookLM", "Quizlet", "Goblin Tools", "Gemini"]),
        studyType: z.enum(["foundation", "training"]),
        quote: z.string().min(50).max(1000),
        achievement: z.string().min(20).max(500),
      }))
      .mutation(async ({ input }) => {
        await createTestimonial({
          ...input,
          approved: 1, // Auto-approve for now (can add moderation later)
        });
        
        // Send email notification to owner
        await notifyOwner({
          title: "New Testimonial Submitted",
          content: `A new testimonial has been submitted to your AI Study Guide for Nursing Students website.

Student: ${input.name}
Program: ${input.program}
AI Tool: ${input.tool}
Learning Phase: ${input.studyType === "foundation" ? "Foundation Building" : "Training Your Brain"}

Testimonial:
"${input.quote}"

Achievement:
${input.achievement}

The testimonial is now live on your website at: https://3000-i99bshwn6t8eowtgl7h2k-05d56a7b.manusvm.computer/testimonials`
        });
        
        return { success: true };
      }),
    
    list: publicProcedure.query(async () => {
      const testimonials = await getApprovedTestimonials();
      return testimonials;
    }),
    
    // Admin procedures
    listAll: publicProcedure.query(async ({ ctx }) => {
      // Only allow owner to view all testimonials
      if (!ctx.user || ctx.user.openId !== process.env.OWNER_OPEN_ID) {
        throw new Error("Unauthorized");
      }
      const testimonials = await getAllTestimonials();
      return testimonials;
    }),
    
    delete: publicProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input, ctx }) => {
        // Only allow owner to delete testimonials
        if (!ctx.user || ctx.user.openId !== process.env.OWNER_OPEN_ID) {
          throw new Error("Unauthorized");
        }
        await deleteTestimonial(input.id);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
