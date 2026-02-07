import { createClient } from "./client"

export interface UploadResult {
  url: string | null
  error: string | null
}

export async function uploadFile(file: File, bucket: string, path: string): Promise<UploadResult> {
  const supabase = createClient()

  try {
    // Generate unique filename
    const fileExt = file.name.split(".").pop()
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
    const filePath = `${path}/${fileName}`

    // Upload file
    const { data, error } = await supabase.storage.from(bucket).upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
    })

    if (error) {
      throw error
    }

    // Get public URL
    const {
      data: { publicUrl },
    } = supabase.storage.from(bucket).getPublicUrl(data.path)

    return { url: publicUrl, error: null }
  } catch (error) {
    console.error("Upload error:", error)
    return {
      url: null,
      error: error instanceof Error ? error.message : "Upload failed",
    }
  }
}

export async function deleteFile(bucket: string, path: string): Promise<{ error: string | null }> {
  const supabase = createClient()

  try {
    const { error } = await supabase.storage.from(bucket).remove([path])

    if (error) {
      throw error
    }

    return { error: null }
  } catch (error) {
    console.error("Delete error:", error)
    return {
      error: error instanceof Error ? error.message : "Delete failed",
    }
  }
}

// Helper to extract file path from public URL
export function getFilePathFromUrl(url: string, bucket: string): string | null {
  try {
    const urlObj = new URL(url)
    const pathParts = urlObj.pathname.split("/")
    const bucketIndex = pathParts.indexOf(bucket)

    if (bucketIndex === -1) return null

    return pathParts.slice(bucketIndex + 1).join("/")
  } catch {
    return null
  }
}
