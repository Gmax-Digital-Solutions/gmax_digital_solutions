import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/options";
import { isAdminSession } from "@/lib/auth/admin-auth";
import { supabaseServer } from "@/lib/supabase/server";
import {
  contentCreateSchema,
  contentUpdateSchema,
} from "@/lib/validations/content-schema";

async function requireAdmin() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json(
      { error: "Authentication required" },
      { status: 401 },
    );
  }
  if (!isAdminSession(session)) {
    return NextResponse.json(
      { error: "Administrator access required" },
      { status: 403 },
    );
  }
  return null;
}

function getSlug(req: Request) {
  return new URL(req.url).searchParams.get("slug")?.trim() ?? "";
}

export async function POST(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const parsed = contentCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid content payload" },
      { status: 400 },
    );
  }

  try {
    const { data, error } = await supabaseServer
      .from("content")
      .insert(parsed.data);

    if (error) {
      console.error("Content creation failed", { code: error.code });
      return NextResponse.json(
        { error: "Unable to create content" },
        { status: 500 },
      );
    }

    return NextResponse.json(
      {
        message: "Content created successfully",
        data,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Content creation request failed", {
      name: error instanceof Error ? error.name : "UnknownError",
    });
    return NextResponse.json(
      { error: "Unable to create content" },
      { status: 500 },
    );
  }
}

export async function GET(req: Request) {
  const slug = getSlug(req);
  if (!slug) {
    return NextResponse.json(
      { error: "A content slug is required" },
      { status: 400 },
    );
  }

  try {
    const { data, error } = await supabaseServer
      .from("content")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle();

    if (error) {
      console.error("Public content read failed", { code: error.code });
      return NextResponse.json(
        { error: "Unable to load content" },
        { status: 500 },
      );
    }
    if (!data) {
      return NextResponse.json({ error: "Content not found" }, { status: 404 });
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "Unable to load content" },
      { status: 500 },
    );
  }
}

export async function PATCH(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const slug = getSlug(req);
  if (!slug) {
    return NextResponse.json(
      { error: "A content slug is required" },
      { status: 400 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const parsed = contentUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid content payload" },
      { status: 400 },
    );
  }

  try {
    const { data, error } = await supabaseServer
      .from("content")
      .update(parsed.data)
      .eq("slug", slug)
      .select("slug")
      .maybeSingle();

    if (error) {
      console.error("Content update failed", { code: error.code });
      return NextResponse.json(
        { error: "Unable to update content" },
        { status: 500 },
      );
    }
    if (!data) {
      return NextResponse.json({ error: "Content not found" }, { status: 404 });
    }

    return NextResponse.json({
      message: "Content updated successfully",
      data,
    });
  } catch (error) {
    console.error("Content update request failed", {
      name: error instanceof Error ? error.name : "UnknownError",
    });
    return NextResponse.json(
      { error: "Unable to update content" },
      { status: 500 },
    );
  }
}

export async function DELETE(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const slug = getSlug(req);
  if (!slug) {
    return NextResponse.json(
      { error: "A content slug is required" },
      { status: 400 },
    );
  }

  let data: { slug: string } | null;
  let error: { code?: string } | null;
  try {
    const result = await supabaseServer
      .from("content")
      .delete()
      .eq("slug", slug)
      .select("slug")
      .maybeSingle();
    data = result.data;
    error = result.error;
  } catch (caught) {
    console.error("Content deletion request failed", {
      name: caught instanceof Error ? caught.name : "UnknownError",
    });
    return NextResponse.json(
      { error: "Unable to delete content" },
      { status: 500 },
    );
  }

  if (error) {
    console.error("Content deletion failed", { code: error.code });
    return NextResponse.json(
      { error: "Unable to delete content" },
      { status: 500 },
    );
  }
  if (!data) {
    return NextResponse.json({ error: "Content not found" }, { status: 404 });
  }

  return NextResponse.json({
    message: "Content deleted successfully",
  });
}
