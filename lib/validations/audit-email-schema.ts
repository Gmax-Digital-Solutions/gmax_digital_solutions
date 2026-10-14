import { z } from "zod";

const auditAnswersSchema = z
  .object({
    traffic_source: z.string().max(200).optional(),
    ai_visibility: z.string().max(200).optional(),
    content_type: z.string().max(200).optional(),
    intent_coverage: z.string().max(200).optional(),
    website_clarity: z.string().max(200).optional(),
    growth_bottleneck: z.string().max(200).optional(),
    website_url: z.string().max(2048).optional(),
    competitor_url: z.string().max(2048).optional(),
  })
  .strict();

const textListSchema = z.array(z.string().max(2000)).max(20);

const competitorAnalysisSchema = z
  .object({
    competitor_url: z.string().max(2048),
    competitor_name: z.string().max(200),
    competitive_score: z.number().min(0).max(100),
    their_strengths: textListSchema,
    your_advantages: textListSchema,
    gaps_to_close: textListSchema,
    verdict: z.string().max(4000),
  })
  .strict();

const auditResultSchema = z
  .object({
    score: z.number().min(0).max(100),
    summary: z.string().max(8000),
    strengths: textListSchema,
    gaps: textListSchema,
    opportunities: textListSchema,
    quick_wins: textListSchema.optional(),
    long_term: textListSchema.optional(),
    visibility_outlook: z.string().max(4000).optional(),
    competitor_analysis: competitorAnalysisSchema.nullable().optional(),
  })
  .strict();

export const auditEmailRequestSchema = z
  .object({
    email: z.string().trim().email().max(254),
    result: auditResultSchema,
    answers: auditAnswersSchema.optional(),
  })
  .strict();

export type AuditEmailRequest = z.infer<typeof auditEmailRequestSchema>;
