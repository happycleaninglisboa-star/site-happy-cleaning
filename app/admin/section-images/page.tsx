import { getSectionImages } from "@/lib/supabase/queries"
import { SectionImagesManager } from "@/components/admin/section-images-manager"

export default async function SectionImagesPage() {
  const sectionImages = await getSectionImages()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Gestão de Imagens das Secções</h1>
        <p className="text-gray-600">Gerir as imagens de fundo de todas as secções do website</p>
      </div>

      <SectionImagesManager initialSectionImages={sectionImages} />
    </div>
  )
}
