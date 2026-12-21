import { defineCollection } from "astro:content"
import { glob } from "astro/loaders"
import { z } from "astro/zod"

const caseStudies = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/case-studies" }),
    schema: z.object({
        title: z.string(),
        role: z.string(),
        period: z.string(),
        summary: z.string(),
        repo: z.string().url().optional(),
        stack: z.array(z.string()),
        architecture: z.object({
            nodes: z.array(z.string()),
            caption: z.string(),
        }),
        contractDiff: z.object({
            title: z.string().optional(),
            file: z.string(),
            lines: z.array(z.string()),
        }),
        testReport: z.object({
            passed: z.number(),
            failed: z.number(),
            skipped: z.number(),
            coverage: z.number().optional(),
            durationSeconds: z.number(),
        }),
    }),
})

export const collections = { "case-studies": caseStudies }
