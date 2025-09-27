import { z } from "zod"

export const productSchema = z.object({
  name: z.string().min(1, "Nome é obrigatório").max(255, "Nome muito longo"),
  description: z.string().optional(),
  price: z.number().min(0.01, "Preço deve ser maior que 0"),
  category_id: z.string().uuid("Categoria inválida").optional(),
  sizes: z.array(z.string()).optional(),
  main_image: z.string().url("URL da imagem principal inválida").optional(),
  additional_images: z.array(z.string().url("URL de imagem inválida")).optional(),
  featured: z.boolean().default(false),
  brand: z.string().max(255, "Marca muito longa").optional(),
  material: z.string().max(255, "Material muito longo").optional(),
  active: z.boolean().default(true),
})

export const categorySchema = z.object({
  name: z.string().min(1, "Nome é obrigatório").max(255, "Nome muito longo"),
  slug: z
    .string()
    .min(1, "Slug é obrigatório")
    .max(255, "Slug muito longo")
    .regex(/^[a-z0-9_-]+$/, "Slug deve conter apenas letras minúsculas, números, hífens e underscores"),
  description: z.string().optional(),
})

export type ProductFormData = z.infer<typeof productSchema>
export type CategoryFormData = z.infer<typeof categorySchema>
