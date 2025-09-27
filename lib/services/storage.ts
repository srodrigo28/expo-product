import { createClient } from "@/lib/supabase/client"

export class StorageService {
  private supabase = createClient()
  private bucketName = "box"

  async uploadImage(file: File, path: string): Promise<string> {
    const fileExt = file.name.split(".").pop()
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
    const filePath = `produtos/${path}/${fileName}`

    const { data, error } = await this.supabase.storage.from(this.bucketName).upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
    })

    if (error) throw error

    const {
      data: { publicUrl },
    } = this.supabase.storage.from(this.bucketName).getPublicUrl(data.path)

    return publicUrl
  }

  async deleteImage(path: string) {
    const { error } = await this.supabase.storage.from(this.bucketName).remove([path])

    if (error) throw error
  }

  getPublicUrl(path: string): string {
    const { data } = this.supabase.storage.from(this.bucketName).getPublicUrl(path)

    return data.publicUrl
  }
}
