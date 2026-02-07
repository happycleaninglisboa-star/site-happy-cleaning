import { ServicesManager } from "@/components/admin/services-manager"
import { AdminPageLayout } from "@/components/admin/admin-page-layout"
import { AdminPageHeader } from "@/components/admin/admin-page-header"

export default function ServicesPage() {
  return (
    <AdminPageLayout>
      <AdminPageHeader title="Serviços" description="Gerencie os serviços oferecidos pela sua empresa" />
      <ServicesManager />
    </AdminPageLayout>
  )
}
