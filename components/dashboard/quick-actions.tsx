"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Package, Tag, Upload, BarChart3, Settings, FileText } from "lucide-react"

export function QuickActions() {
  const actions = [
    {
      title: "Adicionar Produto",
      description: "Cadastrar um novo produto",
      icon: Package,
      href: "/products/new",
      color: "bg-blue-50 text-blue-600 hover:bg-blue-100",
    },
    {
      title: "Nova Categoria",
      description: "Criar uma nova categoria",
      icon: Tag,
      href: "/categories/new",
      color: "bg-green-50 text-green-600 hover:bg-green-100",
    },
    {
      title: "Upload em Lote",
      description: "Importar múltiplos produtos",
      icon: Upload,
      href: "/products/bulk-upload",
      color: "bg-purple-50 text-purple-600 hover:bg-purple-100",
    },
    {
      title: "Relatórios",
      description: "Ver estatísticas detalhadas",
      icon: BarChart3,
      href: "/analytics",
      color: "bg-orange-50 text-orange-600 hover:bg-orange-100",
    },
    {
      title: "Configurações",
      description: "Gerenciar configurações",
      icon: Settings,
      href: "/settings",
      color: "bg-gray-50 text-gray-600 hover:bg-gray-100",
    },
    {
      title: "Documentação",
      description: "Guias e tutoriais",
      icon: FileText,
      href: "/docs",
      color: "bg-indigo-50 text-indigo-600 hover:bg-indigo-100",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Ações Rápidas</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {actions.map((action) => {
            const Icon = action.icon
            return (
              <Button key={action.title} variant="ghost" className="h-auto p-4 justify-start" asChild>
                <Link href={action.href}>
                  <div className="flex items-start space-x-3">
                    <div className={`p-2 rounded-lg ${action.color}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="text-left">
                      <div className="font-medium">{action.title}</div>
                      <div className="text-sm text-muted-foreground">{action.description}</div>
                    </div>
                  </div>
                </Link>
              </Button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
