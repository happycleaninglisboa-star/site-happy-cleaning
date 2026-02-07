import { FaqsManager } from "@/components/admin/faqs-manager"
import { AdminPageLayout } from "@/components/admin/admin-page-layout"
import { AdminPageHeader } from "@/components/admin/admin-page-header"

export default function FaqsPage() {
  return (
    <AdminPageLayout>
      <AdminPageHeader title="Perguntas Frequentes" description="Gerencie as perguntas e respostas" />
      <FaqsManager />
    </AdminPageLayout>
  )
}
