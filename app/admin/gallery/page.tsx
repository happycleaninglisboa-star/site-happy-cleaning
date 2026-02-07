import { GalleryManager } from "@/components/admin/gallery-manager"
import { AdminPageLayout } from "@/components/admin/admin-page-layout"
import { AdminPageHeader } from "@/components/admin/admin-page-header"

export default function GalleryPage() {
  return (
    <AdminPageLayout>
      <AdminPageHeader title="Galeria Antes & Depois" description="Gerencie as imagens da galeria" />
      <GalleryManager />
    </AdminPageLayout>
  )
}
