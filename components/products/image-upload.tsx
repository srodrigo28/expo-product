"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { StorageService } from "@/lib/services/storage"
import { useToast } from "@/hooks/use-toast"
import { Upload, X, ImageIcon, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface ImageUploadProps {
  value: string | string[]
  onChange: (value: string | string[]) => void
  multiple?: boolean
  maxFiles?: number
  disabled?: boolean
}

export function ImageUpload({ value, onChange, multiple = false, maxFiles = 1, disabled }: ImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false)
  const { toast } = useToast()
  const storageService = new StorageService()

  const currentImages = Array.isArray(value) ? value : value ? [value] : []

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (disabled) return

      const maxAllowed = multiple ? maxFiles : 1
      const currentCount = currentImages.length
      const availableSlots = maxAllowed - currentCount

      if (acceptedFiles.length > availableSlots) {
        toast({
          title: "Muitas imagens",
          description: `Você pode adicionar no máximo ${availableSlots} imagem(ns) adicional(is).`,
          variant: "destructive",
        })
        return
      }

      setIsUploading(true)

      try {
        const uploadPromises = acceptedFiles.map(async (file) => {
          // Validate file size (max 5MB)
          if (file.size > 5 * 1024 * 1024) {
            throw new Error(`Arquivo ${file.name} é muito grande. Máximo 5MB.`)
          }

          // Validate file type
          if (!file.type.startsWith("image/")) {
            throw new Error(`Arquivo ${file.name} não é uma imagem válida.`)
          }

          return await storageService.uploadImage(file, "produtos")
        })

        const uploadedUrls = await Promise.all(uploadPromises)

        if (multiple) {
          const newImages = [...currentImages, ...uploadedUrls]
          onChange(newImages)
        } else {
          onChange(uploadedUrls[0])
        }

        toast({
          title: "Upload concluído",
          description: `${uploadedUrls.length} imagem(ns) enviada(s) com sucesso.`,
        })
      } catch (error) {
        console.error("Upload error:", error)
        toast({
          title: "Erro no upload",
          description: error instanceof Error ? error.message : "Erro ao enviar imagem. Tente novamente.",
          variant: "destructive",
        })
      } finally {
        setIsUploading(false)
      }
    },
    [currentImages, disabled, maxFiles, multiple, onChange, storageService, toast],
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".png", ".jpg", ".jpeg", ".webp"],
    },
    maxFiles: multiple ? maxFiles : 1,
    disabled: disabled || isUploading,
  })

  const removeImage = (indexToRemove: number) => {
    if (disabled) return

    const newImages = currentImages.filter((_, index) => index !== indexToRemove)

    if (multiple) {
      onChange(newImages)
    } else {
      onChange("")
    }
  }

  const canAddMore = multiple ? currentImages.length < maxFiles : currentImages.length === 0

  return (
    <div className="space-y-4">
      {/* Current Images */}
      {currentImages.length > 0 && (
        <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {currentImages.map((imageUrl, index) => (
            <div key={index} className="relative group">
              <div className="relative aspect-square rounded-lg overflow-hidden bg-muted">
                <Image src={imageUrl || "/placeholder.svg"} alt={`Imagem ${index + 1}`} fill className="object-cover" />
                {!disabled && (
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => removeImage(index)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                )}
              </div>
              {index === 0 && multiple && (
                <div className="absolute bottom-2 left-2">
                  <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded">Principal</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Upload Area */}
      {canAddMore && (
        <div
          {...getRootProps()}
          className={cn(
            "border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors",
            isDragActive ? "border-primary bg-primary/5" : "border-muted-foreground/25",
            disabled && "opacity-50 cursor-not-allowed",
            isUploading && "pointer-events-none",
          )}
        >
          <input {...getInputProps()} />

          <div className="flex flex-col items-center gap-4">
            {isUploading ? (
              <Loader2 className="h-10 w-10 text-muted-foreground animate-spin" />
            ) : (
              <div className="flex flex-col items-center gap-2">
                <div className="p-3 rounded-full bg-muted">
                  {isDragActive ? <Upload className="h-6 w-6" /> : <ImageIcon className="h-6 w-6" />}
                </div>
                <div>
                  <p className="font-medium">{isDragActive ? "Solte as imagens aqui" : "Clique ou arraste imagens"}</p>
                  <p className="text-sm text-muted-foreground">
                    PNG, JPG, JPEG ou WEBP (máx. 5MB)
                    {multiple && ` • Máximo ${maxFiles} imagens`}
                  </p>
                </div>
              </div>
            )}

            {isUploading && <p className="text-sm text-muted-foreground">Enviando imagens...</p>}
          </div>
        </div>
      )}

      {/* Help Text */}
      {multiple && currentImages.length > 0 && (
        <p className="text-xs text-muted-foreground">
          {currentImages.length} de {maxFiles} imagens adicionadas.
          {currentImages.length < maxFiles && " Você pode adicionar mais imagens."}
        </p>
      )}
    </div>
  )
}
