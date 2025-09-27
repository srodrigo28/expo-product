import { NextApiRequest, NextApiResponse } from "next";
import { createCategory, updateCategory } from "@/lib/services/categories";
import { createServerClient } from "@/lib/supabase/server";
import { categorySchema } from "@/lib/validations/product";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const cookies = req.cookies; // Obtém cookies do request
  const supabase = createServerClient(cookies); // Passa cookies para o cliente Supabase

  if (req.method === "POST") {
    try {
      const data = categorySchema.parse(req.body); // Valida os dados com Zod
      const newCategory = await createCategory(data, true, cookies);
      res.status(200).json({ message: "Categoria criada com sucesso", data: newCategory });
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  } else if (req.method === "PUT") {
    try {
      const { id, ...data } = categorySchema.parse(req.body); // Valida e extrai ID
      if (!id) throw new Error("ID da categoria é obrigatório para atualização");
      const updatedCategory = await updateCategory(id, data, true, cookies);
      res.status(200).json({ message: "Categoria atualizada com sucesso", data: updatedCategory });
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  } else {
    res.setHeader("Allow", ["POST", "PUT"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}