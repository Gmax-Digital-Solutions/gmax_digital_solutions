import assert from "node:assert/strict";
import { randomBytes, scryptSync } from "node:crypto";
import { afterEach, test } from "node:test";
import { supabaseServer } from "../lib/supabase/server.ts";
import {
  isAdminAuthConfigured,
  verifyAdminCredentials,
  verifyAdminPassword,
} from "../lib/auth/admin-auth.ts";
import { auditEmailRequestSchema } from "../lib/validations/audit-email-schema.ts";
import { contentCreateSchema } from "../lib/validations/content-schema.ts";
import { newsletterSchema } from "../lib/validations/newsletter-schema.ts";

const originalAdminEmail = process.env.ADMIN_EMAIL;
const originalAdminPasswordHash = process.env.ADMIN_PASSWORD_HASH;
const originalNextAuthSecret = process.env.NEXTAUTH_SECRET;
const originalSupabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const originalSupabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

afterEach(() => {
  restoreEnvironment("ADMIN_EMAIL", originalAdminEmail);
  restoreEnvironment("ADMIN_PASSWORD_HASH", originalAdminPasswordHash);
  restoreEnvironment("NEXTAUTH_SECRET", originalNextAuthSecret);
  restoreEnvironment("NEXT_PUBLIC_SUPABASE_URL", originalSupabaseUrl);
  restoreEnvironment("SUPABASE_SERVICE_ROLE_KEY", originalSupabaseServiceKey);
});

test("admin authentication fails closed without configured credentials", async () => {
  delete process.env.ADMIN_EMAIL;
  delete process.env.ADMIN_PASSWORD_HASH;
  delete process.env.NEXTAUTH_SECRET;

  assert.equal(isAdminAuthConfigured(), false);
  assert.equal(
    await verifyAdminCredentials("admin@example.test", "password"),
    false,
  );
});

test("admin authentication accepts only the configured email and scrypt hash", async () => {
  const password = "test-only-password";
  const salt = randomBytes(16);
  const key = scryptSync(password, salt, 64, {
    N: 16_384,
    r: 8,
    p: 1,
    maxmem: 32 * 1024 * 1024,
  });
  const passwordHash = `scrypt$${salt.toString("hex")}$${key.toString("hex")}`;

  process.env.ADMIN_EMAIL = "admin@example.test";
  process.env.ADMIN_PASSWORD_HASH = passwordHash;
  process.env.NEXTAUTH_SECRET = "test-only-secret";

  assert.equal(isAdminAuthConfigured(), true);
  assert.equal(
    await verifyAdminCredentials("ADMIN@example.test", password),
    true,
  );
  assert.equal(
    await verifyAdminCredentials("other@example.test", password),
    false,
  );
  assert.equal(
    await verifyAdminPassword("wrong-password", passwordHash),
    false,
  );
  assert.equal(
    await verifyAdminPassword(password, "plaintext-password"),
    false,
  );
});

test("Supabase server client defers configuration failure until first use", () => {
  delete process.env.NEXT_PUBLIC_SUPABASE_URL;
  delete process.env.SUPABASE_SERVICE_ROLE_KEY;

  assert.throws(() => supabaseServer.from("insights"), {
    message: "Supabase server configuration is missing",
  });
});

test("newsletter input is normalized and invalid email is rejected", () => {
  assert.deepEqual(
    newsletterSchema.parse({
      email: "  founder@example.test  ",
      first_name: " Jo ",
    }),
    { email: "founder@example.test", first_name: "Jo" },
  );
  assert.equal(newsletterSchema.safeParse({ email: "invalid" }).success, false);
});

test("content creation rejects unexpected and malformed fields", () => {
  const validContent = {
    content_type: "insight",
    title: "Example article",
    slug: "example-article",
  };

  assert.equal(contentCreateSchema.safeParse(validContent).success, true);
  assert.equal(
    contentCreateSchema.safeParse({ ...validContent, is_admin: true }).success,
    false,
  );
  assert.equal(
    contentCreateSchema.safeParse({ ...validContent, slug: "Not a slug" })
      .success,
    false,
  );
});

test("audit email request validates recipient, report shape, and allowed fields", () => {
  const validRequest = {
    email: "founder@example.test",
    result: {
      score: 65.5,
      summary: "A test summary",
      strengths: ["A strength"],
      gaps: ["A gap"],
      opportunities: ["An opportunity"],
    },
    answers: { website_url: "https://example.test" },
  };

  assert.equal(auditEmailRequestSchema.safeParse(validRequest).success, true);
  assert.equal(
    auditEmailRequestSchema.safeParse({ ...validRequest, email: "bad" })
      .success,
    false,
  );
  assert.equal(
    auditEmailRequestSchema.safeParse({ ...validRequest, unexpected: true })
      .success,
    false,
  );
});

function restoreEnvironment(name: string, value: string | undefined) {
  if (value === undefined) delete process.env[name];
  else process.env[name] = value;
}
