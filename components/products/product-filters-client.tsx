"use client"

import type React from "react"

import { useRouter, useSearchParams } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Category } from "@/lib/types/database"
import { Search, X } from "lucide-react"
import { useState } from "react"

interface ProductFiltersClientProps {
  categories: Category[]
}

export function ProductFiltersClient({ categories }: ProductFiltersClientProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [search, setSearch] = useState(searchParams.get("search") || "")
  const [category, setCategory] = useState(searchParams.get("category") || "")
  const [featured, setFeatured] = useState(searchParams.get("featured") === "true")

  const updateFilters = (newFilters: Record<string, string | boolean>) => {
    const params = new URLSearchParams(searchParams.toString())

    Object.entries(newFilters).forEach(([key, value]) => {
      if (value && value !== "" && value !== false) {
        params.set(key, value.toString())
      } else {
        params.delete(key)
      }
    })

    router.push(`/products?${params.toString()}`)
  }

  const clearFilters = () => {
    setSearch("")
    setCategory("")
    setFeatured(false)
    router.push("/products")
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    updateFilters({ search, category, featured })
  }

  const hasActiveFilters = search || category || featured

  return (
    <div className="space-y-6">
      {/* Search */}
      <form onSubmit={handleSearchSubmit} className="space-y-2">
        <Label htmlFor="search">Buscar produtos</Label>
        <div className="flex gap-2">
          <Input
            id="search"
            placeholder="Nome, descrição, marca..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Button type="submit" size="icon" variant="outline">
            <Search className="h-4 w-4" />
          </Button>
        </div>
      </form>

      {/* Category Filter */}
      <div className="space-y-2">
        <Label>Categoria</Label>
        <Select
          value={category || "all"}
          onValueChange={(value) => {
            const newCategory = value === "all" ? "" : value
            setCategory(newCategory)
            updateFilters({ search, category: newCategory, featured })
          }}
        >
          <SelectTrigger>
            <SelectValue placeholder="Todas as categorias" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as categorias</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat.id} value={cat.id}>
                {cat.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Featured Filter */}
      <div className="flex items-center space-x-2">
        <Checkbox
          id="featured"
          checked={featured}
          onCheckedChange={(checked) => {
            setFeatured(checked as boolean)
            updateFilters({ search, category, featured: checked as boolean })
          }}
        />
        <Label htmlFor="featured">Apenas produtos em destaque</Label>
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <Button variant="outline" onClick={clearFilters} className="w-full bg-transparent">
          <X className="h-4 w-4 mr-2" />
          Limpar filtros
        </Button>
      )}
    </div>
  )
}
