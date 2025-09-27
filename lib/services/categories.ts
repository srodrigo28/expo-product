import { createClient } from "@/lib/supabase/client";
import { createServerClient } from "@/lib/supabase/server";
import type { Category, Database } from "@/lib/types/database";

export async function getCategories(isServer = false, cookies?: { [key: string]: string }) {
  const supabase = isServer ? createServerClient(cookies) : createClient();
  const { data, error } = await supabase.from("categories").select("*").order("name");
  if (error) throw error;
  return data as Category[];
}

export async function getCategory(id: string, isServer = false, cookies?: { [key: string]: string }) {
  const supabase = isServer ? createServerClient(cookies) : createClient();
  const { data, error } = await supabase.from("categories").select("*").eq("id", id).single();
  if (error) throw error;
  return data as Category;
}

export async function getCategoryBySlug(slug: string, isServer = false, cookies?: { [key: string]: string }) {
  const supabase = isServer ? createServerClient(cookies) : createClient();
  const { data, error } = await supabase.from("categories").select("*").eq("slug", slug).single();
  if (error) throw error;
  return data as Category;
}

export async function createCategory(
  category: Database["public"]["Tables"]["categories"]["Insert"],
  isServer = false,
  cookies?: { [key: string]: string }
) {
  const supabase = isServer ? createServerClient(cookies) : createClient();
  const { data, error } = await supabase.from("categories").insert(category).select().single();
  if (error) throw error;
  return data;
}

export async function updateCategory(
  id: string,
  category: Database["public"]["Tables"]["categories"]["Update"],
  isServer = false,
  cookies?: { [key: string]: string }
) {
  const supabase = isServer ? createServerClient(cookies) : createClient();
  const { data, error } = await supabase.from("categories").update(category).eq("id", id).select().single();
  if (error) throw error;
  return data;
}

export async function deleteCategory(id: string, isServer = false, cookies?: { [key: string]: string }) {
  const supabase = isServer ? createServerClient(cookies) : createClient();
  const { error } = await supabase.from("categories").delete().eq("id", id);
  if (error) throw error;
}

export async function getCategoriesCount(isServer = false, cookies?: { [key: string]: string }) {
  const supabase = isServer ? createServerClient(cookies) : createClient();
  const { count, error } = await supabase.from("categories").select("*", { count: "exact", head: true });
  if (error) throw error;
  return count || 0;
}