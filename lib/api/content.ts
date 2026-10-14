import { supabaseServer } from "../supabase/server";
import { Insight } from "@/types/insight";

export async function getInsights(): Promise<Insight[]> {
  try {
    const { data, error } = await supabaseServer.from("insights").select("*");

    if (error) {
      console.log(error.message);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error(error);
    throw new Error("Error fetching insights data");
  }
}

export async function getPublishedInsights(): Promise<Insight[]> {
  try {
    const { data, error } = await supabaseServer
      .from("insights")
      .select("*")
      .eq("published", true);

    if (error) {
      console.log(error.message);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error(error);
    throw new Error("Error fetching published insights data");
  }
}

export async function getInsightsByCategory(
  category: string,
): Promise<Insight[]> {
  try {
    const { data, error } = await supabaseServer
      .from("insights")
      .select("*")
      .eq("category", category);

    if (error) {
      console.log(error.message);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error(error);
    throw new Error("Error fetching insights by category");
  }
}

export async function getFeaturedInsights(): Promise<Insight[]> {
  try {
    const { data, error } = await supabaseServer
      .from("insights")
      .select("*")
      .eq("featured", true)
      .limit(4)
      .order("published_at", { ascending: false });

    if (error) {
      console.error("Featured insights query failed", { code: error.code });
      return [];
    }

    return data || [];
  } catch (error) {
    console.error("Featured insights request failed", {
      name: error instanceof Error ? error.name : "UnknownError",
    });
    return [];
  }
}

export async function getSingleInsight(slug: string): Promise<Insight | null> {
  try {
    const { data, error } = await supabaseServer
      .from("insights")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();

    if (error) {
      console.error("Insight query failed", { code: error.code });
      throw new Error("Unable to fetch insight");
    }

    return data;
  } catch (error) {
    console.error("Insight request failed", {
      name: error instanceof Error ? error.name : "UnknownError",
    });
    throw new Error("Unable to fetch insight");
  }
}

export async function getRelatedInsights(
  currentSlug: string,
  category: string | undefined,
): Promise<Insight[]> {
  try {
    const { data, error } = await supabaseServer
      .from("insights")
      .select("*")
      .eq("category", category)
      .eq("published", true)
      .neq("slug", currentSlug)
      .limit(3);

    if (error) {
      console.log(error.message);

      return [];
    }

    return data || [];
  } catch (error) {
    console.error("Related insights request failed", {
      name: error instanceof Error ? error.name : "UnknownError",
    });
    return [];
  }
}

// lib/api/insights.ts

export async function getSingleFeaturedInsight() {
  try {
    // 1. Try featured
    const { data: featured } = await supabaseServer
      .from("insights")
      .select("*")
      .eq("featured", true)
      .eq("published", true)
      .order("published_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (featured) return featured;

    // 2. Fallback → latest
    const { data: latest } = await supabaseServer
      .from("insights")
      .select("*")
      .eq("published", true)
      .order("published_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    return latest ?? null;
  } catch (error) {
    console.log("Single featured insight error:", error);
    return null;
  }
}
