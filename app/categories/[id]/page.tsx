import { notFound } from "next/navigation"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { CategoryForm } from "@/components/categories/category-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getCategory } from "@/lib/services/categories"

interface CategoryPageProps {
  params: {
    id: string
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  try {
    const category = await getCategory(params.id, true)

    return (
      <div className="min-h-screen bg-background">
        <DashboardHeader />

        <main className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold">Editar Categoria</h1>
              <p className="text-muted-foreground">Atualize as informações da categoria</p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Informações da Categoria</CardTitle>
              </CardHeader>
              <CardContent>
                <CategoryForm category={category} />
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    )
  } catch (error) {
    notFound()
  }
}
