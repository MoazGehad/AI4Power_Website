import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { searchAndFilterTools, getAllToolCategories, getAllToolTags, getPublishedTools } from "./db";

export const appRouter = router({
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

  tools: router({
    search: publicProcedure
      .input(
        z.object({
          query: z.string().default(""),
          categoryIds: z.array(z.number()).default([]),
          tagIds: z.array(z.number()).default([]),
          limit: z.number().default(50),
          offset: z.number().default(0),
        })
      )
      .query(async ({ input }) => {
        return await searchAndFilterTools({
          searchQuery: input.query,
          categoryIds: input.categoryIds,
          tagIds: input.tagIds,
          limit: input.limit,
          offset: input.offset,
        });
      }),
    categories: publicProcedure.query(async () => {
      return await getAllToolCategories();
    }),
    tags: publicProcedure.query(async () => {
      return await getAllToolTags();
    }),
    list: publicProcedure.query(async () => {
      return await getPublishedTools();
    }),
  }),
});

export type AppRouter = typeof appRouter;
