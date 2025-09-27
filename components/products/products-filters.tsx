import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getCategories } from "@/lib/services/categories"
import { ProductFiltersClient } from "./product-filters-client"

export async function ProductsFilters() {
  const categories = await getCategories(true)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Filtros</CardTitle>
      </CardHeader>
      <CardContent>
        <ProductFiltersClient categories={categories} />
      </CardContent>
    </Card>
  )
}
