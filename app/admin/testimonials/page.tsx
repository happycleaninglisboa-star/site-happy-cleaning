import { TestimonialsManager } from "@/components/admin/testimonials-manager"
import { AdminPageLayout } from "@/components/admin/admin-page-layout"
import { AdminPageHeader } from "@/components/admin/admin-page-header"

export default function TestimonialsPage() {
  return (
    <AdminPageLayout>
      <AdminPageHeader title="Testemunhos" description="Gerencie os depoimentos dos clientes" />
      <TestimonialsManager />
    </AdminPageLayout>
  )
}
