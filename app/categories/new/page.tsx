import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { CategoryForm } from "@/components/categories/category-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function NewCategoryPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Nova Categoria</h1>
            <p className="text-muted-foreground">Crie uma nova categoria para organizar seus produtos</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Informações da Categoria</CardTitle>
            </CardHeader>
            <CardContent>
              <CategoryForm />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
