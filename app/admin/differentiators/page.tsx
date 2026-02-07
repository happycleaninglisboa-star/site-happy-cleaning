import { DifferentiatorsManager } from "@/components/admin/differentiators-manager"
import { AdminPageLayout } from "@/components/admin/admin-page-layout"
import { AdminPageHeader } from "@/components/admin/admin-page-header"

export default function DifferentiatorsPage() {
  return (
    <AdminPageLayout>
      <AdminPageHeader title="Diferenciais" description="Gerencie os diferenciais da empresa" />
      <DifferentiatorsManager />
    </AdminPageLayout>
  )
}
