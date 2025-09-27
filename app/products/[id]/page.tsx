import { notFound } from "next/navigation"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { ProductForm } from "@/components/products/product-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getProduct } from "@/lib/services/products"

interface ProductPageProps {
  params: {
    id: string
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  try {
    const product = await getProduct(params.id, true)

    return (
      <div className="min-h-screen bg-background">
        <DashboardHeader />

        <main className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold">Editar Produto</h1>
              <p className="text-muted-foreground">Atualize as informações do produto</p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Informações do Produto</CardTitle>
              </CardHeader>
              <CardContent>
                <ProductForm product={product} />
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
