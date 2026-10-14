import { z } from "zod";

const contentFieldsSchema = z
  .object({
    content_type: z.enum(["insight", "case-study", "report"]),
    title: z.string().trim().min(1).max(200),
    slug: z
      .string()
      .trim()
      .min(1)
      .max(200)
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    excerpt: z.string().max(3000).optional(),
    featured_image: z.string().max(2048).optional(),
    author: z.string().max(160).optional(),
    category: z.string().max(120).optional(),
    read_time: z.string().max(32).optional(),
    content_blocks: z
      .array(
        z
          .object({
            type: z.string().min(1).max(80),
            content: z.string().max(100_000),
          })
          .strict(),
      )
      .max(200)
      .optional(),
    client_name: z.string().max(160).optional(),
    industry: z.string().max(120).optional(),
    status: z.string().trim().min(1).max(40).optional(),
    seo_title: z.string().max(200).optional(),
    seo_description: z.string().max(500).optional(),
  })
  .strict();

export const contentCreateSchema = contentFieldsSchema.extend({
  content_type: z.enum(["insight", "case-study", "report"]),
  title: z.string().trim().min(1).max(200),
  slug: z
    .string()
    .trim()
    .min(1)
    .max(200)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
});

export const contentUpdateSchema = contentFieldsSchema
  .partial()
  .strict()
  .refine((content) => Object.keys(content).length > 0);
