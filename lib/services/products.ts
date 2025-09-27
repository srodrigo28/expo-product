import { createClient } from "@/lib/supabase/client"
import { createServerClient } from "@/lib/supabase/server"
import type { ProductWithCategory, Database } from "@/lib/types/database"

export async function getProducts(
  options?: {
    categoryId?: string
    featured?: boolean
    limit?: number
    offset?: number
  },
  isServer = false,
) {
  const supabase = isServer ? await createServerClient() : createClient()

  let query = supabase
    .from("products")
    .select(`
      *,
      categories (
        id,
        name,
        slug
      )
    `)
    .eq("active", true)
    .order("created_at", { ascending: false })

  if (options?.categoryId) {
    query = query.eq("category_id", options.categoryId)
  }

  if (options?.featured !== undefined) {
    query = query.eq("featured", options.featured)
  }

  if (options?.limit) {
    query = query.limit(options.limit)
  }

  if (options?.offset) {
    query = query.range(options.offset, options.offset + (options.limit || 10) - 1)
  }

  const { data, error } = await query

  if (error) throw error
  return data as ProductWithCategory[]
}

export async function getProduct(id: string, isServer = false) {
  const supabase = isServer ? await createServerClient() : createClient()

  const { data, error } = await supabase
    .from("products")
    .select(`
      *,
      categories (
        id,
        name,
        slug
      )
    `)
    .eq("id", id)
    .eq("active", true)
    .single()

  if (error) throw error
  return data as ProductWithCategory
}

export async function createProduct(product: Database["public"]["Tables"]["products"]["Insert"], isServer = false) {
  const supabase = isServer ? await createServerClient() : createClient()

  const { data, error } = await supabase.from("products").insert(product).select().single()

  if (error) throw error
  return data
}

export async function updateProduct(
  id: string,
  product: Database["public"]["Tables"]["products"]["Update"],
  isServer = false,
) {
  const supabase = isServer ? await createServerClient() : createClient()

  const { data, error } = await supabase.from("products").update(product).eq("id", id).select().single()

  if (error) throw error
  return data
}

export async function deleteProduct(id: string, isServer = false) {
  const supabase = isServer ? await createServerClient() : createClient()

  const { error } = await supabase.from("products").update({ active: false }).eq("id", id)

  if (error) throw error
}

export async function getProductsCount(categoryId?: string, isServer = false) {
  const supabase = isServer ? await createServerClient() : createClient()

  let query = supabase.from("products").select("*", { count: "exact", head: true }).eq("active", true)

  if (categoryId) {
    query = query.eq("category_id", categoryId)
  }

  const { count, error } = await query

  if (error) throw error
  return count || 0
}
