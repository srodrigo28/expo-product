import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { getCategories } from "@/lib/services/categories"
import { getProductsCount } from "@/lib/services/products"
import { CategoryActions } from "./category-actions"
import { Edit, Tag } from "lucide-react"

export async function CategoriesList() {
  const categories = await getCategories(true)

  // Get product count for each category
  const categoriesWithCount = await Promise.all(
    categories.map(async (category) => {
      const count = await getProductsCount(category.id, true)
      return { ...category, productCount: count }
    }),
  )

  if (categories.length === 0) {
    return (
      <Card>
        <CardContent className="text-center py-12">
          <Tag className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-lg font-medium mb-2">Nenhuma categoria encontrada</h3>
          <p className="text-muted-foreground mb-4">Comece criando sua primeira categoria para organizar os produtos</p>
          <Button asChild>
            <Link href="/categories/new">Criar primeira categoria</Link>
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {categoriesWithCount.map((category) => (
        <Card key={category.id} className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-start justify-between space-y-0">
            <div className="space-y-1">
              <CardTitle className="text-lg">{category.name}</CardTitle>
              <Badge variant="secondary" className="text-xs">
                {category.slug}
              </Badge>
            </div>
            <CategoryActions category={category} />
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {category.description && (
                <p className="text-sm text-muted-foreground line-clamp-2">{category.description}</p>
              )}

              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  {category.productCount} {category.productCount === 1 ? "produto" : "produtos"}
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/categories/${category.id}`}>
                    <Edit className="h-4 w-4 mr-2" />
                    Editar
                  </Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
