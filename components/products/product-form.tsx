"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { createProduct, updateProduct } from "@/lib/services/products"
import { getCategories } from "@/lib/services/categories"
import { productSchema, type ProductFormData } from "@/lib/validations/product"
import { ImageUpload } from "./image-upload"
import type { ProductWithCategory } from "@/lib/types/database"
import { Save, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useEffect } from "react"

interface ProductFormProps {
  product?: ProductWithCategory
}

export function ProductForm({ product }: ProductFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [categories, setCategories] = useState<any[]>([])
  const [mainImage, setMainImage] = useState<string>(product?.main_image || "")
  const [additionalImages, setAdditionalImages] = useState<string[]>(product?.additional_images || [])

  const router = useRouter()
  const { toast } = useToast()

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: product?.name || "",
      description: product?.description || "",
      price: product?.price || 0,
      category_id: product?.category_id || "",
      sizes: product?.sizes || [],
      main_image: product?.main_image || "",
      additional_images: product?.additional_images || [],
      featured: product?.featured || false,
      brand: product?.brand || "",
      material: product?.material || "",
      active: product?.active ?? true,
    },
  })

  // Load categories
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const cats = await getCategories()
        setCategories(cats)
      } catch (error) {
        console.error("Error loading categories:", error)
      }
    }
    loadCategories()
  }, [])

  // Update form when images change
  useEffect(() => {
    setValue("main_image", mainImage)
    setValue("additional_images", additionalImages)
  }, [mainImage, additionalImages, setValue])

  const onSubmit = async (data: ProductFormData) => {
    if (!mainImage) {
      toast({
        title: "Erro",
        description: "A imagem principal é obrigatória.",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    try {
      const productData = {
        ...data,
        main_image: mainImage,
        additional_images: additionalImages,
        sizes: data.sizes || [],
      }

      if (product) {
        await updateProduct(product.id, productData)
        toast({
          title: "Produto atualizado",
          description: "O produto foi atualizado com sucesso.",
        })
      } else {
        await createProduct(productData)
        toast({
          title: "Produto criado",
          description: "O produto foi criado com sucesso.",
        })
      }

      router.push("/products")
      router.refresh()
    } catch (error) {
      toast({
        title: "Erro",
        description: product
          ? "Erro ao atualizar o produto. Tente novamente."
          : "Erro ao criar o produto. Tente novamente.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Basic Information */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Nome do Produto *</Label>
          <Input id="name" {...register("name")} placeholder="Ex: Shorts Jeans Estonado" disabled={isLoading} />
          {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="price">Preço (R$) *</Label>
          <Input
            id="price"
            type="number"
            step="0.01"
            {...register("price", { valueAsNumber: true })}
            placeholder="89.90"
            disabled={isLoading}
          />
          {errors.price && <p className="text-sm text-destructive">{errors.price.message}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Descrição</Label>
        <Textarea
          id="description"
          {...register("description")}
          placeholder="Descreva o produto..."
          rows={4}
          disabled={isLoading}
        />
        {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
      </div>

      {/* Category and Details */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="category_id">Categoria</Label>
          <Select
            value={watch("category_id") || "none"}
            onValueChange={(value) => setValue("category_id", value === "none" ? "" : value)}
            disabled={isLoading}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecione uma categoria" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">Sem categoria</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category.id} value={category.id}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.category_id && <p className="text-sm text-destructive">{errors.category_id.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="brand">Marca</Label>
          <Input id="brand" {...register("brand")} placeholder="Ex: Fashion Brasil" disabled={isLoading} />
          {errors.brand && <p className="text-sm text-destructive">{errors.brand.message}</p>}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="material">Material</Label>
          <Input id="material" {...register("material")} placeholder="Ex: Algodão 100%" disabled={isLoading} />
          {errors.material && <p className="text-sm text-destructive">{errors.material.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="sizes">Tamanhos (separados por vírgula)</Label>
          <Input
            id="sizes"
            placeholder="Ex: 36, 38, 40, 42"
            value={watch("sizes")?.join(", ") || ""}
            onChange={(e) => {
              const sizes = e.target.value
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean)
              setValue("sizes", sizes)
            }}
            disabled={isLoading}
          />
        </div>
      </div>

      {/* Images */}
      <div className="space-y-6">
        <div>
          <Label>Imagem Principal *</Label>
          <p className="text-sm text-muted-foreground mb-4">
            Adicione a imagem principal do produto. Esta será a imagem de capa.
          </p>
          <ImageUpload value={mainImage} onChange={setMainImage} disabled={isLoading} />
        </div>

        <div>
          <Label>Imagens Adicionais</Label>
          <p className="text-sm text-muted-foreground mb-4">Adicione imagens extras do produto (máximo 5).</p>
          <ImageUpload
            value={additionalImages}
            onChange={setAdditionalImages}
            multiple
            maxFiles={5}
            disabled={isLoading}
          />
        </div>
      </div>

      {/* Options */}
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <Checkbox
            id="featured"
            checked={watch("featured")}
            onCheckedChange={(checked) => setValue("featured", checked as boolean)}
            disabled={isLoading}
          />
          <Label htmlFor="featured">Produto em destaque</Label>
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox
            id="active"
            checked={watch("active")}
            onCheckedChange={(checked) => setValue("active", checked as boolean)}
            disabled={isLoading}
          />
          <Label htmlFor="active">Produto ativo</Label>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between pt-6 border-t">
        <Button variant="outline" asChild>
          <Link href="/products">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar
          </Link>
        </Button>

        <Button type="submit" disabled={isLoading || !mainImage}>
          <Save className="h-4 w-4 mr-2" />
          {isLoading ? "Salvando..." : product ? "Atualizar Produto" : "Criar Produto"}
        </Button>
      </div>
    </form>
  )
}
