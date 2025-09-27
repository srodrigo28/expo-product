import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getProducts } from "@/lib/services/products"
import { formatCurrency } from "@/lib/utils"
import { ArrowRight, Package } from "lucide-react"

export async function RecentProducts() {
  const products = await getProducts({ limit: 5 }, true)

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Produtos Recentes</CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/products">
            Ver todos
            <ArrowRight className="h-4 w-4 ml-2" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        {products.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>Nenhum produto cadastrado ainda</p>
            <Button className="mt-4" asChild>
              <Link href="/products/new">Adicionar primeiro produto</Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex items-center space-x-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors"
              >
                <div className="relative h-12 w-12 rounded-lg overflow-hidden bg-muted">
                  {product.main_image ? (
                    <Image
                      src={product.main_image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <Package className="h-6 w-6 text-muted-foreground" />
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-medium truncate">{product.name}</h3>
                    {product.featured && (
                      <Badge variant="secondary" className="text-xs">
                        Destaque
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <span>{product.categories?.name || "Sem categoria"}</span>
                    {product.brand && (
                      <>
                        <span>•</span>
                        <span>{product.brand}</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-medium">{formatCurrency(product.price)}</div>
                  <div className="text-sm text-muted-foreground">
                    {product.sizes?.length ? `${product.sizes.length} tamanhos` : "Sem tamanhos"}
                  </div>
                </div>

                <Button variant="ghost" size="sm" asChild>
                  <Link href={`/products/${product.id}`}>Ver</Link>
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
