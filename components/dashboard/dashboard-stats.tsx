import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, Tag, TrendingUp, Star } from "lucide-react"
import { getProductsCount, getProducts } from "@/lib/services/products"
import { getCategoriesCount } from "@/lib/services/categories"

export async function DashboardStats() {
  const [totalProducts, totalCategories, featuredProducts, recentProducts] = await Promise.all([
    getProductsCount(undefined, true),
    getCategoriesCount(true),
    getProducts({ featured: true }, true).then((products) => products.length),
    getProducts({ limit: 30 }, true).then((products) => products.length),
  ])

  const stats = [
    {
      title: "Total de Produtos",
      value: totalProducts,
      description: "Produtos cadastrados",
      icon: Package,
      color: "text-blue-600",
    },
    {
      title: "Categorias",
      value: totalCategories,
      description: "Categorias ativas",
      icon: Tag,
      color: "text-green-600",
    },
    {
      title: "Produtos em Destaque",
      value: featuredProducts,
      description: "Produtos destacados",
      icon: Star,
      color: "text-yellow-600",
    },
    {
      title: "Adicionados Recentemente",
      value: recentProducts,
      description: "Últimos 30 dias",
      icon: TrendingUp,
      color: "text-purple-600",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <Icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
