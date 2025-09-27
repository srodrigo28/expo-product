export interface Database {
  public: {
    Tables: {
      categories: {
        Row: {
          id: string
          name: string
          slug: string
          description: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          slug: string
          description?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          slug?: string
          description?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      products: {
        Row: {
          id: string
          name: string
          description: string | null
          price: number
          category_id: string | null
          sizes: string[] | null
          main_image: string | null
          additional_images: string[] | null
          featured: boolean
          brand: string | null
          material: string | null
          active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          price: number
          category_id?: string | null
          sizes?: string[] | null
          main_image?: string | null
          additional_images?: string[] | null
          featured?: boolean
          brand?: string | null
          material?: string | null
          active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          price?: number
          category_id?: string | null
          sizes?: string[] | null
          main_image?: string | null
          additional_images?: string[] | null
          featured?: boolean
          brand?: string | null
          material?: string | null
          active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}

export type Category = Database["public"]["Tables"]["categories"]["Row"]
export type Product = Database["public"]["Tables"]["products"]["Row"]
export type ProductWithCategory = Product & {
  categories: Category | null
}
