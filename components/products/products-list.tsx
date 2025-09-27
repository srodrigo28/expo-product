import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { getProducts } from "@/lib/services/products"
import { ProductActions } from "./product-actions"
import { formatCurrency } from "@/lib/utils"
import { Package, Edit } from "lucide-react"

interface ProductsListProps {
  searchParams: {
    category?: string
    featured?: string
    search?: string
  }
}

export async function ProductsList({ searchParams }: ProductsListProps) {
  const products = await getProducts(
    {
      categoryId: searchParams.category,
      featured: searchParams.featured === "true" ? true : undefined,
      limit: 50,
    },
    true,
  )

  // Filter by search term if provided
  const filteredProducts = searchParams.search
    ? products.filter(
        (product) =>
          product.name.toLowerCase().includes(searchParams.search!.toLowerCase()) ||
          product.description?.toLowerCase().includes(searchParams.search!.toLowerCase()) ||
          product.brand?.toLowerCase().includes(searchParams.search!.toLowerCase()),
      )
    : products

  if (filteredProducts.length === 0) {
    return (
      <Card>
        <CardContent className="text-center py-12">
          <Package className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-lg font-medium mb-2">Nenhum produto encontrado</h3>
          <p className="text-muted-foreground mb-4">
            {searchParams.search || searchParams.category || searchParams.featured
              ? "Tente ajustar os filtros ou criar um novo produto"
              : "Comece adicionando seu primeiro produto"}
          </p>
          <Button asChild>
            <Link href="/products/new">Adicionar produto</Link>
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {filteredProducts.map((product) => (
        <Card key={product.id} className="hover:shadow-md transition-shadow">
          <CardHeader className="p-0">
            <div className="relative aspect-square rounded-t-lg overflow-hidden bg-muted">
              {product.main_image ? (
                <Image
                  src={product.main_image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <Package className="h-12 w-12 text-muted-foreground" />
                </div>
              )}

              {/* Badges */}
              <div className="absolute top-2 left-2 flex gap-2">
                {product.featured && (
                  <Badge variant="default" className="text-xs">
                    Destaque
                  </Badge>
                )}
              </div>

              {/* Actions */}
              <div className="absolute top-2 right-2">
                <ProductActions product={product} />
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-4">
            <div className="space-y-3">
              <div>
                <h3 className="font-semibold text-lg line-clamp-1">{product.name}</h3>
                <p className="text-sm text-muted-foreground">{product.categories?.name || "Sem categoria"}</p>
              </div>

              {product.description && (
                <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
              )}

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-lg">{formatCurrency(product.price)}</div>
                  {product.brand && <div className="text-xs text-muted-foreground">{product.brand}</div>}
                </div>

                <div className="text-right">
                  <div className="text-xs text-muted-foreground">
                    {product.sizes?.length ? `${product.sizes.length} tamanhos` : "Sem tamanhos"}
                  </div>
                  {product.additional_images && product.additional_images.length > 0 && (
                    <div className="text-xs text-muted-foreground">+{product.additional_images.length} fotos</div>
                  )}
                </div>
              </div>

              <Button variant="outline" size="sm" className="w-full bg-transparent" asChild>
                <Link href={`/products/${product.id}`}>
                  <Edit className="h-4 w-4 mr-2" />
                  Editar
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
