"use client";

import type React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { categorySchema, type CategoryFormData } from "@/lib/validations/product";
import { slugify } from "@/lib/utils";
import type { Category } from "@/lib/types/database";
import { Save, ArrowLeft } from "lucide-react";
import Link from "next/link";

interface CategoryFormProps {
  category?: Category;
}

export function CategoryForm({ category }: CategoryFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: category?.name || "",
      slug: category?.slug || "",
      description: category?.description || "",
    },
  });

  const watchName = watch("name");

  // Auto-generate slug from name
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    if (!category) {
      setValue("slug", slugify(name));
    }
  };

  const onSubmit = async (data: CategoryFormData) => {
    setIsLoading(true);

    try {
      const url = category ? `/api/categories` : `/api/categories`;
      const method = category ? "PUT" : "POST";
      const body = category ? { id: category.id, ...data } : data;

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        throw new Error(category ? "Erro ao atualizar a categoria" : "Erro ao criar a categoria");
      }

      toast({
        title: category ? "Categoria atualizada" : "Categoria criada",
        description: `A categoria foi ${category ? "atualizada" : "criada"} com sucesso.`,
      });

      router.push("/categories");
      router.refresh();
    } catch (error) {
      toast({
        title: "Erro",
        description: category ? "Erro ao atualizar a categoria. Tente novamente." : "Erro ao criar a categoria. Tente novamente.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name">Nome da Categoria</Label>
        <Input
          id="name"
          {...register("name", { onChange: handleNameChange })}
          placeholder="Ex: Shorts Jeans"
          disabled={isLoading}
        />
        {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="slug">Slug</Label>
        <Input id="slug" {...register("slug")} placeholder="Ex: shorts-jeans" disabled={isLoading} />
        <p className="text-xs text-muted-foreground">
          URL amigável para a categoria. Use apenas letras minúsculas, números e hífens.
        </p>
        {errors.slug && <p className="text-sm text-destructive">{errors.slug.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Descrição</Label>
        <Textarea
          id="description"
          {...register("description")}
          placeholder="Descreva a categoria..."
          rows={3}
          disabled={isLoading}
        />
        {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
      </div>

      <div className="flex items-center justify-between pt-6">
        <Button variant="outline" asChild>
          <Link href="/categories">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar
          </Link>
        </Button>

        <Button type="submit" disabled={isLoading}>
          <Save className="h-4 w-4 mr-2" />
          {isLoading ? "Salvando..." : category ? "Atualizar Categoria" : "Criar Categoria"}
        </Button>
      </div>
    </form>
  );
}