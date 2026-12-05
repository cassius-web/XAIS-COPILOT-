import { z } from "zod";

const configSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  GITHUB_CLIENT_ID: z.string().optional(),
  GITHUB_CLIENT_SECRET: z.string().optional(),
  GITHUB_APP_ID: z.string().optional(),
  GITHUB_APP_PRIVATE_KEY: z.string().optional(),
  AI_API_KEY: z.string().optional(),
});

export type AppConfig = z.infer<typeof configSchema>;

export function validateAppConfig(input: Record<string, string | undefined>) {
  const parsed = configSchema.safeParse(input);
  return parsed.success
    ? { ok: true as const, config: parsed.data }
    : { ok: false as const, errors: parsed.error.flatten().fieldErrors };
}
